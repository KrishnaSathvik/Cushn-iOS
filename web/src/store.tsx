import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { HINTS, nextHint, onboardingDecision, type Hint } from "./domain/firstUse.ts"
import { addMonths, compareMonths, currentMonth, LATEST, ORIGIN, today as calendarToday, type CalendarDay, type YearMonth } from "./domain/calendar.ts"
import {
  addCategory,
  addPayment,
  dismissReview,
  editPayment,
  removeCategory,
  removePayment,
  renameCategory,
  reorderCategories,
  reorderPayments,
  seedMissingCategories,
  seededLedger,
  setCategoryKind,
  setStatus,
  type PaymentDraft,
} from "./domain/commands.ts"
import { applyMutations, emptyLedger, isLedger, SEEDS, type Ledger, type LedgerMutation, type PaymentStatus, type ReportingKind } from "./domain/ledger.ts"
import { findRow, projectMonth, type MonthRow, type MonthView } from "./domain/projector.ts"
import { activePrompt, type ReviewPrompt } from "./domain/review.ts"
import { catchUp, defaultPreferences, type InboxEntry, type InboxFile, type ReminderPreferences } from "./domain/reminders.ts"

const LEDGER_KEY = "cushn.ledger.v1"
const THEME_KEY = "cushn.theme"
const CURRENCY_KEY = "cushn.currency"
const ONBOARDING_KEY = "cushn.onboarding.completed"
const HINTS_KEY = "cushn.hints.seen"
const SPLASH_KEY = "cushn.splash.seen"
const REMINDERS_KEY = "cushn.reminders.v1"
const INBOX_KEY = "cushn.reminders.inbox.v1"

export type ThemeChoice = "system" | "light" | "dark"
export type Tab = "home" | "overview" | "calendar"

export type Panel =
  | { kind: "add"; categoryID: string | null }
  | { kind: "edit"; id: string; month: YearMonth }
  | { kind: "detail"; id: string; month: YearMonth }
  | { kind: "settings" }
  | { kind: "months" }
  | { kind: "sections" }
  | { kind: "section"; id: string }
  | { kind: "review"; month: YearMonth }
  | { kind: "reminders" }
  | { kind: "about" }

type CushnContextValue = {
  ledger: Ledger
  month: YearMonth
  today: CalendarDay
  current: YearMonth
  view: MonthView
  previousView: MonthView
  theme: ThemeChoice
  currency: string
  tab: Tab
  stack: Panel[]
  error: string | null
  prompt: ReviewPrompt | null
  setTab: (tab: Tab) => void
  setMonth: (month: YearMonth) => void
  shiftMonth: (by: number) => void
  setTheme: (theme: ThemeChoice) => void
  setCurrency: (currency: string) => void
  push: (panel: Panel) => void
  pop: () => void
  dismissError: () => void
  add: (draft: PaymentDraft, month: YearMonth) => void
  edit: (id: string, draft: PaymentDraft, month: YearMonth) => void
  remove: (id: string, month: YearMonth) => void
  mark: (id: string, month: YearMonth, status: PaymentStatus) => void
  addSection: (name: string) => void
  renameSection: (id: string, name: string) => void
  setSectionKind: (id: string, kind: ReportingKind) => void
  moveSections: (orderedIDs: readonly string[]) => void
  removeSection: (id: string) => void
  dismissPrompt: () => void
  row: (id: string) => MonthRow | null
  hint: Hint | null
  onboarding: boolean
  splash: boolean
  completeOnboarding: () => void
  dismissSplash: () => void
  finishHint: (hint: Hint) => void
  reorderRows: (ids: readonly string[]) => void
  reminders: ReminderPreferences
  inbox: InboxEntry[]
  setReminders: (next: ReminderPreferences) => void
  markReminderRead: (id: string) => void
  markAllRemindersRead: () => void
  dismissReminder: (id: string) => void
}

const CushnContext = createContext<CushnContextValue | null>(null)

