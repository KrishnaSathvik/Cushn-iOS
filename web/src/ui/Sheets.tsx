import { useRef, useState, type ReactNode } from "react"
import { LATEST, ORIGIN, type YearMonth } from "../domain/calendar.ts"
import type { ReportingKind } from "../domain/ledger.ts"
import { SEEDS } from "../domain/ledger.ts"
import { formatMoney } from "../domain/money.ts"
import { matchBrand, nameFromTyping } from "../domain/brandMatcher.ts"
import {
  choiceAfterName,
  choiceForSaved,
  dueDetail,
  formFromRow,
  initialChoice,
  monthName,
  monthYear,
  shortMonthName,
  validatedForm,
  type PaymentForm,
  type PaymentFormErrors,
} from "../domain/presentation.ts"
import { pastDueRows } from "../domain/review.ts"
import { entryRow, inboxDetail, inboxStatus } from "../domain/reminders.ts"
import { projectMonth } from "../domain/projector.ts"
import { useCloseOnEscape } from "./Home.tsx"
import { CushnMark, PaymentIcon, IconReorder } from "./icons.tsx"
import { PaymentRow } from "./row.tsx"
import { useCushn, type Panel } from "../store.tsx"

const CURRENCIES = ["USD", "EUR", "GBP", "CAD", "AUD", "INR", "JPY", "MXN", "BRL", "CHF", "SEK", "NOK", "DKK", "NZD", "SGD", "HKD", "KRW", "PLN", "ZAR"]

const KINDS: { id: ReportingKind; label: string }[] = [
  { id: "expense", label: "Estimated expenses" },
  { id: "creditRepayment", label: "Card repayments" },
  { id: "investment", label: "Investments" },
  { id: "transfer", label: "Transfers" },
  { id: "unclassified", label: "Other" },
]

export function ActiveSheet() {
  const cushn = useCushn()
  const panel = cushn.stack.at(-1) ?? null
  useCloseOnEscape(() => {
    if (panel) cushn.pop()
  })
  if (!panel) return null
  return (
    <div className="backdrop" onMouseDown={cushn.pop}>
      <div className="sheet" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <SheetBody panel={panel} />
      </div>
    </div>
  )
}

function SheetBody({ panel }: { panel: Panel }) {
  switch (panel.kind) {
    case "add":
    case "edit":
      return <Editor panel={panel} />
    case "detail":
      return <Detail id={panel.id} month={panel.month} />
    case "settings":
      return <Settings />
    case "months":
      return <Months />
    case "sections":
      return <Sections />
    case "section":
      return <SectionEditor id={panel.id} />
    case "review":
      return <Review month={panel.month} />
    case "reminders":
      return <Reminders />
    case "about":
      return <About />
    default: {
      const never: never = panel
      return never
    }
  }
}

function SheetHeader({ title, onClose, closeLabel = "Close", action }: { title: string; onClose: () => void; closeLabel?: string; action?: ReactNode }) {
  return (
    <div className="sheet-head">
      <button type="button" className="text-button" onClick={onClose}>{closeLabel}</button>
      <h2>{title}</h2>
      {action ?? <span className="sheet-side" />}
    </div>
  )
}

