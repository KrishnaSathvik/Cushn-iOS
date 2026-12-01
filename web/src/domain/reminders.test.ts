import { describe, expect, it } from "vitest"
import { dueDay, yearMonth } from "./calendar.ts"
import { addPayment, seededLedger, setStatus } from "./commands.ts"
import { applyMutations, SEEDS } from "./ledger.ts"
import { parseMoney } from "./money.ts"
import { catchUp, defaultPreferences, remindersIn, type InboxFile } from "./reminders.ts"

const now = "2026-03-01T12:00:00.000Z"
const march = yearMonth(2026, 3)!
const id = "11111111-1111-4111-8111-111111111111"

function marchRent() {
  const ledger = seededLedger(now)
  return applyMutations(
    ledger,
    addPayment(id, { name: "Rent", amount: parseMoney("1500", "USD", "en-US"), dueDay: dueDay(31)!, categoryID: SEEDS.housing.id }, march, ledger, now),
  )
}

const empty: InboxFile = { lastLook: null, entries: [] }

describe("reminders", () => {
  it("plans three days before and the due date for an unmarked payment", () => {
    const planned = remindersIn(march, marchRent(), defaultPreferences)
    const due = new Date(2026, 2, 31, 9, 0, 0, 0).getTime()
    const early = new Date(2026, 2, 28, 9, 0, 0, 0).getTime()
    expect(planned.map((item) => item.fireAt).sort()).toEqual([early, due].sort())
  })

  it("does not remind a month that was marked paid", () => {
    const ledger = marchRent()
    const paid = applyMutations(ledger, setStatus("paid", id, march, ledger, now))
    expect(remindersIn(march, paid, defaultPreferences)).toEqual([])
  })

  it("records the first look without inventing old reminders", () => {
    const result = catchUp(empty, marchRent(), defaultPreferences, new Date(2026, 2, 31, 10, 0, 0, 0).getTime())
    expect(result.added).toEqual([])
    expect(result.file.entries).toEqual([])
    expect(result.file.lastLook).not.toBeNull()
  })

  it("adds a reminder that passed since the last look, and a newer one replaces it unread", () => {
    const ledger = marchRent()
    const before = new Date(2026, 2, 28, 8, 0, 0, 0).getTime()
    const afterEarly = new Date(2026, 2, 28, 9, 30, 0, 0).getTime()
    const first = catchUp({ lastLook: before, entries: [] }, ledger, defaultPreferences, afterEarly)
    expect(first.added).toHaveLength(1)
    expect(first.added[0]?.kind).toBe("threeDaysBefore")
    expect(first.added[0]?.readAt).toBeNull()
    const read = { ...first.file, entries: first.file.entries.map((entry) => ({ ...entry, readAt: afterEarly })) }
    const afterDue = new Date(2026, 2, 31, 9, 30, 0, 0).getTime()
    const second = catchUp(read, ledger, defaultPreferences, afterDue)
    expect(second.file.entries).toHaveLength(1)
    expect(second.file.entries[0]?.kind).toBe("dueToday")
    expect(second.file.entries[0]?.readAt).toBeNull()
  })
})