export function CushnProvider({ children }: { children: ReactNode }) {
  const [ledger, setLedger] = useState(loadLedger)
  const [launch, setLaunch] = useState(() => loadLaunch(Object.keys(ledger.payments).length > 0))
  const [seenHints, setSeenHints] = useState<Hint[]>(() => launch.seen)
  const [finishedHintThisLaunch, setFinishedHintThisLaunch] = useState(false)
  const [month, setMonthState] = useState(currentMonth)
  const [today, setToday] = useState(() => calendarToday())
  const [theme, setThemeState] = useState<ThemeChoice>(loadTheme)
  const [currency, setCurrencyState] = useState(loadCurrency)
  const [tab, setTab] = useState<Tab>("home")
  const [stack, setStack] = useState<Panel[]>([])
  const [error, setError] = useState<string | null>(null)
  const [reminders, setRemindersState] = useState(loadReminders)
  const [inboxFile, setInboxFile] = useState(loadInbox)

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () => {
      if (theme === "system") delete document.documentElement.dataset.theme
      else document.documentElement.dataset.theme = theme
      const dark = theme === "dark" || (theme === "system" && media.matches)
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#111111" : "#ffffff")
    }
    apply()
    localStorage.setItem(THEME_KEY, theme)
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [theme])

  useEffect(() => {
    const refresh = () => setToday(calendarToday())
    const timer = window.setInterval(refresh, 60_000)
    document.addEventListener("visibilitychange", refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [])

  useEffect(() => {
    setInboxFile((current) => {
      const result = catchUp(current, ledger, reminders, Date.now())
      localStorage.setItem(INBOX_KEY, JSON.stringify(result.file))
      announce(result.added)
      return result.file
    })
  }, [ledger, reminders, today])

  const view = useMemo(() => projectMonth(month, ledger), [month, ledger])
  const previousView = useMemo(() => projectMonth(addMonths(month, -1), ledger), [month, ledger])
  const current = useMemo(() => ({ year: today.year, month: today.month }), [today])
  const prompt = useMemo(() => (same(month, current) ? activePrompt(ledger, today) : null), [month, current, ledger, today])
  const hint = useMemo(
    () => nextHint(new Set(seenHints), view.rows.length, finishedHintThisLaunch),
    [seenHints, view.rows.length, finishedHintThisLaunch],
  )

  function finishHint(hintToFinish: Hint) {
    setSeenHints((current) => {
      if (current.includes(hintToFinish)) return current
      const showing = nextHint(new Set(current), view.rows.length, finishedHintThisLaunch) === hintToFinish
      const next = [...current, hintToFinish]
      localStorage.setItem(HINTS_KEY, JSON.stringify(next))
      if (showing && hintToFinish !== "add") setFinishedHintThisLaunch(true)
      return next
    })
  }

  function commit(currentLedger: Ledger, mutations: LedgerMutation[]): Ledger {
    if (mutations.length === 0) return currentLedger
    const next = applyMutations(currentLedger, mutations)
    localStorage.setItem(LEDGER_KEY, JSON.stringify(next))
    return next
  }

  function attempt(run: (currentLedger: Ledger) => LedgerMutation[]) {
    setLedger((currentLedger) => {
      try {
        return commit(currentLedger, run(currentLedger))
      } catch (caught) {
        queueMicrotask(() => setError(caught instanceof Error ? "Couldn't save" : "Couldn't save"))
        return currentLedger
      }
    })
  }

  const value: CushnContextValue = {
    ledger,
    month,
    today,
    current,
    view,
    previousView,
    theme,
    currency,
    tab,
    stack,
    error,
    prompt,
    setTab,
    setMonth: (next) => {
      if (compareMonths(next, ORIGIN) < 0 || compareMonths(next, LATEST) > 0) return
      setMonthState((selected) => {
        if (selected.year !== next.year || selected.month !== next.month) finishHint("months")
        return next
      })
    },
    shiftMonth: (by) => {
      setMonthState((selected) => {
        const next = addMonths(selected, by)
        if (compareMonths(next, ORIGIN) < 0 || compareMonths(next, LATEST) > 0) return selected
        return next
      })
    },
    setTheme: setThemeState,
    setCurrency: (next) => {
      setCurrencyState(next)
      localStorage.setItem(CURRENCY_KEY, next)
    },
    push: (panel) => {
      setStack((panels) => [...panels, panel])
      if (panel.kind === "add") finishHint("add")
      if (panel.kind === "detail") finishHint("more")
      if (panel.kind === "settings") finishHint("settings")
    },
    pop: () => setStack((panels) => panels.slice(0, -1)),
    dismissError: () => setError(null),
    add: (draft, selected) => attempt((currentLedger) => addPayment(crypto.randomUUID(), draft, selected, currentLedger, new Date().toISOString())),
    edit: (id, draft, selected) => attempt((currentLedger) => editPayment(id, draft, selected, currentLedger, new Date().toISOString())),
    remove: (id, selected) => attempt((currentLedger) => removePayment(id, selected, currentLedger, new Date().toISOString())),
    mark: (id, selected, status) => {
      const row = findRow(projectMonth(selected, ledger), id)
      if (row?.status === "unconfirmed" && status !== "unconfirmed") finishHint("status")
      attempt((currentLedger) => setStatus(status, id, selected, currentLedger, new Date().toISOString()))
    },
    addSection: (name) => attempt((currentLedger) => addCategory(crypto.randomUUID(), name, month, currentLedger, new Date().toISOString())),
    renameSection: (id, name) => attempt((currentLedger) => renameCategory(id, name, month, currentLedger, new Date().toISOString())),
    setSectionKind: (id, kind) => attempt((currentLedger) => setCategoryKind(id, kind, month, currentLedger, new Date().toISOString())),
    moveSections: (orderedIDs) => attempt((currentLedger) => reorderCategories(orderedIDs, month, currentLedger, new Date().toISOString())),
    reorderRows: (ids) => attempt((currentLedger) => reorderPayments(ids, month, currentLedger, new Date().toISOString())),
    removeSection: (id) => attempt((currentLedger) => removeCategory(id, month, currentLedger, new Date().toISOString())),
    dismissPrompt: () => {
      if (!prompt) return
      const snapshot = prompt
      attempt(() => dismissReview(snapshot.contextKey, snapshot.count, new Date().toISOString()))
    },
    row: (id) => findRow(view, id),
    hint,
    onboarding: launch.onboarding,
    splash: launch.splash,
    completeOnboarding: () => {
      localStorage.setItem(ONBOARDING_KEY, "1")
      setLaunch((current) => ({ ...current, onboarding: false }))
    },
    dismissSplash: () => {
      localStorage.setItem(SPLASH_KEY, "1")
      setLaunch((current) => ({ ...current, splash: false }))
    },
    finishHint,
    reminders,
    inbox: inboxFile.entries,
    setReminders: (next) => {
      setRemindersState(next)
      localStorage.setItem(REMINDERS_KEY, JSON.stringify(next))
      if (next.enabled && typeof Notification !== "undefined" && Notification.permission === "default") void Notification.requestPermission()
    },
    markReminderRead: (id) => updateInbox((current) => ({
      ...current,
      entries: current.entries.map((entry) => entry.id === id && entry.readAt == null ? { ...entry, readAt: Date.now() } : entry),
    })),
    markAllRemindersRead: () => updateInbox((current) => ({
      ...current,
      entries: current.entries.map((entry) => entry.readAt == null ? { ...entry, readAt: Date.now() } : entry),
    })),
    dismissReminder: (id) => updateInbox((current) => ({ ...current, entries: current.entries.filter((entry) => entry.id !== id) })),
  }

  function updateInbox(change: (current: InboxFile) => InboxFile) {
    setInboxFile((current) => {
      const next = change(current)
      localStorage.setItem(INBOX_KEY, JSON.stringify(next))
      return next
    })
  }

  return <CushnContext.Provider value={value}>{children}</CushnContext.Provider>
}

export function useCushn(): CushnContextValue {
  const value = useContext(CushnContext)
  if (!value) throw new Error("Cushn is not ready")
  return value
}

export function useAppearance(): "light" | "dark" {
  const { theme } = useCushn()
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches)
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () => setSystemDark(media.matches)
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [])
  if (theme === "light") return "light"
  if (theme === "dark") return "dark"
  return systemDark ? "dark" : "light"
}

