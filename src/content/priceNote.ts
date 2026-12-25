/**
 * "Prices and quotes" block used on category, brand and country pages for
 * buying searches ("managed switch quote", "hikvision 8 port poe switch
 * price", "router price in kenya"). HamtoS is quotation-only (14 Dec 2026),
 * so the text explains what changes the price and what to send. It never
 * gives a figure, a stock level or a price promise.
 */
export interface PriceNote {
  title: string
  text: string[]
  /** Label and site path of pages to compare. */
  links?: [string, string][]
}

/** Product slugs a note links to, so the prerender can fail on a dead one. */
export const priceNoteProductSlugs = (note?: PriceNote): string[] =>
  (note?.links ?? []).filter(([, href]) => href.startsWith("/product/")).map(([, href]) => href.slice("/product/".length))
