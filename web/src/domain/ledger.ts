import { compareMonths, ordinal, ORIGIN, sameMonth, type YearMonth } from "./calendar.ts"
import type { DueDay } from "./calendar.ts"
import type { Money } from "./money.ts"

export type PaymentStatus = "unconfirmed" | "paid" | "skipped"

export type ReportingKind = "expense" | "creditRepayment" | "investment" | "transfer" | "unclassified"

export type SeedKey =
  | "creditCards"
  | "subscriptions"
  | "housing"
  | "utilities"
  | "insurance"
  | "investments"
  | "transfers"
  | "other"
  | "loans"

type Seed = { readonly id: string; readonly title: string; readonly kind: ReportingKind; readonly raw: number }

export const SEEDS: Record<SeedKey, Seed> = {
  creditCards: { id: "C0000000-0000-4000-8000-000000000001", title: "Credit Cards", kind: "creditRepayment", raw: 0 },
  subscriptions: { id: "C0000000-0000-4000-8000-000000000002", title: "Subscriptions", kind: "expense", raw: 1 },
  housing: { id: "C0000000-0000-4000-8000-000000000003", title: "Housing", kind: "expense", raw: 2 },
  utilities: { id: "C0000000-0000-4000-8000-000000000004", title: "Utilities", kind: "expense", raw: 3 },
  insurance: { id: "C0000000-0000-4000-8000-000000000005", title: "Insurance", kind: "expense", raw: 4 },
  investments: { id: "C0000000-0000-4000-8000-000000000006", title: "Investments", kind: "investment", raw: 5 },
  transfers: { id: "C0000000-0000-4000-8000-000000000007", title: "Transfers", kind: "transfer", raw: 6 },
  other: { id: "C0000000-0000-4000-8000-000000000008", title: "Other", kind: "unclassified", raw: 7 },
  loans: { id: "C0000000-0000-4000-8000-000000000009", title: "Loans", kind: "creditRepayment", raw: 8 },
}

export const SEED_ORDER: readonly SeedKey[] = [
  "creditCards",
  "subscriptions",
  "housing",
  "utilities",
  "insurance",
  "investments",
  "transfers",
  "other",
  "loans",
]

export function seedKey(id: string): SeedKey | null {
  return SEED_ORDER.find((key) => SEEDS[key].id === id) ?? null
}

export type PaymentIdentity = {
  id: string
  createdMonth: YearMonth
  createdAt: string
}

export type PaymentRevision = {
  id: string
  paymentID: string
  effectiveMonth: YearMonth
  name?: string
  amount?: Money
  dueDay?: DueDay
  categoryID?: string
  sortPosition?: number
  isIncluded?: boolean
  updatedAt: string
}

export type CategoryIdentity = {
  id: string
  createdMonth: YearMonth
  isUserCreated: boolean
  createdAt: string
}

export type CategoryRevision = {
  id: string
  categoryID: string
  effectiveMonth: YearMonth
  name?: string
  sortPosition?: number
  kind?: ReportingKind
  isActive?: boolean
  updatedAt: string
}

export type PaymentMonthStatus = {
  paymentID: string
  month: YearMonth
  status: Exclude<PaymentStatus, "unconfirmed">
  confirmedAt: string
}

export type ReviewDismissal = {
  contextKey: string
  dismissedAt: string
  lastSeenCount: number
}

export type LedgerMutation =
  | { type: "upsertPayment"; payment: PaymentIdentity }
  | { type: "upsertPaymentRevision"; revision: PaymentRevision }
  | { type: "deletePaymentRevision"; id: string; paymentID: string }
  | { type: "upsertCategory"; category: CategoryIdentity }
  | { type: "upsertCategoryRevision"; revision: CategoryRevision }
  | { type: "deleteCategoryRevision"; id: string; categoryID: string }
  | { type: "upsertStatus"; status: PaymentMonthStatus }
  | { type: "deleteStatus"; paymentID: string; month: YearMonth }
  | { type: "upsertDismissal"; dismissal: ReviewDismissal }

export type Ledger = {
  payments: Record<string, PaymentIdentity>
  paymentRevisions: Record<string, PaymentRevision[]>
  categories: Record<string, CategoryIdentity>
  categoryRevisions: Record<string, CategoryRevision[]>
  statuses: Record<string, PaymentMonthStatus>
  dismissals: Record<string, ReviewDismissal>
}

export type ResolvedPayment = {
  name: string
  amount: Money
  dueDay: DueDay
  categoryID: string
  sortPosition: number
  isIncluded: boolean
}

export type ResolvedCategory = {
  name: string
  sortPosition: number
  kind: ReportingKind
  isActive: boolean
}

export function emptyLedger(): Ledger {
  return { payments: {}, paymentRevisions: {}, categories: {}, categoryRevisions: {}, statuses: {}, dismissals: {} }
}

