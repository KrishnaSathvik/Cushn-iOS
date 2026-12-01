import { statusCircleAction } from "../domain/commands.ts"
import { rowText } from "../domain/presentation.ts"
import type { MonthRow } from "../domain/projector.ts"
import type { YearMonth } from "../domain/calendar.ts"
import { PaymentIcon, StatusGlyph } from "./icons.tsx"
import { useCushn } from "../store.tsx"

export function PaymentRow({ row, month, coach = null }: { row: MonthRow; month: YearMonth; coach?: "status" | "row" | null }) {
  const { today, mark, push } = useCushn()
  const text = rowText(row, today)
  return (
    <div className="row">
      <button
        type="button"
        className={coach === "row" ? "row-main coach-ring" : "row-main"}
        onClick={() => push({ kind: "detail", id: row.id, month })}
        aria-label={text.accessibilityLabel}
      >
        <PaymentIcon name={row.name} />
        <span className="row-copy">
          <span className="name">{row.name}</span>
          <span className={text.isPastDue ? "due late" : "due"}>{text.dueLine}</span>
        </span>
        <span className="amount">{text.amountText}</span>
      </button>
      <button
        type="button"
        className={coach === "status" ? `status ${row.status} coach-ring` : `status ${row.status}`}
        aria-label={text.statusActionLabel}
        onClick={() => {
          const action = statusCircleAction(row.status)
          if (action.type === "openDetails") push({ kind: "detail", id: row.id, month })
          else mark(row.id, month, action.status)
        }}
      >
        <StatusGlyph status={row.status} />
      </button>
    </div>
  )
}
