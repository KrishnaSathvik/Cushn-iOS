import { brands, fullBleedIcons, sharedQualifiers, type Brand, type BrandCategory } from "./brandCatalog.ts"
import { SEEDS, type SeedKey } from "./ledger.ts"

export type IconContent =
  | { kind: "artwork"; icon: string; fullBleed: boolean }
  | { kind: "symbol"; symbol: string }
  | { kind: "monogram"; letter: string }

const qualifierSet = new Set(sharedQualifiers)
const fullBleed = new Set(fullBleedIcons)

const aliases = new Map<string, Brand>()
for (const brand of brands) {
  for (const alias of brand.aliases) aliases.set(tokenize(alias).join(""), brand)
}
const longestAlias = brands.reduce((longest, brand) => {
  const width = brand.aliases.reduce((max, alias) => Math.max(max, tokenize(alias).length), 1)
  return Math.max(longest, width)
}, 1)

const categoryWords: readonly [SeedKey, ReadonlySet<string>][] = [
  ["housing", new Set(["rent", "mortgage", "hoa"])],
  ["utilities", new Set(["electric", "electricity", "water", "gas", "internet", "wifi", "phone", "trash", "garbage", "sewer", "sewage", "power"])],
  ["insurance", new Set(["insurance"])],
  ["creditCards", new Set(["card"])],
  ["subscriptions", new Set(["subscription", "membership", "gym"])],
  ["investments", new Set(["investment", "investments", "401k", "ira"])],
  ["transfers", new Set(["transfer", "savings"])],
  ["loans", new Set(["loan", "loans"])],
]

const symbolWords: Record<string, string> = {
  rent: "house",
  mortgage: "house",
  hoa: "house",
  housing: "house",
  electric: "bolt",
  electricity: "bolt",
  power: "bolt",
  energy: "bolt",
  water: "drop",
  sewer: "waves",
  sewage: "waves",
  gas: "flame",
  trash: "trash",
  garbage: "trash",
  waste: "trash",
  recycling: "trash",
  internet: "wifi",
  wifi: "wifi",
  broadband: "wifi",
  phone: "phone",
  cell: "phone",
  cinema: "film",
  cinemas: "film",
  movie: "film",
  movies: "film",
  theater: "film",
  theatre: "film",
  theaters: "film",
  theatres: "film",
  insurance: "shield",
  car: "car",
  card: "card",
  loan: "banknote",
}

export function matchBrand(name: string): Brand | null {
  const tokens = tokenize(name)
  if (tokens.length === 0) return null
  for (let width = Math.min(longestAlias, tokens.length); width >= 1; width -= 1) {
    for (let start = 0; start <= tokens.length - width; start += 1) {
      const brand = aliases.get(tokens.slice(start, start + width).join(""))
      if (!brand) continue
      const others = [...tokens.slice(0, start), ...tokens.slice(start + width)]
      if (others.every((token) => qualifies(token, brand))) return brand
    }
  }
  return null
}

/** First letter of each word, matching the iPhone name field. The rest of a word stays as typed. */
export function capitalizedWords(name: string): string {
  return name.replace(/(^|\s)(\p{L})/gu, (_match: string, lead: string, letter: string) => lead + letter.toLocaleUpperCase())
}

/** Word capitalization, then the brand's own spelling. A live edit skips a correction that would move the cursor. */
export function nameFromTyping(typed: string, live: boolean): string {
  const cased = capitalizedWords(typed)
  const corrected = correctedName(cased)
  return !live || corrected.length === cased.length ? corrected : cased
}

export function correctedName(name: string): string {
  const brand = matchBrand(name)
  if (!brand) return name
  const key = tokenize(brand.name).join("")
  const parts = name.trim().length === 0 ? [] : name.trim().split(/\s+/)
  for (let start = 0; start < parts.length; start += 1) {
    for (let end = start; end < parts.length; end += 1) {
      if (parts.slice(start, end + 1).flatMap(tokenize).join("") !== key) continue
      const corrected = [...parts.slice(0, start), brand.name, ...parts.slice(end + 1)].join(" ")
      return /\s$/.test(name) ? `${corrected} ` : corrected
    }
  }
  return name
}

export function suggestedCategory(name: string): SeedKey {
  const brand = matchBrand(name)
  if (brand) return brand.category as BrandCategory
  const tokens = new Set(tokenize(name))
  return categoryWords.find(([, words]) => [...words].some((word) => tokens.has(word)))?.[0] ?? "other"
}

export function suggestedCategoryId(name: string, available: readonly string[]): string {
  const id = SEEDS[suggestedCategory(name)].id
  return available.includes(id) ? id : SEEDS.other.id
}

export function iconContent(name: string): IconContent {
  const brand = matchBrand(name)
  if (brand?.icon) return { kind: "artwork", icon: brand.icon, fullBleed: fullBleed.has(brand.icon) }
  const symbol = brand?.symbol ?? genericSymbol(name)
  if (symbol) return { kind: "symbol", symbol }
  const letter = name.trim().charAt(0)
  return { kind: "monogram", letter: letter ? letter.toLocaleUpperCase() : "•" }
}

export function fallbackIndex(name: string): number {
  const key = name.trim().toLowerCase()
  let hash = 0xcbf29ce484222325n
  for (const byte of new TextEncoder().encode(key)) {
    hash ^= BigInt(byte)
    hash = (hash * 0x100000001b3n) & 0xffffffffffffffffn
  }
  const mixed = hash ^ (hash >> 32n)
  return Number(mixed % 16n)
}

export const fallbackPalette: readonly { tile: string; glyph: string }[] = [
  { tile: "#1A6B43", glyph: "#FFD95A" },
  { tile: "#2458D3", glyph: "#9CF2D4" },
  { tile: "#5F33C6", glyph: "#FFCBA6" },
  { tile: "#F0654E", glyph: "#0F1C4D" },
  { tile: "#0A6569", glyph: "#FFD1E3" },
  { tile: "#F5B82E", glyph: "#3B2A9E" },
  { tile: "#EE5E9E", glyph: "#1F124F" },
  { tile: "#1D2F7A", glyph: "#FF9F8A" },
  { tile: "#6E1F6B", glyph: "#A6F0C6" },
  { tile: "#58B7F5", glyph: "#6B1230" },
  { tile: "#7FD88F", glyph: "#3A1C7A" },
  { tile: "#F08337", glyph: "#032A30" },
  { tile: "#BE2146", glyph: "#C6EBFF" },
  { tile: "#B9A6F5", glyph: "#0F4A2E" },
  { tile: "#FFE066", glyph: "#8A1538" },
  { tile: "#3CCFCF", glyph: "#4A1248" },
]

function genericSymbol(name: string): string | null {
  const tokens = tokenize(name)
  for (let index = tokens.length - 1; index >= 0; index -= 1) {
    if (qualifierSet.has(tokens[index])) continue
    return symbolWords[tokens[index]] ?? null
  }
  return null
}

function qualifies(token: string, brand: Brand): boolean {
  return qualifierSet.has(token) || brand.qualifiers.includes(token) || [...token].every((character) => character >= "0" && character <= "9")
}

export function tokenize(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replaceAll("&", "")
    .replaceAll("'", "")
    .replaceAll("\u2019", "")
    .replaceAll("+", " plus")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}
