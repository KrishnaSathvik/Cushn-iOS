import { calendarCells, dayCount, dueDay, ordinal, resolveDue, sameDay, sameMonth, type CalendarDay, type YearMonth } from "./calendar.ts"
import { editingText, formatMoney, minorDigits, MoneyParseError, parseMoney, yearlyEstimate, type Money } from "./money.ts"
import { SEEDS } from "./ledger.ts"
import type { PaymentStatus } from "./ledger.ts"
import { suggestedCategoryId } from "./brandMatcher.ts"
import { dueState } from "./review.ts"
import type { CurrencyOverview } from "./analytics.ts"
import type { MonthRow } from "./projector.ts"

export type PaymentForm = {
  name: string
  amountText: string
  currencyCode: string
  dueDay: number | null
  categoryID: string
}

export type PaymentFormErrors = { name?: string; amount?: string; dueDay?: string }

export type RowText = {
  dueLine: string
  isPastDue: boolean
  amountText: string
  accessibilityLabel: string
  statusActionLabel: string
}

export function rowText(row: MonthRow, today: CalendarDay): RowText {
  const short = monthDay(row.dueDate, false)
  const wide = monthDay(row.dueDate, true)
  const state = dueState(row, today)
  const inCurrentMonth = sameMonth(row.dueDate, today)
  const isPastDue = inCurrentMonth && state === "pastDue"
  const dueLine = isPastDue ? `${short} · Not marked paid` : inCurrentMonth && state === "dueToday" ? "Due today" : short
  const amountText = formatMoney(row.amount)
  const statusWord = row.status === "unconfirmed" ? "unconfirmed" : row.status === "paid" ? "marked paid" : "skipped"
  const statusActionLabel =
    row.status === "unconfirmed"
      ? `Mark ${row.name} paid`
      : row.status === "paid"
        ? `Undo paid for ${row.name}`
        : `${row.name} skipped, show options`
  return {
    dueLine,
    isPastDue,
    amountText,
    accessibilityLabel: `${row.name}, due ${wide}, ${amountText}, ${statusWord}${isPastDue ? ", past due" : ""}`,
    statusActionLabel,
  }
}

export function monthDay(day: CalendarDay, wide: boolean): string {
  return new Intl.DateTimeFormat(undefined, { month: wide ? "long" : "short", day: "numeric" }).format(noon(day))
}

export function weekdayMonthDay(day: CalendarDay): string {
  return new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(noon(day))
}

export function monthName(month: YearMonth): string {
  return new Intl.DateTimeFormat(undefined, { month: "long" }).format(noon({ year: month.year, month: month.month, day: 1 }))
}

export function shortMonthName(month: YearMonth): string {
  return new Intl.DateTimeFormat(undefined, { month: "short" }).format(noon({ year: month.year, month: month.month, day: 1 }))
}

export function monthYear(month: YearMonth): string {
  return new Intl.DateTimeFormat(undefined, { month: "long", year: "numeric" }).format(
    noon({ year: month.year, month: month.month, day: 1 }),
  )
}

export function fullDate(day: CalendarDay): string {
  return new Intl.DateTimeFormat(undefined, { month: "long", day: "numeric", year: "numeric" }).format(noon(day))
}

function noon(day: CalendarDay): Date {
  return new Date(day.year, day.month - 1, day.day, 12)
}

export function validatedForm(form: PaymentForm): { draft: { name: string; amount: Money; dueDay: { value: number }; categoryID: string } } | { errors: PaymentFormErrors } {
  const errors: PaymentFormErrors = {}
  if (!form.name.trim()) errors.name = "Enter a name"
  let amount: Money | null = null
  if (!form.amountText.trim()) {
    errors.amount = "Enter an amount"
  } else {
    try {
      amount = parseMoney(form.amountText, form.currencyCode)
    } catch (error) {
      if (error instanceof MoneyParseError && error.code === "negative") errors.amount = "Amount can't be negative"
      else if (error instanceof MoneyParseError && error.code === "tooManyDecimals") {
        const digits = minorDigits(form.currencyCode)
        errors.amount = digits === 0 ? `${form.currencyCode} doesn't use decimals` : `Use no more than ${digits} decimal places`
      } else if (error instanceof MoneyParseError && error.code === "tooLarge") errors.amount = "That amount is too large"
      else errors.amount = "Enter a valid amount"
    }
  }
  const day = form.dueDay === null ? null : dueDay(form.dueDay)
  if (!day) errors.dueDay = "Choose a due day"
  if (!amount || !day || errors.name || errors.amount || errors.dueDay) return { errors }
  return { draft: { name: form.name, amount, dueDay: day, categoryID: form.categoryID } }
}

export function formFromRow(row: MonthRow): PaymentForm {
  return {
    name: row.name,
    amountText: editingText(row.amount),
    currencyCode: row.amount.currencyCode,
    dueDay: row.nominalDueDay.value,
    categoryID: row.categoryID,
  }
}

