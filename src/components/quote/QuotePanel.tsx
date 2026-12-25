import { useEffect, useState } from "react"
import { Mail, PhoneCall } from "lucide-react"
import { CONTACT } from "@/components/header/navigation"
import { QuoteForm } from "./QuoteDialog"

const displayPhone = CONTACT.phone.replace(/^\+971(\d)(\d{3})(\d{4})$/, "+971 $1 $2 $3")

interface QuotePanelProps {
  title: string
  /** One or two sentences beside the form. */
  text: string
  /** What to put in the request. */
  points: string[]
  source: string
  productName?: string
}

/**
 * The quote form in the page itself, so a buyer who has read to the end can
 * send a request without opening anything. The form needs the browser (IP
 * country, storage), so the prerender leaves its space empty.
 */
export const QuotePanel = ({ title, text, points, source, productName }: QuotePanelProps) => {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  return (
    <section id="quote-form" aria-labelledby="quote-form-heading" className="container mx-auto scroll-mt-32 px-4 pt-10">
      <div className="grid overflow-hidden rounded-2xl bg-card ring-1 ring-line lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="brand-surface px-5 py-7 md:px-8 md:py-9">
          <h2 id="quote-form-heading" className="text-[22px] font-semibold leading-snug text-white md:text-[26px]">
            {title}
          </h2>
          <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-white/80">{text}</p>
          <p className="mt-6 text-[15px] font-semibold text-white">Helpful to include</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-white/85 marker:text-white/50">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="mt-7 space-y-2 border-t border-white/20 pt-5 text-[14.5px]">
            <p>
              <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2.5 text-white hover:underline">
                <PhoneCall size={17} aria-hidden /> {displayPhone}
              </a>
            </p>
            <p>
              <a href={CONTACT.emailHref} className="inline-flex items-center gap-2.5 text-white hover:underline">
                <Mail size={17} aria-hidden /> {CONTACT.email}
              </a>
            </p>
          </div>
        </div>
        <div className="min-h-[620px] px-5 py-7 md:px-8 md:py-9">
          {ready && <QuoteForm key={productName ?? source} idPrefix="panel" request={{ source, productName }} />}
        </div>
      </div>
    </section>
  )
}
