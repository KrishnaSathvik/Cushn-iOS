export type YearMonth = { readonly year: number; readonly month: number }

export type CalendarDay = { readonly year: number; readonly month: number; readonly day: number }

export type DueDay = { readonly value: number }

export function fromOrdinal(value: number): YearMonth {
  return { year: Math.floor(value / 12), month: (value % 12) + 1 }
}

export function ordinal(month: YearMonth): number {
  return month.year * 12 + (month.month - 1)
}

export const ORIGIN: YearMonth = fromOrdinal(2000 * 12)
export const LATEST: YearMonth = fromOrdinal(2100 * 12 + 11)

export function yearMonth(year: number, month: number): YearMonth | null {
  if (month < 1 || month > 12) return null
  return { year, month }
}

export function sameMonth(a: YearMonth, b: YearMonth): boolean {
  return a.year === b.year && a.month === b.month
}

export function compareMonths(a: YearMonth, b: YearMonth): number {
  return ordinal(a) - ordinal(b)
}

export function addMonths(month: YearMonth, count: number): YearMonth {
  return fromOrdinal(ordinal(month) + count)
}

export function dayCount(month: YearMonth): number {
  switch (month.month) {
    case 2:
      return (month.year % 4 === 0 && month.year % 100 !== 0) || month.year % 400 === 0 ? 29 : 28
    case 4:
    case 6:
    case 9:
    case 11:
      return 30
    default:
      return 31
  }
}

export function compareDays(a: CalendarDay, b: CalendarDay): number {
  if (a.year !== b.year) return a.year - b.year
  if (a.month !== b.month) return a.month - b.month
  return a.day - b.day
}

export function sameDay(a: CalendarDay, b: CalendarDay): boolean {
  return a.year === b.year && a.month === b.month && a.day === b.day
}

export function dayMonth(day: CalendarDay): YearMonth {
  return { year: day.year, month: day.month }
}

export function dueDay(value: number): DueDay | null {
  if (value < 1 || value > 31) return null
  return { value }
}

export function resolveDue(day: DueDay, month: YearMonth): CalendarDay {
  return { year: month.year, month: month.month, day: Math.min(day.value, dayCount(month)) }
}

/** Calendar numbering: 1 is Sunday. */
export function weekdayIndex(day: CalendarDay): number {
  return new Date(Date.UTC(day.year, day.month - 1, day.day, 12)).getUTCDay() + 1
}

export function calendarCells(month: YearMonth, firstWeekday: number): (CalendarDay | null)[] {
  const weekday = weekdayIndex({ year: month.year, month: month.month, day: 1 })
  const padding = (weekday - firstWeekday + 7) % 7
  const cells: (CalendarDay | null)[] = Array.from({ length: padding }, () => null)
  for (let day = 1; day <= dayCount(month); day += 1) {
    cells.push({ year: month.year, month: month.month, day })
  }
  return cells
}

export function today(timeZone = localTimeZone(), now = new Date()): CalendarDay {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now)
  const value = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value)
  return { year: value("year"), month: value("month"), day: value("day") }
}

export function localTimeZone(): string {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}

export function currentMonth(now = new Date()): YearMonth {
  const day = today(localTimeZone(), now)
  return { year: day.year, month: day.month }
}
