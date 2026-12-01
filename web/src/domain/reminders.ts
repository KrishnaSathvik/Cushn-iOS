import { addMonths, fromOrdinal, ordinal, today, type CalendarDay, type YearMonth } from "./calendar.ts"
import type { Ledger } from "./ledger.ts"
import { formatMoney, type Money } from "./money.ts"
import { monthDay } from "./presentation.ts"
import { findRow, projectMonth, type MonthRow } from "./projector.ts"

export type ReminderKind = "threeDaysBefore" | "dueToday"

export type ReminderPreferences = {
  enabled: boolean
  threeDaysBefore: boolean
  dueToday: boolean
  hour: number
  minute: number
}

export type PlannedReminder = {
  id: string
  paymentID: string
  month: YearMonth
  kind: ReminderKind
  name: string
  amount: Money
  dueDate: CalendarDay
  fireAt: number
}

export type InboxEntry = {
  id: string
  paymentID: string
  month: YearMonth
  kind: ReminderKind
  name: string
  amount: Money
  dueDate: CalendarDay
  occurredAt: number
  readAt: number | null
}

export type InboxFile = {
  lastLook: number | null
  entries: InboxEntry[]
}

export const defaultPreferences: ReminderPreferences = {
  enabled: true,
  threeDaysBefore: true,
  dueToday: true,
  hour: 9,
  minute: 0,
}

const lookbackDays = 45
const inboxLimit = 200

export function remindersIn(month: YearMonth, ledger: Ledger, preferences: ReminderPreferences): PlannedReminder[] {
  const kinds = preferenceKinds(preferences)
  if (kinds.length === 0) return []
  return projectMonth(month, ledger).rows
    .filter((row) => row.status === "unconfirmed")
    .flatMap((row) => kinds.flatMap((kind) => {
      const fireDay = addDays(row.dueDate, kind === "threeDaysBefore" ? -3 : 0)
      const fireAt = localInstant(fireDay, preferences.hour, preferences.minute)
      if (fireAt == null) return []
      return [{
        id: `${row.id}.${ordinal(month)}.${kind}`,
        paymentID: row.id,
        month,
        kind,
        name: row.name,
        amount: row.amount,
        dueDate: row.dueDate,
        fireAt,
      }]
    }))
}

/** Reminder moments that passed since the inbox last looked. A first look records the time and adds nothing. */
export function catchUp(file: InboxFile, ledger: Ledger, preferences: ReminderPreferences, now: number): { file: InboxFile; added: InboxEntry[] } {
  if (file.lastLook == null) return { file: { lastLook: now, entries: file.entries }, added: [] }
  const added = occurred(file.lastLook, now, ledger, preferences).map(entryFrom)
  const lastLook = Math.max(file.lastLook, now)
  if (added.length === 0) return { file: { lastLook, entries: file.entries }, added: [] }
  const byID = new Map(file.entries.map((entry) => [entry.id, entry]))
  for (const entry of added) byID.set(entry.id, entry)
  const entries = [...byID.values()]
    .sort((a, b) => (a.occurredAt === b.occurredAt ? a.id.localeCompare(b.id) : b.occurredAt - a.occurredAt))
    .slice(0, inboxLimit)
  return { file: { lastLook, entries }, added }
}

export function inboxStatus(row: MonthRow | null, today: CalendarDay): string {
  if (!row) return "No longer on your list"
  if (row.status === "paid") return "Marked paid"
  if (row.status === "skipped") return "Skipped"
  const span = daySpan(today, row.dueDate)
  if (span === 0) return "Due today"
  if (span < 0) return `Was due ${monthDay(row.dueDate, false)}`
  if (span === 1) return "Due tomorrow"
  return `Due in ${span} days`
}

export function inboxDetail(row: MonthRow | null, entry: InboxEntry, day: CalendarDay): string {
  const amount = formatMoney(entry.amount)
  const due = row?.dueDate ?? entry.dueDate
  if (row && row.status === "unconfirmed" && daySpan(day, row.dueDate) < 0) return amount
  return `${amount} · ${monthDay(due, false)}`
}

function occurred(lastLook: number, now: number, ledger: Ledger, preferences: ReminderPreferences): PlannedReminder[] {
  const earliest = Math.max(lastLook, now - lookbackDays * 86_400_000)
  if (earliest >= now) return []
  const first = monthOf(earliest)
  const last = addMonths(monthOf(now), 1)
  const passed: PlannedReminder[] = []
  for (let cursor = ordinal(first); cursor <= ordinal(last); cursor += 1) {
    for (const reminder of remindersIn(fromOrdinal(cursor), ledger, preferences)) {
      if (reminder.fireAt > earliest && reminder.fireAt <= now) passed.push(reminder)
    }
  }
  return passed.sort((a, b) => (a.fireAt === b.fireAt ? a.id.localeCompare(b.id) : a.fireAt - b.fireAt))
}

function entryFrom(reminder: PlannedReminder): InboxEntry {
  return {
    id: `${reminder.paymentID}.${ordinal(reminder.month)}`,
    paymentID: reminder.paymentID,
    month: reminder.month,
    kind: reminder.kind,
    name: reminder.name,
    amount: reminder.amount,
    dueDate: reminder.dueDate,
    occurredAt: reminder.fireAt,
    readAt: null,
  }
}

function preferenceKinds(preferences: ReminderPreferences): ReminderKind[] {
  if (!preferences.enabled) return []
  const kinds: ReminderKind[] = []
  if (preferences.threeDaysBefore) kinds.push("threeDaysBefore")
  if (preferences.dueToday) kinds.push("dueToday")
  return kinds
}

function addDays(day: CalendarDay, count: number): CalendarDay {
  const date = new Date(Date.UTC(day.year, day.month - 1, day.day + count, 12))
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() }
}

function localInstant(day: CalendarDay, hour: number, minute: number): number | null {
  const date = new Date(day.year, day.month - 1, day.day, hour, minute, 0, 0)
  return Number.isNaN(date.getTime()) ? null : date.getTime()
}

function monthOf(instant: number): YearMonth {
  const day = today(undefined, new Date(instant))
  return { year: day.year, month: day.month }
}

function daySpan(from: CalendarDay, to: CalendarDay): number {
  return Math.round((Date.UTC(to.year, to.month - 1, to.day) - Date.UTC(from.year, from.month - 1, from.day)) / 86_400_000)
}

export function entryRow(entry: InboxEntry, ledger: Ledger): MonthRow | null {
  return findRow(projectMonth(entry.month, ledger), entry.paymentID)
}
