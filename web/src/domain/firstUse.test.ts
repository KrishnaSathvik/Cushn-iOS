import { describe, expect, it } from "vitest"
import { nextHint, onboardingDecision } from "./firstUse.ts"

describe("first use", () => {
  it("shows the walkthrough only to a new empty list", () => {
    expect(onboardingDecision(false, false)).toBe("show")
    expect(onboardingDecision(true, false)).toBe("skip")
    expect(onboardingDecision(false, true)).toBe("skipExistingUser")
  })

  it("points at Add until a payment exists, then one later hint per launch", () => {
    const seen = new Set<"add" | "status" | "more" | "months" | "settings">()
    expect(nextHint(seen, 0, false)).toBe("add")
    seen.add("add")
    expect(nextHint(seen, 0, false)).toBe(null)
    expect(nextHint(seen, 1, false)).toBe("status")
    seen.add("status")
    expect(nextHint(seen, 1, true)).toBe(null)
    expect(nextHint(seen, 1, false)).toBe("more")
  })
})
