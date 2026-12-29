import { Link } from "react-router-dom"
import Seo, { SITE_NAME, SITE_URL } from "@/components/Seo"
import { CONTACT } from "@/components/header/navigation"
import { DeliveryMap } from "@/components/shop/DeliveryMap"
import { Assurances, PageBanner } from "@/components/shop/PageParts"
import { COUNTRY_INDEX } from "@/content/countryIndex"
import { quoteHref } from "@/lib/quote"

export const ABOUT_META = {
  title: "About HamtoS: Networking Equipment Supplier in Dubai",
  description:
    "Hamtos Computers Trading LLC sells switches, routers, Wi-Fi and IP phones from a shop in Bur Dubai, with delivery to the UAE and six African countries.",
}

const PATH = "/about"
const displayPhone = CONTACT.phone.replace(/^\+971(\d)(\d{3})(\d{4})$/, "+971 $1 $2 $3")

/** Same nine brands as the Partners page. */
const BRANDS = [
  ["TP-Link", "tp-link"],
  ["Ubiquiti", "ubiquiti"],
  ["MikroTik", "mikrotik"],
  ["Huawei", "huawei"],
  ["D-Link", "d-link"],
  ["Grandstream", "grandstream"],
  ["Ruijie Reyee", "ruijie-reyee"],
  ["Hikvision", "hikvision"],
  ["Dahua", "dahua"],
]

const RANGE = [
  { name: "Switches", href: "/category/network-switches", text: "Unmanaged, smart, managed and PoE switches, from small desktop units to fiber core switches." },
  { name: "Routers and firewalls", href: "/category/routers-firewalls", text: "Gateways, 4G and 5G routers and firewalls for one office or several branches." },
  { name: "Wireless", href: "/category/wireless", text: "Indoor and outdoor access points, controllers and bridges that link two buildings." },
  { name: "IP telephony", href: "/category/ip-telephony", text: "IP phones, IP PBX units and VoIP gateways." },
  { name: "Cameras", href: "/category/smart-home-security", text: "Security cameras and smart home devices." },
  { name: "Accessories", href: "/category/networking-accessories", text: "SFP modules, PoE injectors and other small parts a job needs." },
]

const STEPS = [
  { title: "Send your list", text: "Model numbers and quantities are enough. If you don't have models yet, tell us about the site: how many people, how many cameras, how far the cables run." },
  { title: "We reply with a price", text: "The quotation comes by email. One list can mix brands, and larger quantities get a lower price." },
  { title: "Pay, then we ship", text: "We start on an order once it is paid in full. Delivery to our six African markets takes 2-6 business days." },
]

// Each answer is what our terms and returns policy already say.
const TERMS = [
  { title: "Warranty", text: "Your warranty is the manufacturer's. It differs by brand and model, and we don't add one of our own unless we say so on your quotation." },
  { title: "Customs duty", text: "Outside the UAE, import duty, taxes and clearance fees are paid by the buyer. Check the rate before you order." },
  { title: "Returns", text: "You have 7 days from delivery to ask for a return if the box is unopened. Report a damaged or wrong item within 48 hours, with photos." },
]

