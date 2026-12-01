import { useState } from "react"
import { fallbackIndex, fallbackPalette, iconContent } from "../domain/brandMatcher.ts"
import { iconFiles } from "../domain/brandCatalog.ts"
import { useAppearance } from "../store.tsx"
import type { PaymentStatus } from "../domain/ledger.ts"

function publicFile(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`
}

const markCanvas = 1254
const markBounds = { x: 216, y: 187, width: 759, height: 872 }

/** The pixel C, cropped to the mark the way the iOS header draws it. */
export function CushnMark({ height = 26 }: { height?: number }) {
  const appearance = useAppearance()
  const scale = height / markBounds.height
  return (
    <span className="mark" style={{ width: markBounds.width * scale, height }}>
      <img
        src={appearance === "dark" ? publicFile("mark-dark.png") : publicFile("mark-light.png")}
        alt=""
        style={{ width: markCanvas * scale, height: markCanvas * scale, left: -markBounds.x * scale, top: -markBounds.y * scale }}
      />
    </span>
  )
}

export function PaymentIcon({ name }: { name: string }) {
  const appearance = useAppearance()
  const content = iconContent(name)
  const fallback = fallbackPalette[fallbackIndex(name)]
  const [failed, setFailed] = useState(false)
  if (content.kind === "artwork" && !failed) {
    const file = iconFiles[content.icon]
    const src = file ? publicFile(`brands/${appearance === "dark" && file.dark ? file.dark : file.light}`) : null
    if (src) {
      return (
        <span className={content.fullBleed ? "tile bleed edged" : "tile"}>
          <img src={src} alt="" onError={() => setFailed(true)} />
        </span>
      )
    }
  }
  const symbol = content.kind === "symbol" ? content.symbol : null
  const letter = content.kind === "monogram" ? content.letter : content.kind === "artwork" ? name.trim().charAt(0).toLocaleUpperCase() : "•"
  return (
    <span className="tile edged" style={{ background: fallback.tile, color: fallback.glyph }}>
      {symbol ? <Symbol name={symbol} /> : <span className="monogram">{letter || "•"}</span>}
    </span>
  )
}

export function StatusGlyph({ status, tone = "row" }: { status: PaymentStatus; tone?: "row" | "overview" }) {
  if (status === "paid") return tone === "overview" ? <PaidGold /> : <CheckCircle />
  if (status === "skipped") return <MinusCircle />
  return <OpenCircle />
}

function Symbol({ name }: { name: string }) {
  switch (name) {
    case "house":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" /></svg>
    case "bolt":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
    case "drop":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12z" /></svg>
    case "waves":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    case "flame":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2s2 4 2 7a3 3 0 0 1-2 3c2 0 5 2 5 6a5 5 0 0 1-10 0c0-5 5-8 5-16z" /></svg>
    case "trash":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1 14H6zM9 7V4h6v3M4 7h16" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    case "wifi":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a12 12 0 0 1 16 0M7 13a8 8 0 0 1 10 0M10 16a4 4 0 0 1 4 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="19" r="1.4" /></svg>
    case "film":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5zM8 4v16M16 4v16M8 8h8M8 12h8M8 16h8" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
    case "phone":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm4 16h.01" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    case "shield":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v6c0 4.5 3 7 7 9 4-2 7-4.5 7-9V6z" /></svg>
    case "car":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14 6 8h12l2 6v4h-2a2 2 0 0 1-4 0H10a2 2 0 0 1-4 0H4z" /></svg>
    case "card":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v10H3zM3 11h18" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
    case "banknote":
      return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v10H3z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="2" /></svg>
    default:
      return null
  }
}

function OpenCircle() {
  return <svg className="status-icon open" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
}

function CheckCircle() {
  return (
    <svg className="status-icon paid" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="currentColor" />
      <path d="M8 12.2 10.8 15 16.2 9.2" fill="none" stroke="var(--canvas)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PaidGold() {
  return (
    <svg className="status-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="var(--gold)" />
      <path d="M8 12.2 10.8 15 16.2 9.2" fill="none" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MinusCircle() {
  return (
    <svg className="status-icon skipped" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 12h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function IconReorder() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14M5 12h14M5 16h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
}

export function IconPlus() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
}

export function IconBell() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 19a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
}

export function IconChecklist() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7.2h8.2M4 12h8.2M4 16.8h8.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="m15.2 6.3 1.35 1.4 2.7-2.9M15.2 11.1l1.35 1.4 2.7-2.9M15.2 15.9l1.35 1.4 2.7-2.9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconChart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19.2V10.2a1 1 0 0 1 1-1h1.2a1 1 0 0 1 1 1v9M10.4 19.2V6.2a1 1 0 0 1 1-1H12.6a1 1 0 0 1 1 1v13M15.8 19.2v-6.4a1 1 0 0 1 1-1H18a1 1 0 0 1 1 1v6.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

export function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4.2" y="5.2" width="15.6" height="14.2" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.2 9.4h15.6M8 3.6v3.2M16 3.6v3.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function IconClose() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
}

export function IconChevron() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
}

export function IconInfo() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M12 11v5M12 8h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
}