function same(a: YearMonth, b: YearMonth): boolean {
  return a.year === b.year && a.month === b.month
}

function loadLedger(): Ledger {
  try {
    const raw = localStorage.getItem(LEDGER_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : null
    const ledger = isLedger(parsed) ? parsed : emptyLedger()
    const now = new Date().toISOString()
    const seeded = applyMutations(ledger, seedMissingCategories(ledger, now))
    localStorage.setItem(LEDGER_KEY, JSON.stringify(seeded))
    return seeded
  } catch {
    const seeded = seededLedger(new Date().toISOString())
    localStorage.setItem(LEDGER_KEY, JSON.stringify(seeded))
    return seeded
  }
}

function loadTheme(): ThemeChoice {
  const stored = localStorage.getItem(THEME_KEY)
  return stored === "light" || stored === "dark" || stored === "system" ? stored : "system"
}

function announce(added: InboxEntry[]) {
  if (added.length === 0 || typeof Notification === "undefined" || Notification.permission !== "granted") return
  if (document.visibilityState !== "visible") return
  const fresh = added.filter((entry) => Date.now() - entry.occurredAt < 2 * 60_000)
  for (const entry of fresh) {
    const title = entry.kind === "dueToday" ? `${entry.name} is due today` : `${entry.name} is due in 3 days`
    new Notification(title, { body: "Open Cushn to check its status." })
  }
}

function loadReminders(): ReminderPreferences {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(REMINDERS_KEY) ?? "")
    if (!parsed || typeof parsed !== "object") return defaultPreferences
    const record = parsed as Partial<ReminderPreferences>
    return {
      enabled: record.enabled !== false,
      threeDaysBefore: record.threeDaysBefore !== false,
      dueToday: record.dueToday !== false,
      hour: typeof record.hour === "number" ? record.hour : 9,
      minute: typeof record.minute === "number" ? record.minute : 0,
    }
  } catch {
    return defaultPreferences
  }
}

