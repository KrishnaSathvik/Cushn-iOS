export type Money = { readonly minorUnits: number; readonly currencyCode: string }

export class MoneyParseError extends Error {
  readonly code: "invalid" | "negative" | "tooManyDecimals" | "tooLarge"

  constructor(code: "invalid" | "negative" | "tooManyDecimals" | "tooLarge") {
    super(code)
    this.name = "MoneyParseError"
    this.code = code
  }
}

const digitCache = new Map<string, number>()

export function minorDigits(currencyCode: string): number {
  const cached = digitCache.get(currencyCode)
  if (cached !== undefined) return cached
  const digits =
    new Intl.NumberFormat("en", { style: "currency", currency: currencyCode }).resolvedOptions()
      .maximumFractionDigits ?? 2
  digitCache.set(currencyCode, digits)
  return digits
}

export function formatMoney(money: Money, locale?: string): string {
  const digits = minorDigits(money.currencyCode)
  const major = money.minorUnits / 10 ** digits
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: money.currencyCode,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(major)
}

export function compactMoney(money: Money, locale?: string): string {
  const digits = minorDigits(money.currencyCode)
  const major = money.minorUnits / 10 ** digits
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: money.currencyCode,
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(major)
}

export function editingText(money: Money, locale?: string): string {
  const digits = minorDigits(money.currencyCode)
  if (digits === 0) return String(money.minorUnits)
  const divisor = 10 ** digits
  const whole = Math.trunc(money.minorUnits / divisor)
  const fraction = String(Math.abs(money.minorUnits % divisor)).padStart(digits, "0")
  return `${whole}${decimalSeparator(locale)}${fraction}`
}

export function yearlyEstimate(money: Money): Money | null {
  const yearly = money.minorUnits * 12
  if (!Number.isSafeInteger(yearly)) return null
  return { minorUnits: yearly, currencyCode: money.currencyCode }
}

export function parseMoney(text: string, currencyCode: string, locale?: string): Money {
  let input = text.trim()
  const isNegative = input.startsWith("-")
  if (isNegative) input = input.slice(1)
  if (!input) throw new MoneyParseError("invalid")
  input = normalizeDigits(input)

  const { decimal, grouping } = separators(locale)
  const { whole, fraction } = split(input, decimal, grouping)
  if ((!whole && !fraction) || ![...whole, ...fraction].every((character) => character >= "0" && character <= "9")) {
    throw new MoneyParseError("invalid")
  }

  const digits = minorDigits(currencyCode)
  if (significantFraction(fraction) > digits) throw new MoneyParseError("tooManyDecimals")
  const padded = fraction.slice(0, digits).padEnd(digits, "0")

  let total = 0
  for (const character of whole + padded) {
    total = total * 10 + Number(character)
    if (!Number.isSafeInteger(total)) throw new MoneyParseError("tooLarge")
  }
  if (isNegative) throw new MoneyParseError("negative")
  return { minorUnits: total, currencyCode }
}

function significantFraction(fraction: string): number {
  let end = fraction.length
  while (end > 0 && fraction[end - 1] === "0") end -= 1
  return end
}

function split(input: string, decimal: string, grouping: string): { whole: string; fraction: string } {
  const parts = input.split(decimal)
  if (parts.length > 2) throw new MoneyParseError("invalid")
  const groups = parts[0].split(grouping)
  const hasDecimalPart = parts.length === 2
  if (groups.length === 1) return { whole: parts[0], fraction: hasDecimalPart ? parts[1] : "" }
  if (!hasDecimalPart && groups.length === 2 && groups[1].length !== 3) {
    return { whole: groups[0], fraction: groups[1] }
  }
  const middle = groups.slice(1, -1)
  const valid =
    groups[0].length >= 1 &&
    groups[0].length <= 3 &&
    groups[groups.length - 1].length === 3 &&
    middle.every((group) => group.length === 2 || group.length === 3)
  if (!valid) throw new MoneyParseError("invalid")
  return { whole: groups.join(""), fraction: hasDecimalPart ? parts[1] : "" }
}

function separators(locale?: string): { decimal: string; grouping: string } {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6)
  return {
    decimal: parts.find((part) => part.type === "decimal")?.value ?? ".",
    grouping: parts.find((part) => part.type === "group")?.value ?? ",",
  }
}

function decimalSeparator(locale?: string): string {
  return separators(locale).decimal
}

const digitBases = [
  0x30, 0x660, 0x6f0, 0x966, 0x9e6, 0xa66, 0xae6, 0xb66, 0xbe6, 0xc66, 0xce6, 0xd66, 0xe50, 0xed0, 0xf20,
  0x1040, 0x1090, 0x17e0, 0x1810, 0x1946, 0x19d0, 0x1a80, 0x1a90, 0x1b50, 0x1bb0, 0x1c40, 0x1c50, 0xa620,
  0xa8d0, 0xa900, 0xa9d0, 0xaa50, 0xabf0, 0xff10,
]

function normalizeDigits(input: string): string {
  let result = ""
  for (const character of input) {
    const code = character.codePointAt(0) ?? 0
    const base = digitBases.find((start) => code >= start && code <= start + 9)
    result += base === undefined ? character : String(code - base)
  }
  return result
}
