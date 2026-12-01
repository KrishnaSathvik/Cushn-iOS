import { compareMonths, type DueDay, type YearMonth } from "./calendar.ts"
import {
  applyMutations,
  emptyLedger,
  ORIGIN,
  resolvedCategory,
  resolvedPayment,
  sameRevisionMonth,
  SEED_ORDER,
  SEEDS,
  statusKey,
  type CategoryRevision,
  type Ledger,
  type LedgerMutation,
  type PaymentMonthStatus,
  type PaymentRevision,
  type PaymentStatus,
  type ReportingKind,
  type ResolvedPayment,
} from "./ledger.ts"
import type { Money } from "./money.ts"

export class LedgerError extends Error {
  readonly code: "emptyName" | "negativeAmount" | "paymentNotVisible" | "categoryNotActive" | "cannotRemoveOther"

  constructor(code: "emptyName" | "negativeAmount" | "paymentNotVisible" | "categoryNotActive" | "cannotRemoveOther") {
    super(code)
    this.name = "LedgerError"
    this.code = code
  }
}

export type PaymentDraft = {
  name: string
  amount: Money
  dueDay: DueDay
  categoryID: string
}

export type StatusCircleAction = { type: "set"; status: PaymentStatus } | { type: "openDetails" }

export function statusCircleAction(status: PaymentStatus): StatusCircleAction {
  switch (status) {
    case "unconfirmed":
      return { type: "set", status: "paid" }
    case "paid":
      return { type: "set", status: "unconfirmed" }
    case "skipped":
      return { type: "openDetails" }
    default: {
      const never: never = status
      return never
    }
  }
}

type PaymentFields = {
  name?: string
  amount?: Money
  dueDay?: DueDay
  categoryID?: string
  sortPosition?: number
  isIncluded?: boolean
}

export function seedMissingCategories(ledger: Ledger, now: string): LedgerMutation[] {
  return SEED_ORDER.filter((key) => !ledger.categories[SEEDS[key].id]).flatMap((key) => {
    const seed = SEEDS[key]
    return [
      {
        type: "upsertCategory" as const,
        category: { id: seed.id, createdMonth: ORIGIN, isUserCreated: false, createdAt: now },
      },
      {
        type: "upsertCategoryRevision" as const,
        revision: {
          id: crypto.randomUUID(),
          categoryID: seed.id,
          effectiveMonth: ORIGIN,
          name: seed.title,
          sortPosition: seed.raw,
          kind: seed.kind,
          isActive: true,
          updatedAt: now,
        },
      },
    ]
  })
}

export function seededLedger(now: string): Ledger {
  const ledger = emptyLedger()
  return applyMutations(ledger, seedMissingCategories(ledger, now))
}

export function addPayment(id: string, draft: PaymentDraft, month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  const name = validatedName(draft.name)
  validateAmount(draft.amount)
  const categoryID = activeCategory(draft.categoryID, month, ledger)
  const revision: PaymentRevision = {
    id: crypto.randomUUID(),
    paymentID: id,
    effectiveMonth: month,
    name,
    amount: draft.amount,
    dueDay: draft.dueDay,
    categoryID,
    sortPosition: endPosition(categoryID, month, ledger, null),
    isIncluded: true,
    updatedAt: now,
  }
  return [
    { type: "upsertPayment", payment: { id, createdMonth: month, createdAt: now } },
    { type: "upsertPaymentRevision", revision },
  ]
}

export function editPayment(id: string, draft: PaymentDraft, month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  const current = visiblePayment(id, month, ledger)
  const name = validatedName(draft.name)
  validateAmount(draft.amount)
  const currentCategory = activeCategory(current.categoryID, month, ledger)
  const targetCategory = activeCategory(draft.categoryID, month, ledger)
  const changes: PaymentFields = {}
  if (name !== current.name) changes.name = name
  if (draft.amount.minorUnits !== current.amount.minorUnits || draft.amount.currencyCode !== current.amount.currencyCode) {
    changes.amount = draft.amount
  }
  if (draft.dueDay.value !== current.dueDay.value) changes.dueDay = draft.dueDay
  if (targetCategory !== currentCategory) {
    changes.categoryID = targetCategory
    changes.sortPosition = endPosition(targetCategory, month, ledger, id)
  }
  if (isEmpty(changes)) return []
  return [{ type: "upsertPaymentRevision", revision: mergedRevision(id, month, ledger, now, changes) }]
}

