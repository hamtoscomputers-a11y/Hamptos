import { useLocation } from "react-router-dom"
import { QuoteForm } from "@/components/quote/QuoteDialog"

/** Direct visits, shared links and new-tab clicks on /get-quote: same form as the popup. */
const QuoteRequest = () => {
  const searchParams = new URLSearchParams(useLocation().search)
  const request = {
    productName: searchParams.get("productName") || undefined,
    source: searchParams.get("source") || undefined,
  }

  return (
    <div className="bg-canvas px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-[600px] rounded-2xl border border-line bg-card p-6 sm:p-8">
        <h1 className="text-[24px] font-semibold text-ink">Request a quote</h1>
        <p className="mb-6 mt-1.5 text-[14px] text-ink-body">
          Tell us what you need and the sales team will reply with pricing.
        </p>
        <QuoteForm request={request} />
      </div>
    </div>
  )
}

export default QuoteRequest