export function aboutJsonLd() {
  const url = `${SITE_URL}${PATH}`
  return [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About ${SITE_NAME}`,
      url,
      description: ABOUT_META.description,
      inLanguage: "en",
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
        areaServed: ["United Arab Emirates", ...COUNTRY_INDEX.map((c) => c.country)].map((name) => ({ "@type": "Country", name })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "About", item: url },
      ],
    },
  ]
}

const H2 = "text-[22px] font-semibold text-ink"
const TEXT = "text-[15px] leading-[1.7] text-ink-body"
const PILL = "inline-flex h-10 items-center rounded-full bg-card px-4 text-[14px] text-ink ring-1 ring-inset ring-line transition hover:ring-brand-300"
const LINK = "font-medium text-link hover:underline"

const Pills = ({ items }: { items: { name: string; to: string }[] }) => (
  <ul className="mt-4 flex flex-wrap gap-2">
    {items.map(({ name, to }) => (
      <li key={to}>
        <Link to={to} className={PILL}>
          {name}
        </Link>
      </li>
    ))}
  </ul>
)

export const AboutBody = () => (
  <div className="bg-canvas pb-14">
    <PageBanner
      crumbs={[{ name: "Home", to: "/" }, { name: "About" }]}
      title="About HamtoS"
      quote={quoteHref("about", "Networking equipment")}
      more={{ label: "Contact us", href: "/contact" }}
      aside={<DeliveryMap className="-my-4 w-[360px]" />}
    >
      <p>
        We sell networking and IT equipment from a shop in Bur Dubai. Our customers are installers, resellers and IT teams in the
        UAE, Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda.
      </p>
      <p>HamtoS is short for Hamtos Computers Trading LLC, the registered company behind this site.</p>
    </PageBanner>
    <Assurances />

    <div className="container mx-auto space-y-12 px-4 pt-7 md:space-y-14">
      <section aria-labelledby="about-range">
        <h2 id="about-range" className={H2}>
          What we sell
        </h2>
        <dl className="mt-4 grid gap-x-10 border-t border-line md:grid-cols-2">
          {RANGE.map(({ name, href, text }) => (
            <div key={href} className="border-b border-line py-4">
              <dt>
                <Link to={href} className="inline-flex min-h-[32px] items-center text-[16px] font-semibold text-link hover:underline">
                  {name}
                </Link>
              </dt>
              <dd className={`max-w-[60ch] ${TEXT}`}>{text}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-4 max-w-[72ch] ${TEXT}`}>
          The site doesn't show everything we can get. If a model is missing,{" "}
          <Link to={quoteHref("about", "Product not listed")} className={LINK}>
            ask us for it
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="about-brands">
        <h2 id="about-brands" className={H2}>
          Brands
        </h2>
        <p className={`mt-1.5 max-w-[72ch] ${TEXT}`}>
          HamtoS is an authorized partner for all nine brands below. The{" "}
          <Link to="/partners" className={LINK}>
            partners page
          </Link>{" "}
          lists the product lines we carry from each.
        </p>
        <Pills items={BRANDS.map(([name, slug]) => ({ name, to: `/brand/${slug}` }))} />
      </section>

      <section aria-labelledby="about-order">
        <h2 id="about-order" className={H2}>
          How ordering works
        </h2>
        <p className={`mt-1.5 max-w-[72ch] ${TEXT}`}>There is no cart on this site. Every order starts with a quotation.</p>
        <ol className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {STEPS.map(({ title, text }, i) => (
            <li key={title} className="border-t-2 border-brand-300 pt-4">
              <h3 className="text-[16.5px] font-semibold text-ink">
                {i + 1}. {title}
              </h3>
              <p className={`mt-1.5 max-w-[52ch] ${TEXT}`}>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="about-countries">
        <h2 id="about-countries" className={H2}>
          Where we deliver
        </h2>
        <p className={`mt-1.5 max-w-[72ch] ${TEXT}`}>
          Orders leave from Dubai. We deliver in the UAE and to these six countries, and each has a page with the brands and models
          buyers there ask for.
        </p>
        <Pills items={COUNTRY_INDEX.map((c) => ({ name: c.country, to: `/${c.slug}` }))} />
      </section>

      <section aria-labelledby="about-terms">
        <h2 id="about-terms" className={H2}>
          Before you order
        </h2>
        <div className="mt-4 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {TERMS.map(({ title, text }) => (
            <div key={title}>
              <h3 className="text-[16.5px] font-semibold text-ink">{title}</h3>
              <p className={`mt-1.5 max-w-[52ch] ${TEXT}`}>{text}</p>
            </div>
          ))}
        </div>
        <p className={`mt-4 ${TEXT}`}>
          Full text:{" "}
          <Link to="/terms-and-conditions" className={LINK}>
            terms and conditions
          </Link>
          ,{" "}
          <Link to="/returns-and-refund-policy" className={LINK}>
            returns and refunds
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="about-company" className="rounded-2xl bg-card p-5 ring-1 ring-line sm:p-8">
        <h2 id="about-company" className={H2}>
          Company details
        </h2>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-x-12 gap-y-5">
          <address className="text-[15px] not-italic leading-[1.7] text-ink-body">
            <span className="font-semibold text-ink">Hamtos Computers Trading LLC</span>
            <br />
            Shop No. 14, Gateway Hotel Building
            <br />
            Bur Dubai, Dubai, United Arab Emirates
          </address>
          <p className="text-[15px] leading-[1.7]">
            <a href={CONTACT.phoneHref} className={`inline-flex min-h-[32px] items-center ${LINK}`}>
              {displayPhone}
            </a>
            <br />
            <a href={CONTACT.emailHref} className={`inline-flex min-h-[32px] items-center ${LINK}`}>
              {CONTACT.email}
            </a>
          </p>
          <Link to="/contact" className="inline-flex h-11 items-center rounded-lg bg-brand-700 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600">
            Contact us
          </Link>
        </div>
      </section>
    </div>
  </div>
)

const AboutPage = () => (
  <>
    <Seo title={ABOUT_META.title} description={ABOUT_META.description} canonical={`${SITE_URL}${PATH}`} jsonLd={aboutJsonLd()} />
    <AboutBody />
  </>
)

export default AboutPage