function Editor({ panel }: { panel: Extract<Panel, { kind: "add" }> | Extract<Panel, { kind: "edit" }> }) {
  const cushn = useCushn()
  const editing = panel.kind === "edit" ? projectMonth(panel.month, cushn.ledger).rows.find((row) => row.id === panel.id) ?? null : null
  const startingChoice = panel.kind === "edit" && editing ? choiceForSaved(editing.categoryID) : initialChoice(panel.kind === "add" ? panel.categoryID : null)
  const [form, setForm] = useState<PaymentForm>(editing ? formFromRow(editing) : {
    name: "",
    amountText: "",
    currencyCode: cushn.currency,
    dueDay: null,
    categoryID: startingChoice.categoryID,
  })
  const [choice, setChoice] = useState(startingChoice)
  const [errors, setErrors] = useState<PaymentFormErrors>({})
  const [showDays, setShowDays] = useState(false)
  const [showSections, setShowSections] = useState(false)
  const [showCurrencies, setShowCurrencies] = useState(false)
  if (panel.kind === "edit" && !editing) return null
  const when = panel.kind === "edit" ? panel.month : cushn.month
  const categories = projectMonth(when, cushn.ledger).allCategories
  const section = categories.find((category) => category.id === choice.categoryID)
  const suggested = !choice.isChosen && choice.categoryID !== SEEDS.other.id
  const isCurrent = when.year === cushn.current.year && when.month === cushn.current.month
  const context = panel.kind === "edit"
    ? `Changes apply from ${monthName(when)} onward. Earlier months stay as they are.`
    : isCurrent
      ? null
      : `Adding from ${monthYear(when)} onward`

  function save() {
    const result = validatedForm({ ...form, name: nameFromTyping(form.name, false), categoryID: choice.categoryID })
    if ("errors" in result) {
      setErrors(result.errors)
      return
    }
    if (panel.kind === "add") cushn.add(result.draft, cushn.month)
    else cushn.edit(panel.id, result.draft, panel.month)
    cushn.pop()
  }

  return (
    <>
      <SheetHeader title={panel.kind === "add" ? "New payment" : "Edit payment"} onClose={cushn.pop} closeLabel="Cancel" action={<button type="button" className="text-button strong" onClick={save}>Save</button>} />
      <div className="sheet-body">
        <label className="field">
          <span>Name</span>
          <span className="name-line">
            <input
              value={form.name}
              autoFocus
              autoCapitalize="words"
              autoCorrect="off"
              spellCheck={false}
              placeholder="Netflix, rent, electric"
              onChange={(event) => {
                const name = nameFromTyping(event.target.value, true)
                const next = choiceAfterName(choice, name, categories.map((category) => category.id))
                setChoice(next)
                setForm({ ...form, name, categoryID: next.categoryID })
              }}
              onBlur={() => setForm({ ...form, name: nameFromTyping(form.name, false) })}
            />
            {matchBrand(form.name)?.icon ? <PaymentIcon name={form.name} /> : null}
          </span>
          {errors.name ? <em>{errors.name}</em> : null}
        </label>
        <label className="field">
          <span>Amount</span>
          <span className="amount-line">
            <button type="button" className="currency" onClick={() => setShowCurrencies((open) => !open)}>{form.currencyCode}</button>
            <input inputMode="decimal" value={form.amountText} placeholder="0.00" onChange={(event) => setForm({ ...form, amountText: event.target.value })} />
          </span>
          {errors.amount ? <em>{errors.amount}</em> : null}
          {showCurrencies ? (
            <div className="choices">
              {CURRENCIES.map((code) => (
                <button type="button" key={code} className={code === form.currencyCode ? "choice selected" : "choice"} onClick={() => { setForm({ ...form, currencyCode: code }); setShowCurrencies(false) }}>{code}</button>
              ))}
            </div>
          ) : null}
        </label>
        <div className="field">
          <button type="button" className="field-button" onClick={() => setShowDays((open) => !open)}>
            <span>Due day</span>
            <strong>{form.dueDay ?? "Choose"}</strong>
          </button>
          {errors.dueDay ? <em>{errors.dueDay}</em> : null}
          {form.dueDay != null && form.dueDay > 28 ? <p className="secondary">In shorter months, this falls on the last day.</p> : null}
          {showDays ? (
            <div className="day-grid">
              {Array.from({ length: 31 }, (_, index) => index + 1).map((day) => (
                <button type="button" key={day} className={form.dueDay === day ? "day-choice selected" : "day-choice"} onClick={() => { setForm({ ...form, dueDay: day }); setShowDays(false) }}>{day}</button>
              ))}
            </div>
          ) : null}
        </div>
        <div className="field">
          <button type="button" className="field-button" onClick={() => setShowSections((open) => !open)}>
            <span>Section{suggested ? " · Suggested" : ""}</span>
            <strong>{section?.title ?? "Other"}</strong>
          </button>
          {showSections ? (
            <div className="choices stack">
              {categories.map((category) => (
                <button type="button" key={category.id} className={category.id === choice.categoryID ? "choice selected" : "choice"} onClick={() => { setChoice({ categoryID: category.id, isChosen: true }); setForm({ ...form, categoryID: category.id }); setShowSections(false) }}>{category.title}</button>
              ))}
            </div>
          ) : null}
        </div>
        {context ? <p className="secondary context">{context}</p> : null}
      </div>
    </>
  )
}