export function removePayment(id: string, month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  visiblePayment(id, month, ledger)
  const later = (ledger.paymentRevisions[id] ?? []).filter((revision) => compareMonths(revision.effectiveMonth, month) > 0)
  return [
    ...later.map((revision) => ({ type: "deletePaymentRevision" as const, id: revision.id, paymentID: id })),
    { type: "upsertPaymentRevision", revision: mergedRevision(id, month, ledger, now, { isIncluded: false }) },
  ]
}

export function reorderPayments(orderedIDs: readonly string[], month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  return orderedIDs.flatMap((id, index) => {
    const current = visiblePayment(id, month, ledger)
    if (current.sortPosition === index) return []
    return [{ type: "upsertPaymentRevision" as const, revision: mergedRevision(id, month, ledger, now, { sortPosition: index }) }]
  })
}

export function setStatus(status: PaymentStatus, id: string, month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  visiblePayment(id, month, ledger)
  const existing = ledger.statuses[statusKey(id, month)]
  switch (status) {
    case "unconfirmed":
      return existing ? [{ type: "deleteStatus", paymentID: id, month }] : []
    case "paid":
    case "skipped":
      if (existing?.status === status) return []
      return [{ type: "upsertStatus", status: statusRecord(id, month, status, now) }]
    default: {
      const never: never = status
      return never
    }
  }
}

export function addCategory(id: string, name: string, month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  const trimmed = validatedName(name)
  const otherID = SEEDS.other.id
  const otherPosition = resolvedCategory(ledger, otherID, month)?.sortPosition ?? Number.MAX_SAFE_INTEGER - 1
  const highest = Math.max(
    -1,
    ...Object.keys(ledger.categories)
      .filter((categoryID) => categoryID !== otherID)
      .map((categoryID) => resolvedCategory(ledger, categoryID, month))
      .filter((state) => state?.isActive)
      .map((state) => state?.sortPosition ?? -1),
  )
  const position = highest + 1
  const mutations: LedgerMutation[] = [
    { type: "upsertCategory", category: { id, createdMonth: month, isUserCreated: true, createdAt: now } },
    {
      type: "upsertCategoryRevision",
      revision: {
        id: crypto.randomUUID(),
        categoryID: id,
        effectiveMonth: month,
        name: trimmed,
        sortPosition: position,
        kind: "unclassified",
        isActive: true,
        updatedAt: now,
      },
    },
  ]
  if (otherPosition <= position) {
    mutations.push({
      type: "upsertCategoryRevision",
      revision: mergedCategoryRevision(otherID, month, ledger, now, (revision) => {
        revision.sortPosition = position + 1
      }),
    })
  }
  return mutations
}

export function renameCategory(id: string, name: string, month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  const trimmed = validatedName(name)
  requireActive(id, month, ledger)
  return [{
    type: "upsertCategoryRevision",
    revision: mergedCategoryRevision(id, month, ledger, now, (revision) => {
      revision.name = trimmed
    }),
  }]
}

export function setCategoryKind(id: string, kind: ReportingKind, month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  requireActive(id, month, ledger)
  return [{
    type: "upsertCategoryRevision",
    revision: mergedCategoryRevision(id, month, ledger, now, (revision) => {
      revision.kind = kind
    }),
  }]
}

export function reorderCategories(orderedIDs: readonly string[], month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  return orderedIDs.flatMap((id, index) => {
    requireActive(id, month, ledger)
    if (resolvedCategory(ledger, id, month)?.sortPosition === index) return []
    return [{
      type: "upsertCategoryRevision" as const,
      revision: mergedCategoryRevision(id, month, ledger, now, (revision) => {
        revision.sortPosition = index
      }),
    }]
  })
}