function loadInbox(): InboxFile {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(INBOX_KEY) ?? "")
    if (!parsed || typeof parsed !== "object") return { lastLook: null, entries: [] }
    const record = parsed as Partial<InboxFile>
    return { lastLook: typeof record.lastLook === "number" ? record.lastLook : null, entries: Array.isArray(record.entries) ? record.entries : [] }
  } catch {
    return { lastLook: null, entries: [] }
  }
}

function loadCurrency(): string {
  return localStorage.getItem(CURRENCY_KEY) || guessCurrency()
}

function loadLaunch(hasPayments: boolean): { seen: Hint[]; onboarding: boolean; splash: boolean } {
  const completed = localStorage.getItem(ONBOARDING_KEY) === "1"
  const splashSeen = localStorage.getItem(SPLASH_KEY) === "1"
  const decision = onboardingDecision(completed, hasPayments)
  let seen = readHints()
  if (decision === "skipExistingUser") {
    localStorage.setItem(ONBOARDING_KEY, "1")
    seen = [...HINTS]
    localStorage.setItem(HINTS_KEY, JSON.stringify(seen))
  }
  const splash = !splashSeen && !hasPayments
  return { seen, onboarding: decision === "show", splash }
}

function readHints(): Hint[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(HINTS_KEY) ?? "[]")
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is Hint => HINTS.includes(item as Hint))
  } catch {
    return []
  }
}

function guessCurrency(): string {
  const euros = new Set(["DE", "FR", "ES", "IT", "NL", "IE", "PT", "BE", "AT", "FI", "GR", "LU"])
  const byRegion: Record<string, string> = {
    US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", IN: "INR", JP: "JPY", MX: "MXN", BR: "BRL", CH: "CHF",
    SE: "SEK", NO: "NOK", DK: "DKK", NZ: "NZD", SG: "SGD", HK: "HKD", KR: "KRW", PL: "PLN", ZA: "ZAR",
  }
  try {
    const region = new Intl.Locale(navigator.language).region ?? "US"
    if (euros.has(region)) return "EUR"
    return byRegion[region] ?? "USD"
  } catch {
    return "USD"
  }
}

export { SEEDS }
