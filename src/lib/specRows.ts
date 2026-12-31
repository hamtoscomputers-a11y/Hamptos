/**
 * The ERP's `key_information` rows, cleaned the same way for the browser
 * (parseSpecGroups) and for the prerendered page (scripts/prerender.mjs).
 */
export interface SpecRow {
  label: string
  value: string
}

const UNIFI = /\b(ubiquiti|unifi|usw|us-\d)/i

/**
 * Drops rows that are not facts about the product: the table's own heading
 * row, and "Unmanaged" on UniFi switches. Every UniFi switch is managed from
 * the UniFi controller, which the same ERP tables say two rows further down.
 */
export function cleanSpecRows(rows: SpecRow[]): SpecRow[] {
  const unifi = rows.some((r) => UNIFI.test(r.value))
  return rows.filter(({ label, value }) => {
    if (!label || !value) return false
    if (/^category$/i.test(label) && /^(details|specifications?)/i.test(value)) return false
    if (unifi && /^(switch )?type$/i.test(label) && /unmanaged/i.test(value)) return false
    return true
  })
}

/** An ERP product code that is only digits is a stock number, not a model name. */
export const modelCode = (code: string | number | null | undefined): string => {
  const c = String(code ?? "").trim()
  return /^\d+$/.test(c) ? "" : c
}

const decode = (s: string) =>
  s
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    // The ERP stores some quotes escaped: 19\" rack.
    .replace(/\\(["'])/g, "$1")
    .replace(/\s+/g, " ")
    .trim()

/** The table's two-cell rows, read without a DOM (Node has none). */
export function specRowsFromHtml(html: string): SpecRow[] {
  const rows: SpecRow[] = []
  for (const [row] of String(html ?? "").matchAll(/<tr[\s>][\s\S]*?<\/tr>/gi)) {
    const cells = [...row.matchAll(/<t[dh][\s>][\s\S]*?<\/t[dh]>/gi)].map(([c]) => decode(c))
    if (cells.length >= 2) rows.push({ label: cells[0], value: cells.slice(1).join(" ") })
  }
  return cleanSpecRows(rows)
}

/** Sales copy, regional wording and warranty terms: these need a person to check them before they go in the served HTML. */
const NOT_A_SPEC = /warranty|use case|ideal|suitable|region|deployment|manufacturer|^general$|availability|application|target/i
const REGIONAL = /\b(dubai|abu dhabi|sharjah|uae|emirates|gcc|middle east|mena)\b/i

/** The rows that describe the hardware, for the prerendered product page. */
export const hardwareSpecs = (html: string): SpecRow[] =>
  specRowsFromHtml(html).filter((r) => !NOT_A_SPEC.test(r.label) && !REGIONAL.test(r.value))
