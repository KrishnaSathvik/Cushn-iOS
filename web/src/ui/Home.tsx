import { useEffect, useRef, useState, type ReactNode } from "react"
import { monthName, monthYear } from "../domain/presentation.ts"
import { CushnMark, IconBell, IconChevron, IconClose, IconPlus, IconReorder } from "./icons.tsx"
import { PaymentRow } from "./row.tsx"
import { useCushn } from "../store.tsx"

export function HomeScreen() {
  const cushn = useCushn()
  const { view, prompt, month, push, dismissPrompt, moveSections, tab, hint } = cushn
  const homeHint = tab === "home" ? hint : null
  const [menu, setMenu] = useState<string | null>(null)
  useEffect(() => {
    if (!menu) return
    const close = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest(".section-head")) return
      setMenu(null)
    }
    document.addEventListener("pointerdown", close)
    return () => document.removeEventListener("pointerdown", close)
  }, [menu])
  return (
    <>
      <Header
        trailing={
          <>
            <button type="button" className="icon-button" aria-label="Reminders" onClick={() => push({ kind: "reminders" })}>
              <IconBell />
              {cushn.inbox.some((entry) => entry.readAt == null) ? <span className="unread" /> : null}
            </button>
            <button type="button" className={homeHint === "add" ? "add-button coach-ring" : "add-button"} aria-label="Add payment" onClick={() => push({ kind: "add", categoryID: null })}>
              <IconPlus />
            </button>
          </>
        }
      />
      <div className={homeHint ? "scroll with-coach" : "scroll"}>
        {view.sections.length === 0 ? (
          <div className="empty">
            <CushnMark height={40} />
            <p>Nothing here yet. Add your first payment.</p>
          </div>
        ) : (
          <>
            {prompt ? (
              <div className="review">
                <button
                  type="button"
                  className="review-copy"
                  onClick={() => {
                    cushn.setMonth(prompt.month)
                    push({ kind: "review", month: prompt.month })
                  }}
                >
                  <strong>{prompt.count === 1 ? "1 payment still needs a check" : `${prompt.count} payments still need a check`}</strong>
                  <span>
                    {prompt.count === 1 ? "This was" : "These were"} due in {monthName(prompt.month)} and {prompt.count === 1 ? "hasn't" : "haven't"} been marked paid.
                  </span>
                </button>
                <button type="button" className="icon-button" aria-label="Dismiss review note" onClick={dismissPrompt}>
                  <IconClose />
                </button>
              </div>
            ) : null}
            {view.sections.map((section) => {
              const visible = view.sections.map((item) => item.id)
              const index = visible.indexOf(section.id)
              const firstID = settled(view.sections[0]?.rows ?? [])[0]?.id
              return (
                <section key={section.id} className="group" aria-labelledby={`section-${section.id}`}>
                  <div className="section-head">
                    <button type="button" className="section-title" id={`section-${section.id}`} aria-haspopup="menu" aria-expanded={menu === section.id} onClick={() => setMenu(menu === section.id ? null : section.id)}>
                      <span>{section.title}</span>
                      <span className="count">{section.rows.length}</span>
                    </button>
                    {menu === section.id ? (
                      <div className="menu" role="menu">
                        <button type="button" role="menuitem" onClick={() => { setMenu(null); push({ kind: "section", id: section.id }) }}>Edit section</button>
                        {index > 0 ? <button type="button" role="menuitem" onClick={() => { setMenu(null); move(section.id, visible[index - 1], view.allCategories.map((item) => item.id), moveSections) }}>Move up</button> : null}
                        {index < visible.length - 1 ? <button type="button" role="menuitem" onClick={() => { setMenu(null); move(section.id, visible[index + 1], view.allCategories.map((item) => item.id), moveSections) }}>Move down</button> : null}
                        <button type="button" role="menuitem" onClick={() => { setMenu(null); push({ kind: "sections" }) }}>All sections</button>
                      </div>
                    ) : null}
                    {view.sections.length > 1 ? (
                      <button type="button" className="icon-button quiet" aria-label="Reorder sections" onClick={() => push({ kind: "sections" })}>
                        <IconReorder />
                      </button>
                    ) : null}
                    <button type="button" className="icon-button quiet" aria-label={`Add payment to ${section.title}`} onClick={() => push({ kind: "add", categoryID: section.id })}>
                      <IconPlus />
                    </button>
                  </div>
                  {settled(section.rows).map((row) => (
                    <PaymentRow
                      key={row.id}
                      row={row}
                      month={month}
                      coach={row.id !== firstID ? null : homeHint === "status" ? "status" : homeHint === "more" ? "row" : null}
                    />
                  ))}
                </section>
              )
            })}
          </>
        )}
      </div>
    </>
  )
}

export function Header({ trailing }: { trailing?: ReactNode }) {
  const { month, push, tab, hint } = useCushn()
  const homeHint = tab === "home" ? hint : null
  return (
    <header className="header">
      <button type="button" className={homeHint === "settings" ? "brand-button coach-ring" : "brand-button"} aria-label="Settings" onClick={() => push({ kind: "settings" })}>
        <CushnMark />
      </button>
      <button type="button" className={homeHint === "months" ? "month-button coach-ring" : "month-button"} aria-label={monthYear(month)} onClick={() => push({ kind: "months" })}>
        <span className="month-line">
          <span className="month-name">{monthName(month)}</span>
          <IconChevron />
        </span>
        <span className="month-year">{month.year}</span>
      </button>
      <div className="header-actions">{trailing}</div>
    </header>
  )
}

// Open payments stay on top in the user's order; paid, then skipped, sink to the bottom.
function settled<T extends { status: string }>(rows: readonly T[]): T[] {
  const rank = (status: string) => (status === "paid" ? 1 : status === "skipped" ? 2 : 0)
  return rows.map((row, index) => ({ row, index })).sort((a, b) => rank(a.row.status) - rank(b.row.status) || a.index - b.index).map((entry) => entry.row)
}

function move(id: string, target: string, order: string[], apply: (ids: string[]) => void) {
  const from = order.indexOf(id)
  const to = order.indexOf(target)
  if (from < 0 || to < 0 || from === to) return
  const next = [...order]
  next.splice(from, 1)
  next.splice(to, 0, id)
  apply(next)
}

export function useCloseOnEscape(onClose: () => void) {
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close.current()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
}
