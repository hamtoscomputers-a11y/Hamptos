import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { CheckCircle2, Loader2, PhoneCall } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { sendContactQuote } from "@/api/services/websiteService"
import { CONTACT } from "@/components/header/navigation"
import { DIAL_COUNTRIES, PRIORITY_COUNT, findDialCountry } from "./countryCodes"
import { useVisitorCountry } from "./useVisitorCountry"
import { readQuoteParams } from "@/lib/quote"
import { clearQuoteList } from "@/lib/quoteList"
import { trackQuote } from "@/lib/analytics"

export interface QuoteRequest {
  /** The product the quote is for, when opened from a product. */
  productName?: string
  /** Quantity chosen on the product page, copied into the notes. */
  quantity?: string
  /** Text the notes open with, when the visitor has already written what they need. */
  notes?: string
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
  "quote-list": "Quote list (several products)",
  "product-panel": "Form on the product page",
  "category-panel": "Form on a category page",
  "listing-panel": "Form on the product listing",
  "brand-panel": "Form on a brand page",
  "country-panel": "Form on a country page",
  "country-page": "Country page",
  "country-range": "Product on a country page",
  "country-brand": "Brand section on a country page",
  partners: "Partners page",
  "brand-page": "Brand page",
  "category-page": "Category page",
  about: "About page",
  "partners-panel": "Form on the Partners page",
  "blog-panel": "Form on a blog article",
  "contact-page": "Form on the Contact page",
  "custom-enquiry": "Enquiry for a product not on the site",
  "country-no-match": "Search with no match (country page)",
  "category-help": "Asked for a recommendation (category page)",
  "listing-help": "Asked for a recommendation (product listing)",
  "category-no-match": "Search with no match (category page)",
  "listing-no-match": "Search with no match (product listing)",
  "product-not-found": "Product page that did not load",
}

/** Buttons that ask about a whole range ("TP-Link products"), not one model. */
const RANGE_SOURCES = new Set(["partners", "country-page", "country-brand", "brand-page", "category-page", "about"])
const isRange = ({ productName, source, notes }: QuoteRequest) =>
  !notes && !!productName && !productName.includes("\n") && RANGE_SOURCES.has(source ?? "")

const emptyForm = { full_name: "", phone: "", email: "", whatsapp: "", notes: "" }

const field =
  "h-11 w-full rounded-lg border border-line bg-canvas px-3.5 text-[15px] text-ink placeholder:text-ink-grey focus:border-brand-300 focus:outline-none focus:ring-1 focus:ring-brand-300"
const label = "mb-1.5 block text-[13px] font-medium text-ink-body"

/** Country-code dropdown: shows "+254 KE", lists priority markets first. */
const DialSelect = ({ id, value, onChange, labelText }: { id: string; value: string; onChange: (iso: string) => void; labelText: string }) => (
  <select
    id={id}
    aria-label={labelText}
    value={value}
    onChange={(event) => onChange(event.target.value)}
    className={`${field.replace("w-full", "w-[120px]")} shrink-0 px-2.5`}
  >
    {DIAL_COUNTRIES.slice(0, PRIORITY_COUNT).map((country) => (
      <option key={country.iso} value={country.iso} title={country.name}>
        {`+${country.dial} ${country.iso}`}
      </option>
    ))}
    <option disabled value="">
      ──────
    </option>
    {DIAL_COUNTRIES.slice(PRIORITY_COUNT).map((country) => (
      <option key={country.iso} value={country.iso} title={country.name}>
        {`+${country.dial} ${country.name}`}
      </option>
    ))}
  </select>
)

/** "+254 712 345 678" from a picked country and whatever the visitor typed. */
const fullNumber = (iso: string, typed: string) => {
  const raw = typed.trim()
  if (!raw) return ""
  if (raw.startsWith("+")) return raw
  const country = findDialCountry(iso)
  return `+${country?.dial ?? ""} ${raw.replace(/^0+/, "")}`
}

/**
 * Notes the form opens with: one line per product when several were picked,
 * and the questions sales would have to ask when only a range was.
 */
const startingNotes = (request: QuoteRequest) => {
  const { productName, quantity, notes } = request
  if (notes) return notes
  if (isRange(request)) return `${productName}\nModels or type of device: \nHow many of each: \nDelivery city: `
  const names = productName?.split("\n").filter(Boolean) ?? []
  if (names.length > 1) return names.map((name) => `${name} - quantity: `).join("\n")
  return names.length ? `Product: ${names[0]}\nQuantity: ${quantity ?? ""}` : ""
}

