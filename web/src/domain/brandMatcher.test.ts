import { describe, expect, it } from "vitest"
import { capitalizedWords, correctedName, nameFromTyping } from "./brandMatcher.ts"

describe("brand name correction", () => {
  it.each([
    ["netflix", "Netflix"],
    ["NETFLIX", "Netflix"],
    ["chatgpt", "ChatGPT"],
    ["Chatgpt", "ChatGPT"],
    ["tmobile", "T-Mobile"],
    ["t mobile", "T-Mobile"],
    ["disney+", "Disney+"],
  ])("writes %s the company's way", (typed, expected) => {
    expect(correctedName(typed)).toBe(expected)
  })

  it("leaves the words around a brand as typed", () => {
    expect(correctedName("netflix premium")).toBe("Netflix premium")
    expect(correctedName("tmobile Bill")).toBe("T-Mobile Bill")
  })

  it("does not expand a short form", () => {
    expect(correctedName("Amex Platinum")).toBe("Amex Platinum")
  })

  it.each(["Rent", "piano lessons", "Chase Bakery", "netflix camera repair", ""])("leaves %j alone", (name) => {
    expect(correctedName(name)).toBe(name)
  })

  it("keeps a trailing space so typing can continue", () => {
    expect(correctedName("netflix ")).toBe("Netflix ")
  })

  it("changes nothing the second time", () => {
    expect(correctedName(correctedName("chatgpt"))).toBe("ChatGPT")
  })
})

describe("word capitalization", () => {
  it("capitalizes the first letter of each word and leaves the rest", () => {
    expect(capitalizedWords("rent")).toBe("Rent")
    expect(capitalizedWords("piano lessons")).toBe("Piano Lessons")
    expect(capitalizedWords("NETFLIX")).toBe("NETFLIX")
    expect(capitalizedWords("rent ")).toBe("Rent ")
  })

  it("applies a same-length brand spelling while typing", () => {
    expect(nameFromTyping("rent", true)).toBe("Rent")
    expect(nameFromTyping("chatgpt", true)).toBe("ChatGPT")
    expect(nameFromTyping("netflix premium", true)).toBe("Netflix Premium")
  })

  it("waits to insert characters until the field is left", () => {
    expect(nameFromTyping("tmobile", true)).toBe("Tmobile")
    expect(nameFromTyping("tmobile", false)).toBe("T-Mobile")
  })
})