function Detail({ id, month }: { id: string; month: YearMonth }) {
  const cushn = useCushn()
  const row = projectMonth(month, cushn.ledger).rows.find((item) => item.id === id) ?? null
  const [confirming, setConfirming] = useState(false)
  if (!row) return null
  const created = cushn.ledger.payments[id]?.createdMonth
  const sameCreated = created && created.year === month.year && created.month === month.month
  const previous = month.month === 1 ? { year: month.year - 1, month: 12 } : { year: month.year, month: month.month - 1 }
  const status = row.status === "paid" ? `Marked paid` : row.status === "skipped" ? `Skipped for ${monthName(month)}` : "Not marked paid"
  return (
    <>
      <SheetHeader title="Payment" onClose={cushn.pop} closeLabel="Done" />
      <div className="sheet-body">
        <div className="detail-hero">
          <PaymentIcon name={row.name} />
          <div>
            <h3>{row.name}</h3>
            <p className="hero-amount">{formatMoney(row.amount)}</p>
            <p className="secondary">{dueDetail(row)}</p>
            <p className="secondary">{status}</p>
          </div>
        </div>
        <div className="action-list">
          {row.status !== "paid" ? <button type="button" onClick={() => cushn.mark(id, month, "paid")}>Mark paid</button> : <button type="button" onClick={() => cushn.mark(id, month, "unconfirmed")}>Undo paid</button>}
          {row.status !== "skipped" ? <button type="button" onClick={() => cushn.mark(id, month, "skipped")}>Skip this month</button> : <button type="button" onClick={() => cushn.mark(id, month, "unconfirmed")}>Undo skip</button>}
          <button type="button" onClick={() => cushn.push({ kind: "edit", id, month })}>Edit</button>
        </div>
        <div className="action-list">
          <button type="button" className="destructive" onClick={() => setConfirming(true)}>Remove</button>
        </div>
        {confirming ? (
          <div className="confirm">
            <p>Remove from {monthName(month)} onward?</p>
            <p className="secondary">{sameCreated ? "It wasn't in any earlier month." : `${monthName(previous)} and earlier months stay in your history.`}</p>
            <div className="confirm-actions">
              <button type="button" onClick={() => setConfirming(false)}>Cancel</button>
              <button type="button" className="destructive" onClick={() => { cushn.remove(id, month); cushn.pop() }}>Remove</button>
            </div>
          </div>
        ) : null}
      </div>
    </>
  )
}

function Settings() {
  const cushn = useCushn()
  return (
    <>
      <SheetHeader title="Settings" onClose={cushn.pop} closeLabel="Done" />
      <div className="sheet-body">
        <p className="field-label">Appearance</p>
        <div className="segmented">
          {(["system", "light", "dark"] as const).map((choice) => (
            <button type="button" key={choice} aria-pressed={cushn.theme === choice} onClick={() => cushn.setTheme(choice)}>{choice === "system" ? "System" : choice === "light" ? "Light" : "Dark"}</button>
          ))}
        </div>
        <label className="field">
          <span>Currency for new payments</span>
          <select value={cushn.currency} onChange={(event) => cushn.setCurrency(event.target.value)}>
            {CURRENCIES.map((code) => <option key={code} value={code}>{code}</option>)}
          </select>
        </label>
        <div className="note">
          <h3>On your device</h3>
          <p>Your list stays in this browser. Cushn has no account and doesn't send it anywhere. A check mark is your own record.</p>
        </div>
        <div className="note">
          <h3>Add to Home Screen</h3>
          <p>On iPhone, open this page in Safari, tap Share, then Add to Home Screen. It then opens full screen, like the app.</p>
        </div>
        <p className="field-label">Reminders</p>
        <ReminderSwitches />
        <p className="field-label">About</p>
        <div className="about-brand">
          <CushnMark height={34} />
          <div>
            <strong>Cushn</strong>
            <span>See what's due. Mark what's done.</span>
          </div>
        </div>
        <div className="about-row">
          <span>Version</span>
          <strong>1.0.0</strong>
        </div>
        <a className="about-link" href="https://cushn.app/privacy" target="_blank" rel="noreferrer">Privacy Policy</a>
        <a className="about-link" href="https://cushn.app/support" target="_blank" rel="noreferrer">Support</a>
      </div>
    </>
  )
}

