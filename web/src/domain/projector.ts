import { compareMonths, resolveDue, type CalendarDay, type DueDay, type YearMonth } from "./calendar.ts"
import { resolvedCategory, resolvedPayment, SEEDS, statusKey, type Ledger, type PaymentStatus, type ReportingKind } from "./ledger.ts"
import type { Money } from "./money.ts"

export type MonthRow = {
  id: string
  name: string
  amount: Money
  nominalDueDay: DueDay
  dueDate: CalendarDay
  categoryID: string
  reportingKind: ReportingKind
  status: PaymentStatus
  confirmedAt: string | null
}

export type MonthCategory = {
  id: string
  title: string
  kind: ReportingKind
  isUserCreated: boolean
  isOther: boolean
}

export type MonthSection = {
  id: string
  category: MonthCategory
  rows: MonthRow[]
  title: string
}

export type CurrencyTotals = {
  currencyCode: string
  scheduled: number
  markedPaid: number
  unconfirmed: number
  skipped: number
}

export type MonthView = {
  month: YearMonth
  sections: MonthSection[]
  allCategories: MonthCategory[]
  totals: CurrencyTotals[]
  rows: MonthRow[]
}

export function projectMonth(month: YearMonth, ledger: Ledger): MonthView {
  const categories = activeCategories(month, ledger)
  const activeIDs = new Set(categories.map((category) => category.id))
  const kinds = new Map(categories.map((category) => [category.id, category.kind]))
  const rowsByCategory = new Map<string, { position: number; createdAt: string; row: MonthRow }[]>()

  for (const identity of Object.values(ledger.payments)) {
    const state = resolvedPayment(ledger, identity.id, month)
    if (!state?.isIncluded) continue
    const categoryID = activeIDs.has(state.categoryID) ? state.categoryID : SEEDS.other.id
    const status = ledger.statuses[statusKey(identity.id, month)]
    const row: MonthRow = {
      id: identity.id,
      name: state.name,
      amount: state.amount,
      nominalDueDay: state.dueDay,
      dueDate: resolveDue(state.dueDay, month),
      categoryID,
      reportingKind: kinds.get(categoryID) ?? "unclassified",
      status: status?.status ?? "unconfirmed",
      confirmedAt: status?.confirmedAt ?? null,
    }
    const list = rowsByCategory.get(categoryID) ?? []
    list.push({ position: state.sortPosition, createdAt: identity.createdAt, row })
    rowsByCategory.set(categoryID, list)
  }

  const sections = categories.flatMap((category) => {
    const rows = (rowsByCategory.get(category.id) ?? [])
      .sort((a, b) => {
        if (a.position !== b.position) return a.position - b.position
        if (a.createdAt !== b.createdAt) return a.createdAt < b.createdAt ? -1 : 1
        return a.row.id < b.row.id ? -1 : a.row.id > b.row.id ? 1 : 0
      })
      .map((entry) => entry.row)
    if (rows.length === 0 && !category.isUserCreated) return []
    return [{ id: category.id, category, rows, title: category.title }]
  })

  const rows = sections.flatMap((section) => section.rows)
  return { month, sections, allCategories: categories, totals: totalsFor(rows), rows }
}

function activeCategories(month: YearMonth, ledger: Ledger): MonthCategory[] {
  return Object.values(ledger.categories)
    .flatMap((identity) => {
      const state = resolvedCategory(ledger, identity.id, month)
      if (!state?.isActive) return []
      const category: MonthCategory = {
        id: identity.id,
        title: state.name,
        kind: state.kind,
        isUserCreated: identity.isUserCreated,
        isOther: identity.id === SEEDS.other.id,
      }
      return [{ position: state.sortPosition, category }]
    })
    .sort((a, b) => (a.position !== b.position ? a.position - b.position : a.category.id < b.category.id ? -1 : 1))
    .map((entry) => entry.category)
}

function totalsFor(rows: readonly MonthRow[]): CurrencyTotals[] {
  const byCurrency = new Map<string, CurrencyTotals>()
  for (const row of rows) {
    const code = row.amount.currencyCode
    const totals = byCurrency.get(code) ?? { currencyCode: code, scheduled: 0, markedPaid: 0, unconfirmed: 0, skipped: 0 }
    totals.scheduled += row.amount.minorUnits
    switch (row.status) {
      case "paid":
        totals.markedPaid += row.amount.minorUnits
        break
      case "unconfirmed":
        totals.unconfirmed += row.amount.minorUnits
        break
      case "skipped":
        totals.skipped += row.amount.minorUnits
        break
      default: {
        const never: never = row.status
        throw new Error(never)
      }
    }
    byCurrency.set(code, totals)
  }
  return [...byCurrency.values()].sort((a, b) => (a.currencyCode < b.currencyCode ? -1 : 1))
}

export function findRow(view: MonthView, id: string): MonthRow | null {
  return view.rows.find((row) => row.id === id) ?? null
}

export { compareMonths }
