import { addMonths, compareMonths, ORIGIN, type YearMonth } from "./calendar.ts"
import type { CurrencyTotals, MonthView } from "./projector.ts"
import type { ReportingKind } from "./ledger.ts"

export type CategoryBreakdown = {
  id: string
  title: string
  scheduled: number
  markedPaid: number
}

export type FlowBreakdown = {
  estimatedExpenses: number
  creditRepayments: number
  investments: number
  transfers: number
  unclassified: number
}

export type MetricComparison = {
  current: number
  previous: number
  delta: number
  percent: number | null
}

export type CurrencyOverview = {
  totals: CurrencyTotals
  rowCount: number
  paidCount: number
  categories: CategoryBreakdown[]
  flows: FlowBreakdown
  scheduledComparison: MetricComparison
  currencyCode: string
}

export function overviewFor(view: MonthView, previous: MonthView): CurrencyOverview[] {
  return view.totals.map((totals) => {
    const code = totals.currencyCode
    const rows = view.rows.filter((row) => row.amount.currencyCode === code)
    const categories = view.sections.flatMap((section) => {
      const sectionRows = section.rows.filter((row) => row.amount.currencyCode === code)
      if (sectionRows.length === 0) return []
      return [{
        id: section.id,
        title: section.title,
        scheduled: sectionRows.reduce((sum, row) => sum + row.amount.minorUnits, 0),
        markedPaid: sectionRows.filter((row) => row.status === "paid").reduce((sum, row) => sum + row.amount.minorUnits, 0),
      }]
    })
    const flows: FlowBreakdown = { estimatedExpenses: 0, creditRepayments: 0, investments: 0, transfers: 0, unclassified: 0 }
    for (const row of rows) flows[flowKey(row.reportingKind)] += row.amount.minorUnits
    const previousScheduled = previous.totals.find((total) => total.currencyCode === code)?.scheduled ?? 0
    const delta = totals.scheduled - previousScheduled
    return {
      totals,
      rowCount: rows.length,
      paidCount: rows.filter((row) => row.status === "paid").length,
      categories,
      flows,
      scheduledComparison: {
        current: totals.scheduled,
        previous: previousScheduled,
        delta,
        percent: previousScheduled === 0 ? null : (delta / previousScheduled) * 100,
      },
      currencyCode: code,
    }
  })
}

function flowKey(kind: ReportingKind): keyof FlowBreakdown {
  switch (kind) {
    case "expense":
      return "estimatedExpenses"
    case "creditRepayment":
      return "creditRepayments"
    case "investment":
      return "investments"
    case "transfer":
      return "transfers"
    case "unclassified":
      return "unclassified"
    default: {
      const never: never = kind
      return never
    }
  }
}

export type TrendPoint = { month: YearMonth; scheduled: number }

export function trendPoints(month: YearMonth, scheduled: (month: YearMonth) => number, count = 6): TrendPoint[] {
  const months = Array.from({ length: count }, (_, index) => addMonths(month, index - (count - 1))).filter(
    (item) => compareMonths(item, ORIGIN) >= 0,
  )
  const all = months.map((item) => ({ month: item, scheduled: scheduled(item) }))
  const firstAmount = all.findIndex((point) => point.scheduled !== 0)
  return firstAmount < 0 ? [] : all.slice(firstAmount)
}

export function trendIsMeaningful(points: readonly TrendPoint[]): boolean {
  return points.filter((point) => point.scheduled > 0).length >= 2
}
