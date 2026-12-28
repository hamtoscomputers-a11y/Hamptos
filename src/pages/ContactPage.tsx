import { useEffect, useState, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { Mail, MapPin, PhoneCall } from "lucide-react"
import Seo, { SITE_NAME, SITE_URL } from "@/components/Seo"
import { CONTACT } from "@/components/header/navigation"
import { QuoteForm } from "@/components/quote/QuoteDialog"
import { COUNTRY_INDEX } from "@/content/countryIndex"

export const CONTACT_META = {
  title: "Contact HamtoS: Phone, Email and Dubai Shop Address",
  description:
    "Call +971 4 252 8481, email info@hamtos.com or send a quote request to Hamtos Computers. Shop in Bur Dubai, delivery to the UAE and Africa.",
}

const PATH = "/contact"
const displayPhone = CONTACT.phone.replace(/^\+971(\d)(\d{3})(\d{4})$/, "+971 $1 $2 $3")
const MAP_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Hamtos Computers, Gateway Hotel Building, Bur Dubai, Dubai")}`

export function contactJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: `Contact ${SITE_NAME}`,
      url: `${SITE_URL}${PATH}`,
      description: CONTACT_META.description,
      mainEntity: {
        "@type": "Organization",
        name: SITE_NAME,
        legalName: "Hamtos Computers Trading LLC",
        url: `${SITE_URL}/`,
        telephone: CONTACT.phone,
        email: CONTACT.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Shop No. 14, Gateway Hotel Building",
          addressLocality: "Bur Dubai, Dubai",
          addressCountry: "AE",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}${PATH}` },
      ],
    },
  ]
}

const action = "break-words text-[19px] font-semibold text-link hover:underline"

const Way = ({ icon, title, note, children }: { icon: ReactNode; title: string; note: string; children: ReactNode }) => (
  <li className="flex gap-4 py-6 first:pt-0 last:pb-0">
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-accent text-link dark:bg-brand-700/25" aria-hidden>
      {icon}
    </span>
    <div className="min-w-0">
      <h2 className="text-[14px] text-ink-grey">{title}</h2>
      <div className="mt-0.5">{children}</div>
      <p className="mt-1.5 max-w-[46ch] text-[14.5px] leading-relaxed text-ink-body">{note}</p>
    </div>
  </li>
)

/** Phone, email and address beside the quote form. The form needs the browser, so the prerender leaves its space empty. */
export const ContactBody = () => {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  return (
    <div className="bg-canvas pb-14">
      <section className="brand-surface">
        <div className="container mx-auto px-4 py-6 md:py-8">
          <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>{" "}
            &rsaquo; <span className="text-white">Contact</span>
          </nav>
          <h1 className="mt-3 text-[28px] font-bold leading-[1.15] text-white md:text-[38px]">Contact HamtoS</h1>
          <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-white/85">
            Ask for a price, check which model fits or follow up on an order. Call, email, or send the form on this page.
          </p>
        </div>
      </section>

      <div className="container mx-auto grid items-start gap-8 px-4 pt-8 md:pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <div>
          <ul className="divide-y divide-line">
            <Way icon={<PhoneCall size={20} />} title="Phone" note="Dubai landline. Have the model number ready if you know it.">
              <a href={CONTACT.phoneHref} className={action}>
                {displayPhone}
              </a>
            </Way>
            <Way icon={<Mail size={20} />} title="Email" note="Good for long lists. Attach your spreadsheet or tender document.">
              <a href={CONTACT.emailHref} className={action}>
                {CONTACT.email}
              </a>
            </Way>
            <Way icon={<MapPin size={20} />} title="Shop" note="Please call before you visit.">
              <address className="text-[16px] not-italic leading-relaxed text-ink">
                <span className="font-semibold">Hamtos Computers Trading LLC</span>
                <br />
                Shop No. 14, Gateway Hotel Building
                <br />
                Bur Dubai, Dubai, United Arab Emirates
              </address>
              <a href={MAP_HREF} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[32px] items-center text-[14.5px] font-medium text-link hover:underline">
                Open in Google Maps
              </a>
            </Way>
          </ul>

          <div className="mt-8 border-t border-line pt-6">
            <h2 className="text-[17px] font-semibold text-ink">Ordering from Africa?</h2>
            <p className="mt-1.5 max-w-[52ch] text-[14.5px] leading-relaxed text-ink-body">
              We deliver from Dubai. Your country page lists the products and brands we supply there.
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {COUNTRY_INDEX.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/${c.slug}`}
                    className="inline-flex h-10 items-center rounded-full bg-card px-4 text-[14px] text-ink ring-1 ring-inset ring-line transition hover:ring-brand-300"
                  >
                    {c.country}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section aria-labelledby="contact-form-heading" className="min-h-[640px] rounded-2xl bg-card p-5 ring-1 ring-line sm:p-8">
          <h2 id="contact-form-heading" className="text-[22px] font-semibold text-ink">
            Send a quote request
          </h2>
          <p className="mb-6 mt-1.5 text-[14.5px] text-ink-body">Tell us what you need and the country it ships to. We reply by email with pricing.</p>
          {ready && <QuoteForm idPrefix="contact" request={{ source: "contact-page" }} />}
        </section>
      </div>
    </div>
  )
}

const ContactPage = () => (
  <>
    <Seo title={CONTACT_META.title} description={CONTACT_META.description} canonical={`${SITE_URL}${PATH}`} jsonLd={contactJsonLd()} />
    <ContactBody />
  </>
)

export default ContactPage
