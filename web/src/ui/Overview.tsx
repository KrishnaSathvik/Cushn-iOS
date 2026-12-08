import { overviewFor, trendIsMeaningful, trendPoints } from "../domain/analytics.ts"
import { compactMoney, formatMoney } from "../domain/money.ts"
import { comparisonText, monthName, shortMonthName, typeSlices, typeTitle, yearlyLine, type TypeKind } from "../domain/presentation.ts"
import { projectMonth } from "../domain/projector.ts"
import { Header } from "./Home.tsx"
import { IconInfo, StatusGlyph } from "./icons.tsx"
import { useCushn } from "../store.tsx"

const typeColor: Record<TypeKind, string> = {
  expenses: "var(--gold)",
  cardRepayments: "var(--text)",
  investmentsAndTransfers: "var(--muted)",
  other: "var(--track)",
}

export function OverviewScreen() {
  const { month, ledger, view, previousView, push } = useCushn()
  const overviews = overviewFor(view, previousView)
  return (
    <>
      <Header />
      <div className="scroll overview">
        {overviews.length === 0 ? (
          <div className="empty"><p>Nothing scheduled in {monthName(month)}.</p></div>
        ) : overviews.map((overview, index) => {
          const slices = typeSlices(overview)
          const trend = trendPoints(month, (earlier) => projectMonth(earlier, ledger).totals.find((total) => total.currencyCode === overview.currencyCode)?.scheduled ?? 0)
          const yearly = yearlyLine(overview.totals.scheduled, overview.currencyCode)
          const compared = comparisonText(overview, month)
          return (
            <div className="overview-block" key={overview.currencyCode}>
              {overviews.length > 1 ? <h2 className="section-label">{overview.currencyCode}</h2> : null}
              <div className="summary">
                <div className="summary-label">
                  <span>Total scheduled</span>
                  {index === 0 ? <button type="button" className="icon-button quiet" aria-label="About these figures" onClick={() => push({ kind: "about" })}><IconInfo /></button> : null}
                </div>
                <p className="hero">{formatMoney({ minorUnits: overview.totals.scheduled, currencyCode: overview.currencyCode })}</p>
                {yearly ? <p className="supporting">{yearly}</p> : null}
              </div>
              <div className="block">
                <h2>Payment progress</h2>
                <p className="supporting">{overview.paidCount} of {overview.rowCount} marked paid</p>
                {overview.totals.scheduled > 0 ? (
                  <div className="bar" aria-hidden="true">
                    <span style={{ flex: overview.totals.markedPaid, background: "var(--gold)" }} />
                    <span style={{ flex: overview.totals.unconfirmed, background: "var(--track)" }} />
                    <span style={{ flex: overview.totals.skipped, background: "var(--muted)" }} />
                  </div>
                ) : null}
                {overview.rowCount > 1 ? (
                  <div className="figures">
                    <Figure status="paid" title="Marked paid" value={formatMoney({ minorUnits: overview.totals.markedPaid, currencyCode: overview.currencyCode })} />
                    <Figure status="unconfirmed" title="Unconfirmed" value={formatMoney({ minorUnits: overview.totals.unconfirmed, currencyCode: overview.currencyCode })} />
                    <Figure status="skipped" title="Skipped" value={formatMoney({ minorUnits: overview.totals.skipped, currencyCode: overview.currencyCode })} />
                  </div>
                ) : null}
              </div>
              <hr />
              <div className="block">
                <h2>Where your payments go</h2>
                <div className={slices.length > 1 ? "types" : undefined}>
                {slices.length > 1 ? <Donut slices={slices.map((slice) => ({ amount: slice.amount, color: typeColor[slice.kind] }))} /> : null}
                <div className="type-list">
                  {slices.map((slice) => (
                    <div className="type-line" key={slice.kind}>
                      <i style={{ background: typeColor[slice.kind] }} />
                      <span>{typeTitle(slice.kind)}</span>
                      <strong>{formatMoney({ minorUnits: slice.amount, currencyCode: overview.currencyCode })}</strong>
                    </div>
                  ))}
                </div>
                </div>
              </div>
              <hr />
              <div className="block">
                <h2>Compared with previous months</h2>
                {trendIsMeaningful(trend) ? (
                  <>
                    {compared ? <p className="supporting">{compared}</p> : null}
                    <div className="trend">
                      {trend.map((point) => {
                        const max = Math.max(...trend.map((item) => item.scheduled), 1)
                        const current = point.month.year === month.year && point.month.month === month.month
                        return (
                          <div className="trend-col" key={`${point.month.year}-${point.month.month}`}>
                            <span className={current ? "trend-value current" : "trend-value"}>{compactMoney({ minorUnits: point.scheduled, currencyCode: overview.currencyCode })}</span>
                            <span className={current ? "trend-bar current" : "trend-bar"} style={{ height: `${Math.max(4, (point.scheduled / max) * 96)}px` }} />
                            <span className="trend-label">{shortMonthName(point.month)}</span>
                          </div>
                        )
                      })}
                    </div>
                  </>
                ) : (
                  <div>
                    <p className="emphasis">No comparison yet</p>
                    <p className="secondary">Your monthly trend will appear when there's another month of payments.</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

function Figure({ status, title, value }: { status: "paid" | "unconfirmed" | "skipped"; title: string; value: string }) {
  return (
    <div className="figure">
      <span className="figure-label"><StatusGlyph status={status} tone="overview" />{title}</span>
      <strong>{value}</strong>
    </div>
  )
}

function Donut({ slices }: { slices: { amount: number; color: string }[] }) {
  const total = slices.reduce((sum, slice) => sum + slice.amount, 0)
  const outer = 54
  const inner = 35
  const visible = slices.filter((slice) => slice.amount > 0)
  if (visible.length <= 1 || total <= 0) {
    return (
      <svg className="donut" viewBox="0 0 112 112" aria-hidden="true">
        <circle cx="56" cy="56" r={(outer + inner) / 2} fill="none" stroke={visible[0]?.color ?? "var(--track)"} strokeWidth={outer - inner} />
      </svg>
    )
  }
  // A gap of the same width all the way across the ring, like the app's chart.
  const gap = 3
  let angle = -Math.PI / 2
  return (
    <svg className="donut" viewBox="0 0 112 112" aria-hidden="true">
      {visible.map((slice, index) => {
        const sweep = (slice.amount / total) * Math.PI * 2
        const start = angle
        angle += sweep
        const path = sector(56, 56, inner, outer, start, start + sweep, gap)
        return path ? <path key={index} d={path} fill={slice.color} /> : null
      })}
    </svg>
  )
}

function sector(cx: number, cy: number, inner: number, outer: number, start: number, end: number, gap: number): string | null {
  const outerInset = gap / 2 / outer
  const innerInset = gap / 2 / inner
  if (end - start <= innerInset * 2) return null
  const point = (radius: number, angle: number) => `${cx + radius * Math.cos(angle)} ${cy + radius * Math.sin(angle)}`
  const os = start + outerInset
  const oe = end - outerInset
  const is = start + innerInset
  const ie = end - innerInset
  const outerLarge = oe - os > Math.PI ? 1 : 0
  const innerLarge = ie - is > Math.PI ? 1 : 0
  return `M ${point(outer, os)} A ${outer} ${outer} 0 ${outerLarge} 1 ${point(outer, oe)} L ${point(inner, ie)} A ${inner} ${inner} 0 ${innerLarge} 0 ${point(inner, is)} Z`
}
