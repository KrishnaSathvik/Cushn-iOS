import { describe, expect, it } from "vitest"
import { dayCount, dueDay, yearMonth } from "./calendar.ts"
import { addPayment, editPayment, removePayment, seededLedger, setStatus } from "./commands.ts"
import { applyMutations, SEEDS } from "./ledger.ts"
import { parseMoney } from "./money.ts"
import { projectMonth } from "./projector.ts"
import { iconContent, matchBrand } from "./brandMatcher.ts"

const now = "2026-03-01T12:00:00.000Z"
const march = yearMonth(2026, 3)!
const february = yearMonth(2026, 2)!
const january = yearMonth(2026, 1)!
const april = yearMonth(2026, 4)!

function addRent(ledger = seededLedger(now), month = march) {
  const id = "11111111-1111-4111-8111-111111111111"
  const next = applyMutations(
    ledger,
    addPayment(id, { name: "Rent", amount: parseMoney("1500", "USD", "en-US"), dueDay: dueDay(31)!, categoryID: SEEDS.housing.id }, month, ledger, now),
  )
  return { ledger: next, id }
}

describe("month engine", () => {
  it("clamps a 31st due day to the last day of February", () => {
    expect(dayCount(yearMonth(2026, 2)!)).toBe(28)
    expect(dayCount(yearMonth(2024, 2)!)).toBe(29)
    const { ledger } = addRent(seededLedger(now), january)
    const row = projectMonth(february, ledger).rows[0]
    expect(row.dueDate.day).toBe(28)
    expect(row.nominalDueDay.value).toBe(31)
  })

  it("does not carry a paid mark into the next month", () => {
    const { ledger, id } = addRent(seededLedger(now), january)
    const paid = applyMutations(ledger, setStatus("paid", id, january, ledger, now))
    expect(projectMonth(january, paid).rows[0].status).toBe("paid")
    expect(projectMonth(february, paid).rows[0].status).toBe("unconfirmed")
  })

  it("keeps a payment out of months before it was added", () => {
    const { ledger } = addRent()
    expect(projectMonth(february, ledger).rows).toHaveLength(0)
    expect(projectMonth(march, ledger).rows).toHaveLength(1)
    expect(projectMonth(april, ledger).rows).toHaveLength(1)
  })

  it("leaves earlier months unchanged when a later month is edited or removed", () => {
    const { ledger, id } = addRent(seededLedger(now), january)
    const edited = applyMutations(
      ledger,
      editPayment(id, { name: "Rent", amount: parseMoney("1600", "USD", "en-US"), dueDay: dueDay(1)!, categoryID: SEEDS.housing.id }, march, ledger, now),
    )
    expect(projectMonth(january, edited).rows[0].amount.minorUnits).toBe(150000)
    expect(projectMonth(march, edited).rows[0].amount.minorUnits).toBe(160000)
    const removed = applyMutations(edited, removePayment(id, april, edited, now))
    expect(projectMonth(march, removed).rows).toHaveLength(1)
    expect(projectMonth(april, removed).rows).toHaveLength(0)
  })
})

describe("money", () => {
  it("parses minor units and rejects an extra decimal", () => {
    expect(parseMoney("1,250.50", "USD", "en-US").minorUnits).toBe(125050)
    expect(() => parseMoney("12.505", "USD", "en-US")).toThrow(/tooManyDecimals/)
    expect(() => parseMoney("-5", "USD", "en-US")).toThrow(/negative/)
  })
})

describe("brands", () => {
  it("matches a plan name and refuses a different business", () => {
    expect(matchBrand("Netflix Premium")?.key).toBe("netflix")
    expect(matchBrand("Netflix Camera Repair")).toBeNull()
    expect(iconContent("Netflix").kind).toBe("artwork")
    expect(iconContent("City Water")).toEqual({ kind: "symbol", symbol: "drop" })
  })
})