export function statusKey(paymentID: string, month: YearMonth): string {
  return `${paymentID}|${ordinal(month)}`
}

export function applyMutations(ledger: Ledger, mutations: readonly LedgerMutation[]): Ledger {
  const next = structuredClone(ledger)
  for (const mutation of mutations) applyOne(next, mutation)
  return next
}

function applyOne(ledger: Ledger, mutation: LedgerMutation): void {
  switch (mutation.type) {
    case "upsertPayment":
      ledger.payments[mutation.payment.id] = mutation.payment
      break
    case "upsertPaymentRevision": {
      const list = ledger.paymentRevisions[mutation.revision.paymentID] ?? []
      const kept = list.filter((revision) => revision.id !== mutation.revision.id)
      kept.push(mutation.revision)
      kept.sort((a, b) => compareMonths(a.effectiveMonth, b.effectiveMonth))
      ledger.paymentRevisions[mutation.revision.paymentID] = kept
      break
    }
    case "deletePaymentRevision":
      ledger.paymentRevisions[mutation.paymentID] = (ledger.paymentRevisions[mutation.paymentID] ?? []).filter(
        (revision) => revision.id !== mutation.id,
      )
      break
    case "upsertCategory":
      ledger.categories[mutation.category.id] = mutation.category
      break
    case "upsertCategoryRevision": {
      const list = ledger.categoryRevisions[mutation.revision.categoryID] ?? []
      const kept = list.filter((revision) => revision.id !== mutation.revision.id)
      kept.push(mutation.revision)
      kept.sort((a, b) => compareMonths(a.effectiveMonth, b.effectiveMonth))
      ledger.categoryRevisions[mutation.revision.categoryID] = kept
      break
    }
    case "deleteCategoryRevision":
      ledger.categoryRevisions[mutation.categoryID] = (ledger.categoryRevisions[mutation.categoryID] ?? []).filter(
        (revision) => revision.id !== mutation.id,
      )
      break
    case "upsertStatus":
      ledger.statuses[statusKey(mutation.status.paymentID, mutation.status.month)] = mutation.status
      break
    case "deleteStatus":
      delete ledger.statuses[statusKey(mutation.paymentID, mutation.month)]
      break
    case "upsertDismissal":
      ledger.dismissals[mutation.dismissal.contextKey] = mutation.dismissal
      break
    default: {
      const never: never = mutation
      throw new Error(`Unknown mutation ${JSON.stringify(never)}`)
    }
  }
}

export function resolvedPayment(ledger: Ledger, id: string, month: YearMonth): ResolvedPayment | null {
  const identity = ledger.payments[id]
  if (!identity || compareMonths(identity.createdMonth, month) > 0) return null
  let name: string | undefined
  let amount: Money | undefined
  let day: DueDay | undefined
  let categoryID: string | undefined
  let position: number | undefined
  let included: boolean | undefined
  for (const revision of ledger.paymentRevisions[id] ?? []) {
    if (compareMonths(revision.effectiveMonth, month) > 0) break
    name = revision.name ?? name
    amount = revision.amount ?? amount
    day = revision.dueDay ?? day
    categoryID = revision.categoryID ?? categoryID
    position = revision.sortPosition ?? position
    included = revision.isIncluded ?? included
  }
  if (name === undefined || !amount || !day || !categoryID || position === undefined || included === undefined) return null
  return { name, amount, dueDay: day, categoryID, sortPosition: position, isIncluded: included }
}

export function resolvedCategory(ledger: Ledger, id: string, month: YearMonth): ResolvedCategory | null {
  const identity = ledger.categories[id]
  if (!identity || compareMonths(identity.createdMonth, month) > 0) return null
  let name: string | undefined
  let position: number | undefined
  let kind: ReportingKind | undefined
  let active: boolean | undefined
  for (const revision of ledger.categoryRevisions[id] ?? []) {
    if (compareMonths(revision.effectiveMonth, month) > 0) break
    name = revision.name ?? name
    position = revision.sortPosition ?? position
    kind = revision.kind ?? kind
    active = revision.isActive ?? active
  }
  if (name === undefined || position === undefined || !kind || active === undefined) return null
  return { name, sortPosition: position, kind, isActive: active }
}

export function isLedger(value: unknown): value is Ledger {
  if (!value || typeof value !== "object") return false
  const record = value as Partial<Ledger>
  return Boolean(
    record.payments && record.paymentRevisions && record.categories && record.categoryRevisions && record.statuses && record.dismissals,
  )
}

export function sameRevisionMonth(revision: { effectiveMonth: YearMonth }, month: YearMonth): boolean {
  return sameMonth(revision.effectiveMonth, month)
}

export { ORIGIN }