export type CategoryChoice = { categoryID: string; isChosen: boolean }

export function initialChoice(explicit: string | null): CategoryChoice {
  return { categoryID: explicit ?? SEEDS.other.id, isChosen: explicit !== null }
}

export function choiceForSaved(categoryID: string): CategoryChoice {
  return { categoryID, isChosen: true }
}

export function choiceAfterName(choice: CategoryChoice, name: string, available: readonly string[]): CategoryChoice {
  if (choice.isChosen) return choice
  return { categoryID: suggestedCategoryId(name, available), isChosen: false }
}

export function dueDetail(row: MonthRow): string {
  const date = monthDay(row.dueDate, true)
  return row.dueDate.day < row.nominalDueDay.value ? `${date} (last day of the month)` : date
}

export type TypeKind = "expenses" | "cardRepayments" | "investmentsAndTransfers" | "other"

export type TypeSlice = { kind: TypeKind; amount: number }

const typeTitles: Record<TypeKind, string> = {
  expenses: "Estimated expenses",
  cardRepayments: "Card repayments",
  investmentsAndTransfers: "Investments and transfers",
  other: "Other",
}

export function typeTitle(kind: TypeKind): string {
  return typeTitles[kind]
}

export function typeSlices(overview: CurrencyOverview): TypeSlice[] {
  const slices: TypeSlice[] = [
    { kind: "expenses", amount: overview.flows.estimatedExpenses },
    { kind: "cardRepayments", amount: overview.flows.creditRepayments },
    { kind: "investmentsAndTransfers", amount: overview.flows.investments + overview.flows.transfers },
    { kind: "other", amount: overview.flows.unclassified },
  ]
  return slices
    .map((slice, index) => ({ slice, index }))
    .filter((item) => item.slice.amount > 0)
    .sort((a, b) => (a.slice.amount !== b.slice.amount ? b.slice.amount - a.slice.amount : a.index - b.index))
    .map((item) => item.slice)
}

export function comparisonText(overview: CurrencyOverview, month: YearMonth): string | null {
  const comparison = overview.scheduledComparison
  if (comparison.previous <= 0) return null
  const name = monthName(previous(month))
  if (comparison.delta === 0) return `Same as ${name}`
  const sign = comparison.delta > 0 ? "+" : "−"
  const amount = formatMoney({ minorUnits: Math.abs(comparison.delta), currencyCode: overview.currencyCode })
  const share =
    comparison.percent === null
      ? ""
      : ` (${sign}${new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(Math.abs(comparison.percent))}%)`
  return `${sign}${amount}${share} vs. ${name}`
}

function previous(month: YearMonth): YearMonth {
  return month.month === 1 ? { year: month.year - 1, month: 12 } : { year: month.year, month: month.month - 1 }
}

export function yearlyLine(minor: number, currencyCode: string): string | null {
  const estimate = yearlyEstimate({ minorUnits: minor, currencyCode })
  return estimate && minor > 0 ? `About ${formatMoney(estimate)} a year` : null
}

export type DayLoad = "one" | "two" | "many"

export function dayLoad(count: number): DayLoad | null {
  if (count <= 0) return null
  if (count === 1) return "one"
  if (count === 2) return "two"
  return "many"
}

export function marksFor(rows: readonly MonthRow[]): PaymentStatus[] {
  const order: PaymentStatus[] = ["unconfirmed", "paid", "skipped"]
  return order.flatMap((status) => rows.filter((row) => row.status === status).map(() => status)).slice(0, 3)
}

export function rowsByDay(rows: readonly MonthRow[]): Map<string, MonthRow[]> {
  const map = new Map<string, MonthRow[]>()
  for (const row of rows) {
    const key = `${row.dueDate.year}-${row.dueDate.month}-${row.dueDate.day}`
    const list = map.get(key) ?? []
    list.push(row)
    map.set(key, list)
  }
  return map
}

export function dayKey(day: CalendarDay): string {
  return `${day.year}-${day.month}-${day.day}`
}

export function monthCells(month: YearMonth, firstWeekday: number): (CalendarDay | null)[] {
  return calendarCells(month, firstWeekday)
}

export function firstWeekday(): number {
  const locale = new Intl.Locale(navigator.language) as Intl.Locale & { weekInfo?: { firstDay?: number } }
  const first = locale.weekInfo?.firstDay
  if (!first) return 1
  return first === 7 ? 1 : first + 1
}

export function weekdaySymbols(first: number): string[] {
  // January 1, 2023 is a Sunday. Format in UTC so a local offset can't shift the letters back a day.
  const symbols = Array.from({ length: 7 }, (_, index) =>
    new Intl.DateTimeFormat(undefined, { weekday: "narrow", timeZone: "UTC" }).format(new Date(Date.UTC(2023, 0, 1 + index, 12))),
  )
  return [...symbols.slice(first - 1), ...symbols.slice(0, first - 1)]
}

export { dayCount, formatMoney, ordinal, resolveDue, sameDay, sameMonth }
