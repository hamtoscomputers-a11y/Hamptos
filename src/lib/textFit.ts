/**
 * Length checks for titles, H1s and meta descriptions, in the units Google
 * and Screaming Frog measure: characters and estimated pixel width.
 *
 * Widths come from Arial's advance widths (per 1000 em). Checked against the
 * Screaming Frog export of 15 Dec 2026: titles measure at 20 px per em, meta
 * descriptions at 14 px per em, within 2%.
 */

// Arial advance widths in 1/1000 em. Characters not listed count as 556 (a digit).
const W: Record<string, number> = {
  " ": 278, "!": 278, '"': 355, "#": 556, $: 556, "%": 889, "&": 667, "'": 191, "(": 333, ")": 333,
  "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278, ":": 278, ";": 278, "<": 584, "=": 584,
  ">": 584, "?": 556, "@": 1015, "[": 278, "\\": 278, "]": 278, "^": 469, _: 556, "`": 333, "{": 334,
  "|": 260, "}": 334, "~": 584, "–": 556, "—": 1000, "™": 1000, "®": 737, "‑": 333, "…": 1000,
}
"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((c, i) => {
  W[c] = [667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611][i]
})
"abcdefghijklmnopqrstuvwxyz".split("").forEach((c, i) => {
  W[c] = [556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500][i]
})

/** Width of a string in em (multiply by the font size in px for pixels). */
export function textWidthEm(s: string): number {
  let w = 0
  for (const c of s) w += W[c] ?? 556
  return w / 1000
}

/** Google's title snippet is about 580 px at 20 px Arial; Screaming Frog flags over 561. Kept under 550. */
export const TITLE_MAX_CHARS = 60
export const TITLE_MAX_EM = 550 / 20
/** Screaming Frog flags descriptions over 155 characters or 985 px at 14 px Arial. Kept under 960 px. */
export const DESC_MAX_CHARS = 155
export const DESC_MAX_EM = 960 / 14
export const H1_MAX_CHARS = 70

const fits = (s: string, maxChars: number, maxEm: number) => s.length <= maxChars && textWidthEm(s) <= maxEm

// Words and separators a shortened name must not end on.
const DANGLING = /(?:\s+(?:with|and|for|in|of|to|w\/|&|\+|-|–|\/|\|))+$|[\s,;:\-–/|+(&]+$/i
// A trailing " – 98012376" style part number: one token with a digit, no spaces.
const CODE_TAIL = /\s[–-]\s([A-Za-z0-9][A-Za-z0-9./()-]*\d[A-Za-z0-9./()-]*)$/

function stripDangling(t: string): string {
  let prev: string
  do {
    prev = t
    t = t.replace(DANGLING, "").trim()
  } while (t !== prev)
  const open = t.lastIndexOf("(")
  if (open > t.lastIndexOf(")") && open >= 20) t = t.slice(0, open).replace(DANGLING, "").trim()
  return t
}

/**
 * Shorten a product name to fit, using only its own words. Cuts at a natural
 * break (" – ", " with ", a comma, "(") or a word boundary. Model numbers
 * lead the ERP names, so they survive. A trailing part number such as
 * "– 98012376" is kept, because several products differ only by it.
 */
export function fitName(name: string, maxChars: number, maxEm = Infinity): string {
  const n = String(name ?? "").replace(/\s+/g, " ").trim()
  if (fits(n, maxChars, maxEm)) return n
  const code = n.match(CODE_TAIL)
  if (code) {
    const tail = ` – ${code[1]}`
    const head = fitName(n.slice(0, code.index), maxChars - tail.length, maxEm - textWidthEm(tail))
    // Keep the part number unless that leaves too short a name (under 30
    // characters reads as a stub; Screaming Frog flags titles below 30).
    if (head.length + tail.length >= 30) return head + tail
    const plain = fitName(n.slice(0, code.index), maxChars, maxEm)
    if (plain.length > head.length + tail.length) return plain
    return head + tail
  }
  // Longest word-boundary prefix that fits.
  const words = n.split(" ")
  let t = ""
  for (const w of words) {
    const next = t ? `${t} ${w}` : w
    if (!fits(next, maxChars, maxEm)) break
    t = next
  }
  if (!t) t = n.slice(0, maxChars)
  // Prefer a natural break if it leaves most of the text.
  for (const sep of [" – ", " - ", " with ", ", ", " (", " | "]) {
    const i = t.lastIndexOf(sep)
    if (i >= Math.min(35, maxChars * 0.55)) {
      t = t.slice(0, i)
      break
    }
  }
  return stripDangling(t)
}

/**
 * Any page title: kept as written when it fits; else without a trailing
 * " | HamtoS" / " | Hamtos Computers"; else shortened with fitName.
 */
export function fitTitle(title: string): string {
  const t = String(title ?? "").replace(/\s+/g, " ").trim()
  if (fits(t, TITLE_MAX_CHARS, TITLE_MAX_EM)) return t
  const bare = t.replace(/\s+[|–-]\s+(HamtoS|Hamtos Computers)$/i, "")
  if (bare !== t && fits(bare, TITLE_MAX_CHARS, TITLE_MAX_EM)) return bare
  return fitName(bare, TITLE_MAX_CHARS, TITLE_MAX_EM)
}

const CTA = /^(request|ask|get|send|contact|enquire|call)\b/i

/**
 * Meta description within 155 characters and ~960 px. A long description
 * loses its closing call to action first (swapped for a shorter one), then
 * whole trailing sentences, and only then is it cut at a word.
 */
export function fitDescription(desc: string, maxChars = DESC_MAX_CHARS, maxEm = DESC_MAX_EM): string {
  const d = String(desc ?? "").replace(/\s+/g, " ").trim()
  if (fits(d, maxChars, maxEm)) return d
  // Split only where a stop is followed by a space, so decimals such as
  // "2.5 GbE" or "3.5 Gbps" stay inside their sentence. (The earlier match()
  // pattern skipped the text before such a decimal: "12 GbE and 4 2.5 GbE"
  // came out as "5 GbE".)
  const sentences = d.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean)
  const candidates: string[] = []
  if (sentences.length > 1 && CTA.test(sentences.at(-1)!)) {
    const body = sentences.slice(0, -1)
    candidates.push([...body, "Ask for a quote."].join(" "), [...body, "Get a quote."].join(" "))
    for (let k = body.length; k >= 1; k--) candidates.push(body.slice(0, k).join(" "))
  } else {
    for (let k = sentences.length - 1; k >= 1; k--) candidates.push(sentences.slice(0, k).join(" "))
  }
  for (const c of candidates) if (c.length >= 70 && fits(c, maxChars, maxEm)) return c
  // Cut at a word, leaving room for the ellipsis.
  const words = d.split(" ")
  let t = ""
  for (const w of words) {
    const next = t ? `${t} ${w}` : w
    if (!fits(`${next}…`, maxChars, maxEm)) break
    t = next
  }
  return `${stripDangling(t).replace(/[.,;:]+$/, "")}…`
}
