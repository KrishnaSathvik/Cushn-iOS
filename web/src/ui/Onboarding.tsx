import { useEffect, useRef, useState } from "react"
import { CushnMark, PaymentIcon, StatusGlyph } from "./icons.tsx"
import type { PaymentStatus } from "../domain/ledger.ts"

const pages = [
  {
    lines: ["Your monthly payments,", "organized."],
    message: "Cards, subscriptions, rent, bills. Each one takes a name, an amount and a due day.",
    demo: "list" as const,
  },
  {
    lines: ["See what's due.", "Mark what's done."],
    message: "Mark what you've paid, skip what you're not paying, and see what's left.",
    demo: "status" as const,
  },
  {
    lines: ["A fresh checklist", "every month."],
    message: "Your list carries forward by itself, and every month keeps its own marks.",
    demo: "months" as const,
  },
]

export function Onboarding({ onFinish }: { onFinish: () => void }) {
  const [page, setPage] = useState(0)
  const last = page === pages.length - 1
  const current = pages[page]
  return (
    <div className="onboarding">
      <div className="onboarding-top">
        <div className="onboarding-brand">
          <CushnMark height={30} />
          <strong>Cushn</strong>
        </div>
        <button type="button" className={last ? "text-button slot" : "text-button"} onClick={onFinish} disabled={last} aria-hidden={last}>Skip</button>
      </div>
      <div className="onboarding-page">
        {current.demo === "list" ? <ListDemo /> : null}
        {current.demo === "status" ? <StatusDemo /> : null}
        {current.demo === "months" ? <MonthDemo /> : null}
        <div className="onboarding-copy">
          <h1>{current.lines[0]}<br />{current.lines[1]}</h1>
          <p>{current.message}</p>
        </div>
      </div>
      <div className="onboarding-bottom">
        <button type="button" className={page === 0 ? "text-button slot" : "text-button"} onClick={() => setPage((value) => value - 1)} disabled={page === 0} aria-hidden={page === 0}>Back</button>
        <div className="onboarding-dots" aria-label={`Page ${page + 1} of ${pages.length}`}>
          {pages.map((item, index) => <i key={item.demo} className={index === page ? "on" : ""} />)}
        </div>
        <button type="button" className="primary" onClick={() => (last ? onFinish() : setPage((value) => value + 1))}>
          {last ? "Get Started" : "Next"}
        </button>
      </div>
    </div>
  )
}

export function Splash({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [mark, setMark] = useState(96)
  const done = useRef(onDone)
  done.current = onDone
  useEffect(() => {
    const fit = () => setMark(Math.round(Math.min(112, Math.max(64, window.innerHeight * 0.14))))
    fit()
    window.addEventListener("resize", fit)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const show = window.setTimeout(() => setVisible(true), 40)
    const leave = window.setTimeout(() => setLeaving(true), reduced ? 400 : 2200)
    const finish = window.setTimeout(() => done.current(), reduced ? 500 : 2450)
    return () => {
      window.removeEventListener("resize", fit)
      window.clearTimeout(show)
      window.clearTimeout(leave)
      window.clearTimeout(finish)
    }
  }, [])
  return (
    <div className={leaving ? "splash leaving" : visible ? "splash visible" : "splash"} aria-hidden="true">
      <CushnMark height={mark} />
      <strong>Cushn</strong>
      <p>See what's due. Mark what's done.</p>
    </div>
  )
}

const samples = ["Apple Card", "American Express", "Netflix", "Spotify", "ChatGPT", "Rent", "Electric", "GEICO"]

function ListDemo() {
  return (
    <div className="list-demo">
      <div className="icon-grid">
        {samples.map((name) => (
          <span key={name}>
            <PaymentIcon name={name} />
          </span>
        ))}
      </div>
    </div>
  )
}

function StatusDemo() {
  const [status, setStatus] = useState<PaymentStatus>("unconfirmed")
  const caption = status === "paid" ? "Your own record. Cushn never moves money." : status === "skipped" ? "Not this month. It's back next month." : "Tap the circle when you've paid it."
  return (
    <div className="status-demo">
      <PaymentIcon name="Netflix" />
      <strong>Netflix</strong>
      <span className="secondary">$17.99 · Due Nov 18</span>
      <button type="button" className="status-demo-circle" aria-label={status === "paid" ? "Undo paid for Netflix" : "Mark Netflix paid"} onClick={() => setStatus(status === "paid" ? "unconfirmed" : "paid")}>
        <StatusGlyph status={status} />
      </button>
      <div className="segmented">
        {(["unconfirmed", "paid", "skipped"] as const).map((option) => (
          <button type="button" key={option} aria-pressed={status === option} onClick={() => setStatus(option)}>
            {option === "unconfirmed" ? "Still due" : option === "paid" ? "Paid" : "Skipped"}
          </button>
        ))}
      </div>
      <p className="secondary caption">{caption}</p>
    </div>
  )
}

function MonthDemo() {
  const [marks, setMarks] = useState<Record<string, PaymentStatus>>({
    "November|Rent": "paid",
    "November|Netflix": "paid",
    "December|Rent": "unconfirmed",
    "December|Netflix": "unconfirmed",
    "December|Spotify": "unconfirmed",
  })
  const toggle = (key: string) => setMarks((current) => ({ ...current, [key]: current[key] === "paid" ? "unconfirmed" : "paid" }))
  return (
    <div className="month-story">
      <MonthBlock month="November" names={["Rent", "Netflix"]} marks={marks} onToggle={toggle} />
      <MonthBlock month="December" names={["Rent", "Netflix", "Spotify"]} marks={marks} onToggle={toggle} />
      <p className="demo-caption">Mark November. December stays as it is, and Spotify never appears in the earlier month.</p>
    </div>
  )
}

function MonthBlock({ month, names, marks, onToggle }: { month: string; names: string[]; marks: Record<string, PaymentStatus>; onToggle: (key: string) => void }) {
  const paid = names.filter((name) => marks[`${month}|${name}`] === "paid").length
  return (
    <section className={month === "November" ? "month-block current" : "month-block"}>
      <header>
        <strong>{month}</strong>
        <span>{paid} of {names.length} marked</span>
      </header>
      {names.map((name) => (
        <DemoRow key={name} name={name} amount="" due="" status={marks[`${month}|${name}`] ?? "unconfirmed"} onToggle={() => onToggle(`${month}|${name}`)} />
      ))}
    </section>
  )
}

function DemoRow({ name, amount, due, status, spare = false, onToggle }: { name: string; amount: string; due: string; status: PaymentStatus; spare?: boolean; onToggle?: () => void }) {
  return (
    <div className={spare ? "demo-row spare" : "demo-row"}>
      <PaymentIcon name={name} />
      <span>
        <b>{name}</b>
        {due ? <small>{due}</small> : null}
      </span>
      {amount ? <em>{amount}</em> : <em />}
      {onToggle ? (
        <button type="button" className="demo-status" aria-label={status === "paid" ? `Undo paid for ${name}` : `Mark ${name} paid`} onClick={onToggle}>
          <StatusGlyph status={status} />
        </button>
      ) : <StatusGlyph status={status} />}
    </div>
  )
}