export const QuoteForm = ({
  request,
  onDone,
  idPrefix = "quote",
}: {
  request: QuoteRequest
  onDone?: () => void
  /** Field id prefix, so the form in the page and the popup never share an id. */
  idPrefix?: string
}) => {
  const visitorIso = useVisitorCountry()
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    notes: startingNotes(request),
  }))
  // Follow the IP country until the visitor picks one themselves.
  const [phoneIso, setPhoneIso] = useState<string | null>(null)
  const [whatsappIso, setWhatsappIso] = useState<string | null>(null)
  const phoneCountry = phoneIso ?? visitorIso
  const whatsappCountry = whatsappIso ?? phoneCountry
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  const set = (key: keyof typeof emptyForm) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus("sending")

    // The contact endpoint (emailed to the sales inbox) takes a first name, a
    // last name, an email and one free-text field, so the extra details ride
    // in the description, one per line, for the team.
    const name = form.full_name.trim().replace(/\s+/g, " ")
    const [first, ...others] = name.split(" ")
    const country = findDialCountry(phoneCountry)
    const lines = [
      `Full name: ${name}`,
      `Phone: ${fullNumber(phoneCountry, form.phone)}`,
      form.whatsapp.trim() && `WhatsApp: ${fullNumber(whatsappCountry, form.whatsapp)}`,
      country && `Country (from phone code): ${country.name}`,
      request.productName && (request.productName.includes("\n") ? `Products:\n${request.productName}` : `${request.source === "custom-enquiry" ? "Product asked for" : "Product page"}: ${request.productName}`),
      request.source && `Sent from: ${SOURCE_LABELS[request.source] ?? request.source}`,
      `\nNotes:\n${form.notes.trim()}`,
    ].filter(Boolean)

    try {
      await sendContactQuote({
        first_name: first,
        // The endpoint needs a last name; a one-word name sends "-".
        last_name: others.join(" ") || "-",
        email: form.email.trim(),
        description: lines.join("\n"),
      })
      setStatus("sent")
      trackQuote("generate_lead", request.source)
      if (request.source === "quote-list") clearQuoteList()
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
        {onDone && (
          <button
            type="button"
            onClick={onDone}
            className="mt-6 h-10 rounded-lg bg-brand-700 px-6 text-[14px] font-semibold text-white hover:bg-brand-600"
          >
            Done
          </button>
        )}
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {request.productName && (
        <div className="rounded-lg bg-raised px-3.5 py-3">
          <p className="text-[12.5px] text-ink-grey">{request.productName.includes("\n") ? "Products" : "Product"}</p>
          {request.productName.split("\n").map((name) => (
            <p key={name} className="mt-0.5 text-[14px] font-medium leading-snug text-ink">
              {name}
            </p>
          ))}
        </div>
      )}

      <div>
        <label htmlFor={`${idPrefix}-name`} className={label}>
          Full name
        </label>
        <input id={`${idPrefix}-name`} required autoComplete="name" value={form.full_name} onChange={set("full_name")} className={field} />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-phone`} className={label}>
          Phone number
        </label>
        <div className="flex gap-2">
          <DialSelect id={`${idPrefix}-phone-code`} labelText="Phone country code" value={phoneCountry} onChange={setPhoneIso} />
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            required
            autoComplete="tel-national"
            inputMode="tel"
            pattern="[0-9+()\-\s]{6,20}"
            title="Digits only, for example 712 345 678"
            value={form.phone}
            onChange={set("phone")}
            className={`${field} min-w-0 flex-1`}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-email`} className={label}>
          Email
        </label>
        <input id={`${idPrefix}-email`} type="email" required autoComplete="email" value={form.email} onChange={set("email")} className={field} />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-whatsapp`} className={label}>
          WhatsApp number <span className="text-ink-grey">(optional)</span>
        </label>
        <div className="flex gap-2">
          <DialSelect id={`${idPrefix}-whatsapp-code`} labelText="WhatsApp country code" value={whatsappCountry} onChange={setWhatsappIso} />
          <input
            id={`${idPrefix}-whatsapp`}
            type="tel"
            inputMode="tel"
            pattern="[0-9+()\-\s]{6,20}"
            title="Digits only, for example 712 345 678"
            value={form.whatsapp}
            onChange={set("whatsapp")}
            className={`${field} min-w-0 flex-1`}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-notes`} className={label}>
          Notes: which product do you need?
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          rows={isRange(request) ? 5 : 4}
          required
          value={form.notes}
          onChange={set("notes")}
          placeholder="Model numbers and quantities, delivery location, or describe the project"
          aria-describedby={isRange(request) ? `${idPrefix}-notes-help` : undefined}
          className={`${field} h-auto py-3`}
        />
        {isRange(request) && (
          <p id={`${idPrefix}-notes-help`} className="mt-1.5 text-[13px] leading-snug text-ink-grey">
            No model numbers? Write how many rooms, desks or cameras you have and we will suggest models.
          </p>
        )}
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
    trackQuote("quote_open", next.source)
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
      openQuote(readQuoteParams(url))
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
