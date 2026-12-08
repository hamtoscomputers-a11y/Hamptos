import { FileText, Mail, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { CONTACT } from "@/components/header/navigation"
import supportAgent from "@/assets/support-agent.png"

interface TechnicalSupportBannerProps {
  /** Model code or name, so the copy names the product the buyer is on. */
  product?: string
  image?: string
}

const displayPhone = CONTACT.phone.replace(/^\+971(\d)(\d{3})(\d{4})$/, "+971 $1 $2 $3")

/**
 * "Need help?" — one card replacing two sections that said the same thing:
 * the technical-experts banner and the "Get more information" paragraph.
 * Three ways to reach the team side by side, each a single tap: call, email,
 * or the quote popup with the product filled in.
 */
const TechnicalSupportBanner = ({ product, image = supportAgent }: TechnicalSupportBannerProps) => {
  const actions = [
    {
      icon: Phone,
      label: "Call a specialist",
      detail: displayPhone,
      href: CONTACT.phoneHref,
    },
    {
      icon: Mail,
      label: "Email us",
      detail: CONTACT.email,
      href: CONTACT.emailHref,
    },
    {
      icon: FileText,
      label: "Get a quote",
      detail: "Pricing for bulk and projects",
      to: `/get-quote?source=technical-support${product ? `&productName=${encodeURIComponent(product)}` : ""}`,
    },
  ]

  return (
    <section aria-labelledby="need-help-heading" className="container mx-auto px-4 pt-5 md:pt-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-100 via-card to-card ring-1 ring-line">
        <img
          src={image}
          alt=""
          aria-hidden
          loading="lazy"
          className="pointer-events-none absolute bottom-0 right-6 hidden h-[230px] w-auto object-contain xl:block"
        />
        <div className="relative px-5 py-6 md:px-7 md:py-8 xl:pr-[300px]">
          <h2 id="need-help-heading" className="text-[20px] font-semibold leading-snug text-ink md:text-[24px]">
            Need help? Technical experts are available now.
          </h2>
          <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-ink-body">
            {product ? `Questions about the ${product}? ` : ""}Our team can advise on compatibility, licensing, pricing
            and availability, and send the datasheet.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {actions.map(({ icon: Icon, label, detail, href, to }) => {
              const body = (
                <>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
                    <Icon size={18} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-semibold text-ink">{label}</span>
                    <span className="block truncate text-[13px] text-ink-body">{detail}</span>
                  </span>
                </>
              )
              const className =
                "flex items-center gap-3 rounded-xl bg-card px-4 py-3.5 ring-1 ring-line transition hover:ring-brand-300 hover:shadow-sm"
              return (
                <li key={label}>
                  {to ? (
                    <Link to={to} className={className}>
                      {body}
                    </Link>
                  ) : (
                    <a href={href} className={className}>
                      {body}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default TechnicalSupportBanner
