import { useEffect, useState } from "react"
import { sameDay, sameMonth, type CalendarDay } from "../domain/calendar.ts"
import { dayKey, dayLoad, marksFor, monthCells, monthName, rowsByDay, weekdayMonthDay, weekdaySymbols, firstWeekday } from "../domain/presentation.ts"
import { Header } from "./Home.tsx"
import { PaymentRow } from "./row.tsx"
import { useCushn } from "../store.tsx"

export function CalendarScreen() {
  const { month, today, view, current, setMonth } = useCushn()
  const [selected, setSelected] = useState<CalendarDay | null>(null)
  useEffect(() => {
    if (sameMonth(month, current)) setSelected(today)
    else setSelected([...view.rows].sort((a, b) => a.dueDate.day - b.dueDate.day)[0]?.dueDate ?? null)
    // Selection follows the month, not each status change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month.year, month.month])
  const byDay = rowsByDay(view.rows)
  const weekStart = firstWeekday()
  const cells = monthCells(month, weekStart)
  const symbols = weekdaySymbols(weekStart)
  const selectedRows = selected ? byDay.get(dayKey(selected)) ?? [] : []
  const away = !selected || !sameDay(selected, today) || !sameMonth(month, current)
  return (
    <>
      <Header
        trailing={away ? (
          <button type="button" className="text-button" onClick={() => { setMonth(current); setSelected(today) }}>Today</button>
        ) : null}
      />
      <div className="scroll">
        <div className="calendar">
          <div className="weekdays">
            {symbols.map((symbol, index) => <span key={`${symbol}-${index}`}>{symbol}</span>)}
          </div>
          <div className="days">
            {cells.map((day, index) => {
              if (!day) return <span key={`pad-${index}`} />
              const rows = byDay.get(dayKey(day)) ?? []
              const load = dayLoad(rows.length)
              const isSelected = selected ? sameDay(selected, day) : false
              const isToday = sameDay(day, today) && sameMonth(month, current)
              return (
                <button
                  type="button"
                  key={dayKey(day)}
                  className={isSelected ? "day selected" : isToday ? "day today" : "day"}
                  aria-label={`${isToday ? "Today, " : ""}${monthName(month)} ${day.day}, ${rows.length === 0 ? "nothing due" : rows.length === 1 ? "1 payment due" : `${rows.length} payments due`}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelected(day)}
                >
                  <span>{day.day}</span>
                  <span className="marks">
                    {marksFor(rows).map((status, markIndex) => (
                      <i key={markIndex} className={`dot ${status} ${load ?? "none"}`} />
                    ))}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
        {selected ? (
          <div className="day-list">
            <h2>{weekdayMonthDay(selected)}</h2>
            {selectedRows.length === 0 ? <p className="secondary">Nothing due</p> : selectedRows.map((row) => <PaymentRow key={row.id} row={row} month={month} />)}
          </div>
        ) : null}
      </div>
    </>
  )
}
