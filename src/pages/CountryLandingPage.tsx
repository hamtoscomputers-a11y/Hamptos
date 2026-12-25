import { Link, useLocation } from "react-router-dom"
import Seo, { SITE_URL } from "@/components/Seo"
import { PriceNoteBody } from "@/components/PriceNoteBlock"
import PdpSection from "@/components/products/PdpSection"
import { COUNTRY_PAGES, RUIJIE_REYEE_PATH, deliveryFacts, getCountryPage, quoteHref, type CountryPage } from "@/content/countryPages"

const PROSE = "max-w-[80ch] text-[15.5px] leading-[1.7] text-ink-body"
const LIST = "mt-2 list-disc space-y-1 pl-5 marker:text-ink-grey"
const CTA =
  "inline-flex h-10 items-center rounded-full bg-brand-700 px-5 text-[14px] font-semibold text-white hover:bg-brand-600"

/** Structured data: WebPage serving the country, plus breadcrumbs. No FAQPage (not eligible for rich results). */
export function countryJsonLd(page: CountryPage) {
  const url = `${SITE_URL}/${page.slug}`
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.metaTitle,
      description: page.metaDescription,
      inLanguage: "en",
      about: { "@type": "Thing", name: "Networking equipment" },
      publisher: {
        "@type": "Organization",
        name: "Hamtos Computers Trading LLC",
        url: SITE_URL,
        areaServed: { "@type": "Country", name: page.country },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.country, item: url },
      ],
    },
  ]
}

/**
 * The page body, in the brief's order (Phase 3.2): hero, introduction,
 * products, brands, categories, relevant products, applications, supply,
 * quotation, FAQ, internal links. Plain markup with no browser-only APIs so
 * the prerender renders exactly this.
 */
export const CountryLandingBody = ({ page }: { page: CountryPage }) => {
  const quote = quoteHref(page.country)
  const others = COUNTRY_PAGES.filter((c) => c.slug !== page.slug)
  return (
    <div className="pb-10">
      <section className="container mx-auto px-4 pt-6 md:pt-8">
        <nav aria-label="Breadcrumb" className="text-[13px] text-ink-grey">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>{" "}
          &rsaquo; <span className="text-ink-body">{page.country}</span>
        </nav>
        <div className="mt-4 rounded-2xl bg-card px-5 py-7 ring-1 ring-line md:px-8 md:py-10">
          <h1 className="text-[26px] font-bold leading-tight text-ink md:text-[34px]">{page.h1}</h1>
          <p className={`mt-3 ${PROSE}`}>{page.lead}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to={quote} className={CTA}>
              Request a quotation
            </Link>
            <a
              href="#categories"
              className="inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold text-ink ring-1 ring-line hover:ring-brand-300"
            >
              Browse product categories
            </a>
          </div>
        </div>
      </section>

      <PdpSection id="about" title={`HamtoS Computers in ${page.country}`}>
        <div className={PROSE}>
          {page.intro.map((p, i) => (
            <p key={p.slice(0, 24)} className={i ? "mt-3" : ""}>
              {p}
            </p>
          ))}
        </div>
      </PdpSection>

      <PdpSection id="demand" title={page.demandTitle}>
        <div className={PROSE}>
          {page.demand.map((p, i) => (
            <p key={p.slice(0, 24)} className={i ? "mt-3" : ""}>
              {p}
            </p>
          ))}
        </div>
      </PdpSection>

      <PdpSection id="prices" title={page.priceNote.title}>
        <PriceNoteBody note={page.priceNote} quoteHref={quote} />
      </PdpSection>

      <PdpSection id="brands" title="Featured brands">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {page.brands.map((b) => (
            <li key={b.name} className="rounded-xl p-4 ring-1 ring-line">
              <h3 className="text-[16px] font-semibold text-ink">
                {b.href ? (
                  <Link to={b.href} className="hover:underline">
                    {b.name}
                  </Link>
                ) : (
                  b.name
                )}
              </h3>
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink-body">{b.text}</p>
            </li>
          ))}
        </ul>
      </PdpSection>

      <PdpSection id="categories" title="Product categories">
        <ul className="grid gap-4 sm:grid-cols-2">
          {page.categories.map((c) => (
            <li key={c.label}>
              <Link to={c.href} className="text-[16px] font-semibold text-link hover:underline">
                {c.label}
              </Link>
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink-body">{c.text}</p>
            </li>
          ))}
        </ul>
      </PdpSection>

      <PdpSection id="products" title="Popular products" description="Listed models. Ask for a quotation with price, availability and delivery.">
        <ul className={`${LIST} ${PROSE} sm:columns-2`}>
          {page.products.map(([label, slug]) => (
            <li key={slug}>
              <Link to={`/product/${slug}`} className="text-link hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </PdpSection>

      <PdpSection id="applications" title="Where our equipment is used">
        <ul className="grid gap-4 sm:grid-cols-2">
          {page.applications.map((a) => (
            <li key={a.title}>
              <h3 className="text-[16px] font-semibold text-ink">{a.title}</h3>
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink-body">{a.text}</p>
            </li>
          ))}
        </ul>
      </PdpSection>

      <PdpSection id="supply" title={`Delivery and supply to ${page.country}`}>
        <ul className={`${LIST} ${PROSE}`}>
          {[...deliveryFacts(page.country), ...page.supply].map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </PdpSection>

      <PdpSection id="ruijie-reyee" title={page.ruijie.title}>
        <div className={PROSE}>
          <p>{page.ruijie.text}</p>
          <p className="mt-3">
            <Link to={RUIJIE_REYEE_PATH} className="font-semibold text-link hover:underline">
              See the Ruijie Reyee range
            </Link>
          </p>
        </div>
      </PdpSection>

      <PdpSection id="quote" title="Request a quotation">
        <div className={PROSE}>
          <p>
            Send us your model list, quantities or project drawing and we will reply with pricing and delivery for{" "}
            {page.country}. Bulk and project orders receive volume pricing.
          </p>
          <p className="mt-4">
            <Link to={quote} className={CTA}>
              Request a quotation
            </Link>
          </p>
        </div>
      </PdpSection>

      <PdpSection id="faq" title="Frequently asked questions">
        <dl className={PROSE}>
          {page.faq.map((f, i) => (
            <div key={f.q} className={i ? "mt-5" : ""}>
              <dt className="font-semibold text-ink">{f.q}</dt>
              <dd className="mt-1">{f.a}</dd>
            </div>
          ))}
        </dl>
      </PdpSection>

      <PdpSection id="other-countries" title="Other countries we serve">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {others.map((c) => (
            <li key={c.slug}>
              <Link to={`/${c.slug}`} className="text-link hover:underline">
                Networking equipment for {c.country}
              </Link>
            </li>
          ))}
        </ul>
      </PdpSection>
    </div>
  )
}

/** Route component: the page is picked by its path, so App.tsx needs only the light COUNTRY_INDEX. */
const CountryLandingPage = () => {
  const page = getCountryPage(useLocation().pathname.split("/").filter(Boolean)[0] ?? "")
  if (!page) return null
  return (
    <>
      <Seo title={page.metaTitle} description={page.metaDescription} canonical={`${SITE_URL}/${page.slug}`} jsonLd={countryJsonLd(page)} />
      <CountryLandingBody page={page} />
    </>
  )
}

export default CountryLandingPage
