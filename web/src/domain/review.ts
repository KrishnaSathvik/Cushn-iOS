import { addMonths, compareDays, sameDay, type CalendarDay, type YearMonth } from "./calendar.ts"
import type { Ledger } from "./ledger.ts"
import { projectMonth, type MonthRow } from "./projector.ts"

export type DueState = "upcoming" | "dueToday" | "pastDue" | "resolved"

export type ReviewPrompt = {
  scope: "previousMonth" | "currentMonth"
  month: YearMonth
  count: number
  contextKey: string
}

export function dueState(row: MonthRow, today: CalendarDay): DueState {
  if (row.status !== "unconfirmed") return "resolved"
  if (compareDays(row.dueDate, today) < 0) return "pastDue"
  return sameDay(row.dueDate, today) ? "dueToday" : "upcoming"
}

export function pastDueRows(month: YearMonth, ledger: Ledger, today: CalendarDay): MonthRow[] {
  return projectMonth(month, ledger).rows.filter((row) => dueState(row, today) === "pastDue")
}

export function activePrompt(ledger: Ledger, today: CalendarDay): ReviewPrompt | null {
  const current = { year: today.year, month: today.month }
  const specs: { scope: ReviewPrompt["scope"]; month: YearMonth }[] = [
    { scope: "previousMonth", month: addMonths(current, -1) },
    { scope: "currentMonth", month: current },
  ]
  const candidates = specs.flatMap((item) => {
    const count = pastDueRows(item.month, ledger, today).length
    if (count === 0) return []
    return [{ ...item, count, contextKey: `${item.scope}|${item.month.year * 12 + (item.month.month - 1)}` }]
  })
  return (
    candidates.find((prompt) => {
      const dismissal = ledger.dismissals[prompt.contextKey]
      return !dismissal || prompt.count > dismissal.lastSeenCount
    }) ?? null
  )
}