function Months() {
  const cushn = useCushn()
  const [year, setYear] = useState(cushn.month.year)
  const months = Array.from({ length: 12 }, (_, index) => ({ year, month: index + 1 }))
  const showingCurrent = cushn.month.year === cushn.current.year && cushn.month.month === cushn.current.month
  return (
    <>
      <SheetHeader title="Select month" onClose={cushn.pop} closeLabel="Cancel" />
      <div className="sheet-body">
        <div className="year-stepper">
          <button type="button" aria-label="Previous year" disabled={year <= ORIGIN.year} onClick={() => setYear((value) => value - 1)}>‹</button>
          <span>{year}</span>
          <button type="button" aria-label="Next year" disabled={year >= LATEST.year} onClick={() => setYear((value) => value + 1)}>›</button>
        </div>
        <div className="month-grid">
          {months.map((item) => {
            const selected = item.year === cushn.month.year && item.month === cushn.month.month
            const isNow = item.year === cushn.current.year && item.month === cushn.current.month
            const className = selected ? "month-cell selected" : isNow ? "month-cell current" : "month-cell"
            return (
              <button type="button" key={item.month} className={className} onClick={() => { cushn.setMonth(item); cushn.pop() }}>
                {shortMonthName(item)}
              </button>
            )
          })}
        </div>
        {showingCurrent ? null : (
          <button type="button" className="text-button go-current" onClick={() => { cushn.setMonth(cushn.current); cushn.pop() }}>
            Go to {monthYear(cushn.current)}
          </button>
        )}
      </div>
    </>
  )
}

function Sections() {
  const cushn = useCushn()
  const [name, setName] = useState("")
  const order = cushn.view.allCategories.map((category) => category.id)
  return (
    <>
      <SheetHeader title="Sections" onClose={cushn.pop} closeLabel="Done" />
      <div className="sheet-body">
        {cushn.view.allCategories.map((category, index) => (
          <div className="section-row" key={category.id}>
            <button type="button" className="section-name" onClick={() => cushn.push({ kind: "section", id: category.id })}>{category.title}</button>
            <button type="button" className="text-button" disabled={index === 0} onClick={() => shift(order, index, -1, cushn.moveSections)}>Up</button>
            <button type="button" className="text-button" disabled={index === order.length - 1} onClick={() => shift(order, index, 1, cushn.moveSections)}>Down</button>
          </div>
        ))}
        <form className="add-section" onSubmit={(event) => { event.preventDefault(); if (name.trim()) { cushn.addSection(name); setName("") } }}>
          <input value={name} placeholder="New section" onChange={(event) => setName(event.target.value)} />
          <button type="submit" className="text-button strong">Add</button>
        </form>
        <p className="secondary context">Applies from {monthName(cushn.month)} onward. Earlier months stay as they are.</p>
      </div>
    </>
  )
}

function SectionEditor({ id }: { id: string }) {
  const cushn = useCushn()
  const category = cushn.view.allCategories.find((item) => item.id === id)
  const [name, setName] = useState(category?.title ?? "")
  const [confirming, setConfirming] = useState(false)
  if (!category) return null
  return (
    <>
      <SheetHeader
        title="Section"
        onClose={cushn.pop}
        closeLabel="Cancel"
        action={<button type="button" className="text-button strong" onClick={() => { if (name.trim() && name.trim() !== category.title) cushn.renameSection(id, name); cushn.pop() }}>Save</button>}
      />
      <div className="sheet-body">
        <label className="field">
          <span>Name</span>
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label className="field">
          <span>Counts as</span>
          <select value={category.kind} onChange={(event) => cushn.setSectionKind(id, event.target.value as ReportingKind)}>
            {KINDS.map((kind) => <option key={kind.id} value={kind.id}>{kind.label}</option>)}
          </select>
        </label>
        <PaymentOrder categoryID={id} />
        {id !== SEEDS.other.id ? <button type="button" className="destructive plain" onClick={() => setConfirming(true)}>Remove section</button> : null}
        {confirming ? (
          <div className="confirm">
            <p>Remove {category.title} from {monthName(cushn.month)} onward?</p>
            <p className="secondary">Its payments move to Other. Earlier months stay as they are.</p>
            <div className="confirm-actions">
              <button type="button" onClick={() => setConfirming(false)}>Cancel</button>
              <button type="button" className="destructive" onClick={() => { cushn.removeSection(id); cushn.pop() }}>Remove</button>
            </div>
          </div>
        ) : null}
      </div>
    </>
  )
}

