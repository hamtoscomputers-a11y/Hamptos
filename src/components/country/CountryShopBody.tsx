import { Check } from "lucide-react"
import { Link } from "react-router-dom"
import { CustomEnquiry } from "@/components/quote/CustomEnquiry"
import { MobileQuoteBar } from "@/components/quote/MobileQuoteBar"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { DeliveryMap } from "@/components/shop/DeliveryMap"
import { Assurances, FaqList, PageBanner } from "@/components/shop/PageParts"
import { TypeSection } from "@/components/shop/TypeSection"
import { COUNTRY_PAGES, deliveryFacts, quoteHref, type CountryPage, type CountrySection } from "@/content/countryPages"
import { itemsInCategory } from "@/content/shopItems"
import { quoteHref as productQuoteHref } from "@/lib/quote"
import { CountryProducts } from "./CountryProducts"
import { CountryRanges } from "./CountryRanges"

const H2 = "text-[24px] font-semibold leading-tight text-ink md:text-[30px]"
const TEXT = "text-[15.5px] leading-[1.7] text-ink-body"

/** The three products pictured for a section. A path that is no longer listed fails the build, not the page. */
const picksOf = (section: CountrySection) => {
  const items = section.cats.flatMap(itemsInCategory)
  return section.picks.map((href) => {
    const item = items.find((i) => i.href === href)
    if (!item && import.meta.env.SSR) throw new Error(`Country section "${section.title}": ${href} is not in ${section.cats.join(", ")}`)
    return item
  })
}

/** One product type of the country page. */
const ProductType = ({ section, flip, country }: { section: CountrySection; flip: boolean; country: string }) => {
  const [[label, to], ...more] = section.links
  return (
    <TypeSection
      title={section.title}
      text={section.text}
      checks={section.checks}
      photos={picksOf(section).flatMap((p) => (p ? [p] : []))}
      flip={flip}
      button={{ label, to }}
      quote={productQuoteHref("country-page", `${section.title} for ${country}`)}
      more={more.map(([label, to]) => ({ label, to }))}
    />
  )
}

/**
 * Country page as a shop: banner, the four promoted brands, one full-width
 * section per product type, the product list, an enquiry for anything not listed, then the buying notes.
 * First render uses no browser-only APIs, so the prerender gives the same HTML.
 */
export const CountryShopBody = ({ page }: { page: CountryPage }) => (
  <div>
    <PageBanner
      crumbs={[{ name: "Home", to: "/" }, { name: page.country }]}
      title={page.h1}
      quote={quoteHref(page.country)}
      more={{ label: "See popular products", href: "#products" }}
      aside={<DeliveryMap active={page.slug} className="-my-4 w-[340px]" />}
    >
      <p>{page.lead}</p>
    </PageBanner>
    <Assurances />
    <CountryRanges page={page} />

    {page.sections.map((s, i) => (
      <ProductType key={s.title} section={s} flip={i % 2 === 1} country={page.country} />
    ))}

    <div className={page.sections.length % 2 ? "" : "border-t border-line"}>
      <CountryProducts page={page} />
    </div>

    <CustomEnquiry place={page.country} delivery={`Delivery to ${page.country} in 2–6 business days`} />

    <section aria-label={`Buying in ${page.country}`} className="container mx-auto grid gap-x-16 gap-y-10 px-4 py-10 md:py-16 lg:grid-cols-2">
      {[
        { title: page.demandTitle, text: page.demand },
        { title: page.priceNote.title, text: page.priceNote.text },
      ].map((b) => (
        <div key={b.title}>
          <h2 className="text-[22px] font-semibold leading-snug text-ink">{b.title}</h2>
          <div className={`mt-3 space-y-3 ${TEXT}`}>
            {b.text.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
        </div>
      ))}
    </section>

    <section aria-labelledby="uses-heading" className="bg-card">
      <div className="container mx-auto px-4 py-10 md:py-16">
        <h2 id="uses-heading" className={H2}>
          Where our equipment is used
        </h2>
        <dl className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {page.applications.map((a) => (
            <div key={a.title}>
              <dt className="text-[16.5px] font-semibold leading-snug text-ink">{a.title}</dt>
              <dd className="mt-2 text-[15px] leading-[1.65] text-ink-body">{a.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section aria-labelledby="brands-heading" className="container mx-auto px-4 py-10 md:py-16">
      <h2 id="brands-heading" className={H2}>
        Other brands we supply to {page.country}
      </h2>
      <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {page.otherBrands.map((b) => (
          <li key={b.name}>
            <h3 className="text-[16.5px] font-semibold text-ink">
              <Link to={b.href} className="text-link hover:underline">
                  {b.name}
                </Link>
            </h3>
            <p className="mt-2 text-[15px] leading-[1.65] text-ink-body">{b.text}</p>
          </li>
        ))}
      </ul>
    </section>

    <section aria-label={`Delivery to ${page.country}`} className="bg-card">
      <div className="container mx-auto grid gap-x-16 gap-y-10 px-4 py-10 md:py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-[22px] font-semibold leading-snug text-ink">Delivery and supply to {page.country}</h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-ink-body">
            {[...deliveryFacts(page.country), ...page.supply].map((s) => (
              <li key={s} className="flex gap-3">
                <Check size={18} className="mt-[3px] shrink-0 text-link" aria-hidden />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[22px] font-semibold leading-snug text-ink">HamtoS Computers in {page.country}</h2>
          <div className={`mt-4 space-y-3 ${TEXT}`}>
            {page.intro.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="faq-heading" className="container mx-auto px-4 pt-12 md:pt-16">
      <h2 id="faq-heading" className={`${H2} mb-5`}>
        Frequently asked questions
      </h2>
      <FaqList items={page.faq} />
    </section>

    <QuotePanel
      source="country-panel"
      title={`Get a price for ${page.country}`}
      text={`Send us your model list, quantities or project drawing and we will reply with pricing and delivery for ${page.country}. Bulk and project orders receive volume pricing.`}
      points={["Model numbers and quantities, if you have them", "What you need to connect, if you do not", `The city in ${page.country} we should deliver to`]}
    />

    <nav aria-label="Other countries we serve" className="container mx-auto flex flex-wrap items-center gap-x-6 px-4 py-10 text-[15px]">
      <span className="font-semibold text-ink">Other countries we serve</span>
      {COUNTRY_PAGES.filter((c) => c.slug !== page.slug).map((c) => (
        <Link key={c.slug} to={`/${c.slug}`} className="inline-flex min-h-[44px] items-center text-link hover:underline">
          {c.country}
        </Link>
      ))}
    </nav>
    <MobileQuoteBar href={quoteHref(page.country)} />
  </div>
)
