/**
 * Links to the quote form. The product name and the link's source ride in the
 * URL fragment (/get-quote#source=…&productName=…), not the query string:
 * crawlers drop the fragment, so every quote link is the one canonical
 * /get-quote URL instead of hundreds of parameter URLs with spaces and
 * capitals (Screaming Frog, 15 Dec 2026). Old ?source=… links still work.
 */
export const QUOTE_PATH = "/get-quote"

export function quoteHref(source?: string, productName?: string, quantity?: string): string {
  const params = new URLSearchParams()
  if (source) params.set("source", source)
  if (productName) params.set("productName", productName)
  if (quantity) params.set("quantity", quantity)
  const frag = params.toString()
  return frag ? `${QUOTE_PATH}#${frag}` : QUOTE_PATH
}

/** Reads source and productName from the fragment, falling back to the query string. */
export function readQuoteParams(loc: { search: string; hash: string }): { productName?: string; source?: string; quantity?: string } {
  const hash = new URLSearchParams(loc.hash.replace(/^#/, ""))
  const search = new URLSearchParams(loc.search)
  return {
    productName: hash.get("productName") || search.get("productName") || undefined,
    quantity: hash.get("quantity") || undefined,
    source: hash.get("source") || search.get("source") || undefined,
  }
}
