import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { CheckCircle2, Loader2, PhoneCall } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { sendContactQuote } from "@/api/services/websiteService"
import { CONTACT } from "@/components/header/navigation"

interface QuoteRequest {
  /** The product the quote is for, when opened from a product. */
  productName?: string
  /** Where on the site the request started, sent along for the sales team. */
  source?: string
}

interface QuoteContextValue {
  openQuote: (request?: QuoteRequest) => void
}

const QuoteContext = createContext<QuoteContextValue>({ openQuote: () => undefined })

/** Opens the quote popup from anywhere. */
export const useQuote = () => useContext(QuoteContext)

const QUOTE_PATH = "/get-quote"

/** Readable labels for the `source` values the old links carry. */
const SOURCE_LABELS: Record<string, string> = {
  "ask-for-product": "Product page",
  "technical-support": "Technical support banner",
  "shipping-estimate": "Shipping estimate",
  "talk-to-experts": "Talk to our experts",
  "live-chat": "Live chat link",
}

const emptyForm = { first_name: "", last_name: "", email: "", phone: "", company: "", quantity: "", message: "" }

const field =
  "h-11 w-full rounded-lg border border-line bg-canvas px-3.5 text-[15px] text-ink placeholder:text-ink-grey focus:border-brand-300 focus:outline-none focus:ring-1 focus:ring-brand-300"
const label = "mb-1.5 block text-[13px] font-medium text-ink-body"

const QuoteForm = ({ request, onDone }: { request: QuoteRequest; onDone: () => void }) => {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  const set = (key: keyof typeof emptyForm) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus("sending")

    // The contact endpoint takes a name, an email and one free-text field, so
    // the extra details ride in the description, one per line, for the team.
    const lines = [
      request.productName && `Product: ${request.productName}`,
      form.quantity && `Quantity: ${form.quantity}`,
      form.company && `Company: ${form.company}`,
      form.phone && `Phone: ${form.phone}`,
      request.source && `Sent from: ${SOURCE_LABELS[request.source] ?? request.source}`,
      form.message && `\n${form.message}`,
    ].filter(Boolean)

    try {
      await sendContactQuote({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim(),
        description: lines.join("\n") || "Quote request",
      })
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  if (status === "sent") {
    return (
      <div className="py-6 text-center" role="status">
        <CheckCircle2 size={40} className="mx-auto text-success-dark" aria-hidden />
        <p className="mt-3 text-[18px] font-semibold text-ink">Quote request sent</p>
        <p className="mx-auto mt-1.5 max-w-sm text-[14px] text-ink-body">
          The sales team will reply to {form.email || "your email"} with pricing.
        </p>
        <button
          type="button"
          onClick={onDone}
          className="mt-6 h-10 rounded-lg bg-brand-700 px-6 text-[14px] font-semibold text-white hover:bg-brand-600"
        >
          Done
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {request.productName && (
        <div className="rounded-lg bg-raised px-3.5 py-3">
          <p className="text-[12px] text-ink-grey">Product</p>
          <p className="mt-0.5 text-[14px] font-medium leading-snug text-ink">{request.productName}</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-first" className={label}>
            First name
          </label>
          <input id="quote-first" required autoComplete="given-name" value={form.first_name} onChange={set("first_name")} className={field} />
        </div>
        <div>
          <label htmlFor="quote-last" className={label}>
            Last name
          </label>
          <input id="quote-last" required autoComplete="family-name" value={form.last_name} onChange={set("last_name")} className={field} />
        </div>
        <div>
          <label htmlFor="quote-email" className={label}>
            Work email
          </label>
          <input id="quote-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={field} />
        </div>
        <div>
          <label htmlFor="quote-phone" className={label}>
            Phone <span className="text-ink-grey">(optional)</span>
          </label>
          <input id="quote-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} className={field} />
        </div>
        <div>
          <label htmlFor="quote-company" className={label}>
            Company <span className="text-ink-grey">(optional)</span>
          </label>
          <input id="quote-company" autoComplete="organization" value={form.company} onChange={set("company")} className={field} />
        </div>
        <div>
          <label htmlFor="quote-qty" className={label}>
            Quantity <span className="text-ink-grey">(optional)</span>
          </label>
          <input id="quote-qty" inputMode="numeric" value={form.quantity} onChange={set("quantity")} className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="quote-message" className={label}>
          {request.productName ? "Anything else we should know?" : "What do you need?"}
        </label>
        <textarea
          id="quote-message"
          rows={4}
          required={!request.productName}
          value={form.message}
          onChange={set("message")}
          placeholder={request.productName ? "Delivery location, deadline, accessories…" : "Model numbers and quantities, or describe the project"}
          className={`${field} h-auto py-3`}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-3.5 py-2.5 text-[14px] text-red-700 dark:text-red-300">
          The request didn’t go through. Check your connection and send it again, or call {CONTACT.phone}.
        </p>
      )}

      <div className="flex flex-col-reverse items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 text-[14px] text-ink-body hover:text-ink">
          <PhoneCall size={15} aria-hidden />
          Or call {CONTACT.phone}
        </a>
        <button
          type="submit"
          disabled={status === "sending"}
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-700 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
        >
          {status === "sending" && <Loader2 size={16} className="animate-spin" aria-hidden />}
          {status === "sending" ? "Sending…" : "Send quote request"}
        </button>
      </div>
    </form>
  )
}

/**
 * Site-wide quote popup.
 *
 * Every "get a quote" link on the site points at /get-quote (product pages,
 * cards, banners, header), so instead of rewiring each one, a capture-phase
 * listener turns any plain click on such a link into this popup. The page
 * still exists for direct visits, shared links, crawlers and new-tab clicks,
 * which are let through untouched.
 */
export const QuoteProvider = ({ children }: { children: React.ReactNode }) => {
  const [request, setRequest] = useState<QuoteRequest | null>(null)
  // Bumped on every open, so a second request starts on an empty form.
  const [formKey, setFormKey] = useState(0)

  const openQuote = useCallback((next: QuoteRequest = {}) => {
    setRequest(next)
    setFormKey((key) => key + 1)
  }, [])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!anchor || anchor.target === "_blank") return
      const url = new URL(anchor.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== QUOTE_PATH) return
      if (window.location.pathname === QUOTE_PATH) return

      event.preventDefault()
      event.stopPropagation()
      openQuote({
        productName: url.searchParams.get("productName") || undefined,
        source: url.searchParams.get("source") || undefined,
      })
    }
    // Capture phase on the document runs before React's own listener on the
    // root, so the router never sees the click and the page stays put.
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [openQuote])

  const value = useMemo(() => ({ openQuote }), [openQuote])

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <Dialog open={request !== null} onOpenChange={(open) => !open && setRequest(null)}>
        <DialogContent className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-[600px] overflow-y-auto rounded-2xl border-line bg-card p-6 sm:p-7">
          <DialogHeader className="text-left">
            <DialogTitle className="text-[22px] font-semibold text-ink">Request a quote</DialogTitle>
            <DialogDescription className="text-[14px] text-ink-body">
              Tell us what you need and the sales team will reply with pricing.
            </DialogDescription>
          </DialogHeader>
          {request && <QuoteForm key={formKey} request={request} onDone={() => setRequest(null)} />}
        </DialogContent>
      </Dialog>
    </QuoteContext.Provider>
  )
}
