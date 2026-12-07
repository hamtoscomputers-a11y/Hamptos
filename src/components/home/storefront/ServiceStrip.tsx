import { Banknote, FileText, PhoneCall, Truck, type LucideIcon } from "lucide-react"
import { Link } from "react-router-dom"
import { CONTACT, SHIPPING_NOTICE } from "@/components/header/navigation"

interface ServiceItem {
  icon: LucideIcon
  title: string
  detail: string
  href?: string
}

/**
 * Formats the stored E.164 number for reading: +971 4 252 8481.
 * Kept local rather than stored twice, so the dialled number stays the one
 * source of truth in `CONTACT`.
 */
const displayPhone = CONTACT.phone.replace(/^\+971(\d)(\d{3})(\d{4})$/, "+971 $1 $2 $3")

/**
 * Only promises the site already makes elsewhere: the header's shipping
 * notice, Cash On Delivery at checkout, the quote form, and the phone line.
 * Nothing here is new marketing copy — add a claim only once the business has
 * confirmed it.
 */
const SERVICES: ServiceItem[] = [
  { icon: Truck, title: SHIPPING_NOTICE.replace("United Arab Emirates", "the UAE"), detail: "Delivered by DHL, FedEx and UPS" },
  { icon: Banknote, title: "Cash on delivery", detail: "Pay when your order arrives" },
  { icon: FileText, title: "Business quotes", detail: "Project and bulk pricing", href: "/get-quote" },
  { icon: PhoneCall, title: "Talk to a specialist", detail: displayPhone, href: CONTACT.phoneHref },
]

/** The reassurance bar under the hero, as marketplace homepages carry. */
const ServiceStrip = () => (
  <section aria-label="Why buy from Hamtos" className="bg-white pt-4">
    <div className="container mx-auto px-4">
      <ul className="grid grid-cols-2 divide-surface-muted rounded-xl border border-surface-muted lg:grid-cols-4 lg:divide-x">
        {SERVICES.map(({ icon: Icon, title, detail, href }) => {
          const body = (
            <>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-tint-blue text-brand-700">
                <Icon size={20} strokeWidth={1.75} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold leading-tight text-ink-title sm:text-[14px]">{title}</span>
                <span className="mt-0.5 hidden text-[13px] text-ink-muted sm:block">{detail}</span>
              </span>
            </>
          )
          const frame = "flex items-center gap-3 px-3 py-3 sm:px-5 sm:py-4"
          const linked = `${frame} rounded-xl transition-colors hover:bg-surface-tint-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-700`
          return (
            <li key={title} className="min-w-0">
              {href?.startsWith("/") ? (
                <Link to={href} className={linked}>
                  {body}
                </Link>
              ) : href ? (
                <a href={href} className={linked}>
                  {body}
                </a>
              ) : (
                <div className={frame}>{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  </section>
)

export default ServiceStrip
