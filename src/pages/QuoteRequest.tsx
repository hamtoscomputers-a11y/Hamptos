import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { QuoteForm } from "@/components/quote/QuoteDialog"
import { trackQuote } from "@/lib/analytics"
import { readQuoteParams } from "@/lib/quote"

/** Direct visits, shared links and new-tab clicks on /get-quote: same form as the popup. */
const QuoteRequest = () => {
  const request = readQuoteParams(useLocation())
  const { source } = request
  useEffect(() => trackQuote("quote_open", source), [source])

  return (
    <div className="bg-canvas px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-[600px] rounded-2xl border border-line bg-card p-6 sm:p-8">
        <h1 className="text-[24px] font-semibold text-ink">Request a quote</h1>
        <p className="mb-6 mt-1.5 text-[14px] text-ink-body">
          Tell us what you need and the sales team will reply with pricing.
        </p>
        <QuoteForm request={request} />
      </div>
      {/* Same text as the prerendered page (QUOTE_INTRO in scripts/prerender.mjs). */}
      <section className="mx-auto mt-6 max-w-[600px] px-1 text-[14px] leading-relaxed text-ink-body">
        <h2 className="text-[16px] font-semibold text-ink">What to put in your request</h2>
        <p className="mt-1.5">
          List the model numbers and how many of each you need. No model numbers yet? Describe the job instead, say 24 PoE
          cameras in a warehouse or Wi-Fi for a 40-room guesthouse.
        </p>
        <p className="mt-2">Tell us which country the order ships to, so the quote covers delivery to the right place.</p>
        <h2 className="mt-5 text-[16px] font-semibold text-ink">Bulk and project orders</h2>
        <p className="mt-1.5">
          Buying for more than one site, or the same switch by the dozen? Put it all in one request. Bulk quantities are
          priced lower than single units, and one quote is easier to get signed off than five.
        </p>
        <p className="mt-2">
          If your team already runs UniFi, Omada or another controller, say so and ask us to keep the quote within that
          range, so the new kit joins the network you have.
        </p>
      </section>
    </div>
  )
}

export default QuoteRequest