export function removeCategory(id: string, month: YearMonth, ledger: Ledger, now: string): LedgerMutation[] {
  if (id === SEEDS.other.id) throw new LedgerError("cannotRemoveOther")
  requireActive(id, month, ledger)
  const later = (ledger.categoryRevisions[id] ?? []).filter((revision) => compareMonths(revision.effectiveMonth, month) > 0)
  return [
    ...later.map((revision) => ({ type: "deleteCategoryRevision" as const, id: revision.id, categoryID: id })),
    {
      type: "upsertCategoryRevision",
      revision: mergedCategoryRevision(id, month, ledger, now, (revision) => {
        revision.isActive = false
      }),
    },
  ]
}

export function dismissReview(contextKey: string, count: number, now: string): LedgerMutation[] {
  return [{ type: "upsertDismissal", dismissal: { contextKey, dismissedAt: now, lastSeenCount: count } }]
}

function statusRecord(id: string, month: YearMonth, status: "paid" | "skipped", now: string): PaymentMonthStatus {
  return { paymentID: id, month, status, confirmedAt: now }
}

function mergedRevision(id: string, month: YearMonth, ledger: Ledger, now: string, fields: PaymentFields): PaymentRevision {
  const existing = (ledger.paymentRevisions[id] ?? []).find((revision) => sameRevisionMonth(revision, month))
  const revision: PaymentRevision = existing
    ? { ...existing }
    : { id: crypto.randomUUID(), paymentID: id, effectiveMonth: month, updatedAt: now }
  if (fields.name !== undefined) revision.name = fields.name
  if (fields.amount !== undefined) revision.amount = fields.amount
  if (fields.dueDay !== undefined) revision.dueDay = fields.dueDay
  if (fields.categoryID !== undefined) revision.categoryID = fields.categoryID
  if (fields.sortPosition !== undefined) revision.sortPosition = fields.sortPosition
  if (fields.isIncluded !== undefined) revision.isIncluded = fields.isIncluded
  revision.updatedAt = now
  return revision
}

function mergedCategoryRevision(
  id: string,
  month: YearMonth,
  ledger: Ledger,
  now: string,
  change: (revision: CategoryRevision) => void,
): CategoryRevision {
  const existing = (ledger.categoryRevisions[id] ?? []).find((revision) => sameRevisionMonth(revision, month))
  const revision = existing
    ? { ...existing }
    : { id: crypto.randomUUID(), categoryID: id, effectiveMonth: month, updatedAt: now }
  change(revision)
  revision.updatedAt = now
  return revision
}

function visiblePayment(id: string, month: YearMonth, ledger: Ledger): ResolvedPayment {
  const state = resolvedPayment(ledger, id, month)
  if (!state?.isIncluded) throw new LedgerError("paymentNotVisible")
  return state
}

function requireActive(id: string, month: YearMonth, ledger: Ledger): void {
  if (resolvedCategory(ledger, id, month)?.isActive !== true) throw new LedgerError("categoryNotActive")
}

function activeCategory(id: string, month: YearMonth, ledger: Ledger): string {
  return resolvedCategory(ledger, id, month)?.isActive === true ? id : SEEDS.other.id
}

function endPosition(categoryID: string, month: YearMonth, ledger: Ledger, excluding: string | null): number {
  const positions = Object.keys(ledger.payments).flatMap((id) => {
    if (id === excluding) return []
    const state = resolvedPayment(ledger, id, month)
    if (!state?.isIncluded || activeCategory(state.categoryID, month, ledger) !== categoryID) return []
    return [state.sortPosition]
  })
  return Math.max(-1, ...positions) + 1
}

function validatedName(name: string): string {
  const trimmed = name.trim()
  if (!trimmed) throw new LedgerError("emptyName")
  return trimmed
}

function validateAmount(amount: Money): void {
  if (amount.minorUnits < 0) throw new LedgerError("negativeAmount")
}

function isEmpty(fields: PaymentFields): boolean {
  return (
    fields.name === undefined &&
    fields.amount === undefined &&
    fields.dueDay === undefined &&
    fields.categoryID === undefined &&
    fields.sortPosition === undefined &&
    fields.isIncluded === undefined
  )
}