function PaymentOrder({ categoryID }: { categoryID: string }) {
  const cushn = useCushn()
  const rows = cushn.view.sections.find((section) => section.id === categoryID)?.rows ?? []
  const saved = rows.map((row) => row.id)
  const [order, setOrder] = useState<string[] | null>(null)
  const [lift, setLift] = useState<string | null>(null)
  const orderRef = useRef<string[] | null>(null)
  const dragID = useRef<string | null>(null)
  const ids = order ?? saved
  if (rows.length < 2) return null
  const byID = new Map(rows.map((row) => [row.id, row.name]))
  function finish(target: HTMLButtonElement, pointerId: number) {
    if (target.hasPointerCapture(pointerId)) target.releasePointerCapture(pointerId)
    if (orderRef.current) cushn.reorderRows(orderRef.current)
    dragID.current = null
    orderRef.current = null
    setLift(null)
    setOrder(null)
  }

  return (
    <div className={lift ? "order-list dragging" : "order-list"}>
      <p className="field-label">Order</p>
      {ids.map((id, index) => (
        <div className={lift === id ? "order-row lifting" : "order-row"} key={id} data-order-id={id}>
          <button
            type="button"
            className="drag-handle"
            aria-label={`Drag to reorder ${byID.get(id) ?? "payment"}`}
            onPointerDown={(event) => {
              if (event.pointerType === "mouse" && event.button !== 0) return
              event.preventDefault()
              dragID.current = id
              orderRef.current = ids
              setLift(id)
              setOrder(ids)
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
            onPointerMove={(event) => {
              if (!dragID.current || !orderRef.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
              const over = neighborAt(orderRef.current, dragID.current, event.clientY)
              if (!over) return
              const next = moveItem(orderRef.current, dragID.current, over)
              orderRef.current = next
              setOrder(next)
            }}
            onPointerUp={(event) => finish(event.currentTarget, event.pointerId)}
            onPointerCancel={(event) => finish(event.currentTarget, event.pointerId)}
          >
            <IconReorder />
          </button>
          <span>{byID.get(id)}</span>
          <button type="button" className="text-button" disabled={index === 0} onClick={() => cushn.reorderRows(moveIndex(ids, index, -1))}>Up</button>
          <button type="button" className="text-button" disabled={index === ids.length - 1} onClick={() => cushn.reorderRows(moveIndex(ids, index, 1))}>Down</button>
        </div>
      ))}
      <p className="secondary">Order applies from {monthName(cushn.month)} onward. Earlier months stay as they are.</p>
    </div>
  )
}

function neighborAt(ids: readonly string[], id: string, y: number): string | null {
  const index = ids.indexOf(id)
  if (index < 0) return null
  const rows = [...document.querySelectorAll<HTMLElement>(".order-list [data-order-id]")]
  const before = index > 0 ? rows.find((row) => row.dataset.orderId === ids[index - 1]) : null
  const after = index < ids.length - 1 ? rows.find((row) => row.dataset.orderId === ids[index + 1]) : null
  if (after) {
    const box = after.getBoundingClientRect()
    if (y > box.top + box.height / 2) return ids[index + 1]
  }
  if (before) {
    const box = before.getBoundingClientRect()
    if (y < box.top + box.height / 2) return ids[index - 1]
  }
  return null
}

function moveItem(ids: string[], id: string, over: string): string[] {
  const from = ids.indexOf(id)
  const to = ids.indexOf(over)
  if (from < 0 || to < 0 || from === to) return ids
  const next = [...ids]
  next.splice(from, 1)
  next.splice(to, 0, id)
  return next
}

function moveIndex(ids: string[], index: number, direction: number): string[] {
  return moveItem(ids, ids[index], ids[index + direction])
}

function Review({ month }: { month: YearMonth }) {
  const cushn = useCushn()
  const [ids] = useState(() => pastDueRows(month, cushn.ledger, cushn.today).map((row) => row.id))
  const view = projectMonth(month, cushn.ledger)
  const rows = ids.flatMap((id) => view.rows.filter((row) => row.id === id))
  return (
    <>
      <SheetHeader title={monthName(month)} onClose={cushn.pop} closeLabel="Done" />
      <div className="sheet-body">
        <p className="secondary context">Mark what you paid, skip what you didn't, or leave anything as it is. Changes apply to {monthName(month)} only.</p>
        {rows.map((row) => <PaymentRow key={row.id} row={row} month={month} />)}
      </div>
    </>
  )
}

function ReminderSwitches() {
  const cushn = useCushn()
  const { reminders, setReminders } = cushn
  const time = `${String(reminders.hour).padStart(2, "0")}:${String(reminders.minute).padStart(2, "0")}`
  const blocked = typeof Notification !== "undefined" && Notification.permission === "denied"
  return (
    <>
      <label className="switch-row">
        <span>Payment reminders</span>
        <input type="checkbox" checked={reminders.enabled} onChange={(event) => setReminders({ ...reminders, enabled: event.target.checked })} />
      </label>
      {reminders.enabled ? (
        <>
          <label className="switch-row">
            <span>3 days before</span>
            <input type="checkbox" checked={reminders.threeDaysBefore} onChange={(event) => setReminders({ ...reminders, threeDaysBefore: event.target.checked })} />
          </label>
          <label className="switch-row">
            <span>On the due date</span>
            <input type="checkbox" checked={reminders.dueToday} onChange={(event) => setReminders({ ...reminders, dueToday: event.target.checked })} />
          </label>
          <label className="switch-row">
            <span>Time</span>
            <input
              type="time"
              value={time}
              onChange={(event) => {
                const [hour, minute] = event.target.value.split(":").map(Number)
                if (Number.isInteger(hour) && Number.isInteger(minute)) setReminders({ ...reminders, hour, minute })
              }}
            />
          </label>
        </>
      ) : null}
      <p className="secondary context">{blocked ? "This browser is blocking notifications. Reminders still collect in the bell when you open Cushn." : "A reminder can appear while Cushn is open. If it's closed, it waits in the bell until you come back."}</p>
    </>
  )
}

function Reminders() {
  const cushn = useCushn()
  const [filter, setFilter] = useState<"all" | "unread">("all")
  const visible = filter === "all" ? cushn.inbox : cushn.inbox.filter((entry) => entry.readAt == null)
  const unread = cushn.inbox.some((entry) => entry.readAt == null)
  return (
    <>
      <SheetHeader title="Notifications" onClose={cushn.pop} closeLabel="Done" />
      <div className="sheet-body">
        <div className="segmented pair">
          <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All</button>
          <button type="button" aria-pressed={filter === "unread"} onClick={() => setFilter("unread")}>Unread</button>
        </div>
        {unread ? <button type="button" className="text-button mark-read" onClick={cushn.markAllRemindersRead}>Mark all read</button> : null}
        {visible.length === 0 ? (
          <div className="inbox-empty">
            <strong>{filter === "all" ? "No notifications yet" : "You're all caught up"}</strong>
            <span>{filter === "all" ? "Reminders about upcoming payments appear here." : "Nothing unread right now."}</span>
          </div>
        ) : visible.map((entry) => {
          const row = entryRow(entry, cushn.ledger)
          const status = inboxStatus(row, cushn.today)
          const detail = inboxDetail(row, entry, cushn.today)
          return (
            <div key={entry.id} className="inbox-row">
              <button
                type="button"
                onClick={() => {
                  cushn.markReminderRead(entry.id)
                  if (!row) return
                  cushn.pop()
                  cushn.push({ kind: "detail", id: entry.paymentID, month: entry.month })
                }}
              >
                <PaymentIcon name={entry.name} />
                <span>
                  <b>{entry.name}</b>
                  <small>{status}</small>
                  <em>{detail}</em>
                </span>
                {entry.readAt == null ? <i className="unread-dot" /> : null}
              </button>
              <button type="button" className="text-button" onClick={() => cushn.dismissReminder(entry.id)}>Dismiss</button>
            </div>
          )
        })}
      </div>
    </>
  )
}

function About() {
  const cushn = useCushn()
  return (
    <>
      <SheetHeader title="About these figures" onClose={cushn.pop} closeLabel="Done" />
      <div className="sheet-body notes">
        <Note title="Your own record" body="These figures come from amounts you entered and what you marked. Cushn doesn't see your bank, so they aren't verified spending." />
        <Note title="Total scheduled" body="Everything on this month's list, whatever its status." />
        <Note title="A year" body="This month's list multiplied by 12. It's an estimate, and real months can differ when payments change or are skipped." />
        <Note title="Estimated expenses" body="Card repayments, investments and transfers aren't counted as expenses. Change how a section counts in its Counts as setting." />
        <Note title="Progress" body="The bar measures amounts. The count above it measures payments, so the two can differ." />
      </div>
    </>
  )
}

function Note({ title, body }: { title: string; body: string }) {
  return <div className="note"><h3>{title}</h3><p>{body}</p></div>
}

function shift(order: string[], index: number, direction: number, apply: (ids: readonly string[]) => void) {
  const next = [...order]
  const target = index + direction
  const item = next.splice(index, 1)[0]
  if (!item) return
  next.splice(target, 0, item)
  apply(next)
}
