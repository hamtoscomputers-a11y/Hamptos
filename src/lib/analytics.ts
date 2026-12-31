/**
 * Google Analytics events for the quote form. index.html loads gtag; an ad
 * blocker can remove it, so nothing here may throw.
 *
 * Only the page path and the button or form that was used are sent. Never add
 * a name, email, phone number or anything the visitor typed.
 */
type QuoteEvent = "quote_open" | "generate_lead"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export const trackQuote = (event: QuoteEvent, source?: string) => {
  try {
    // A link can carry any text as its source, so only plain labels go through.
    const label = source && /^[a-z0-9-]{1,40}$/.test(source) ? source : "direct"
    window.gtag?.("event", event, { quote_page: window.location.pathname, quote_source: label })
  } catch {
    // Counting must never stop a quote request.
  }
}
