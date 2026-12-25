import { Check } from "lucide-react"
import { Link } from "react-router-dom"
import { CustomEnquiry } from "@/components/quote/CustomEnquiry"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { DeliveryMap } from "@/components/shop/DeliveryMap"
import { Assurances, FaqList, PageBanner } from "@/components/shop/PageParts"
import { COUNTRY_PAGES, RUIJIE_REYEE_PATH, deliveryFacts, quoteHref, type CountryPage, type CountrySection } from "@/content/countryPages"
import { itemsInCategory } from "@/content/shopItems"
import { displayProductName } from "@/lib/brands"
import { quoteHref as productQuoteHref } from "@/lib/quote"
import { CountryProducts } from "./CountryProducts"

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

/** Three products on white: a row on phones, otherwise the first one large. Each opens its own page. */
const Photos = ({ section }: { section: CountrySection }) => (
  <ul className="grid grid-cols-3 gap-2.5 sm:grid-cols-2 sm:gap-3 md:gap-4">
    {picksOf(section).map(
      (p, i) =>
        p && (
          <li key={p.href} className={i === 0 ? "sm:col-span-2" : ""}>
            <Link to={p.href} state={p.id != null ? { productId: p.id } : undefined} className="group flex h-full flex-col rounded-xl bg-white p-2.5 ring-1 ring-line transition hover:ring-brand-300 sm:rounded-2xl sm:p-4">
              <span className={`relative block ${i === 0 ? "h-[72px] sm:h-[170px] md:h-[210px]" : "h-[72px] sm:h-[90px] md:h-[110px]"}`}>
                <img src={p.image} alt="" width={420} height={210} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
              </span>
              <span className="mt-2 line-clamp-3 text-center text-[12px] sm:mt-3 sm:line-clamp-2 sm:text-[13.5px] leading-snug text-[#3d4a5a] group-hover:text-[#0b6fb3]">{displayProductName(p.name)}</span>
            </Link>
          </li>
        ),
    )}
  </ul>
)

/** One product type across the full width; photos change sides from one section to the next. */
const ProductType = ({ section, flip, country }: { section: CountrySection; flip: boolean; country: string }) => {
  const [[button, href], ...more] = section.links
  return (
    <section aria-label={section.title} className={flip ? "" : "bg-card"}>
      <div className="container mx-auto grid items-center gap-x-16 gap-y-8 px-4 py-10 md:py-16 lg:grid-cols-2">
        <div className={flip ? "lg:order-last" : ""}>
          <h2 className={H2}>{section.title}</h2>
          <div className={`mt-3 max-w-[62ch] space-y-3 ${TEXT}`}>
            {section.text.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
          <dl className="mt-6 max-w-[62ch] space-y-3.5">
            {section.checks.map(([name, text]) => (
              <div key={name} className="flex gap-3">
                <Check size={18} className="mt-[3px] shrink-0 text-link" aria-hidden />
                <div className="text-[15px] leading-[1.6]">
                  <dt className="font-semibold text-ink">{name}</dt>
                  <dd className="text-ink-body">{text}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to={href} className="inline-flex h-12 items-center rounded-lg bg-brand-700 px-4 sm:px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600">
              {button}
            </Link>
            <Link
              to={productQuoteHref("country-page", `${section.title} for ${country}`)}
              className="inline-flex h-12 items-center rounded-lg px-4 sm:px-6 text-[15px] font-semibold text-ink ring-1 ring-inset ring-line transition hover:ring-brand-300"
            >
              Ask for quotation
            </Link>
          </div>
          {more.length > 0 && (
            <p className="mt-4 flex flex-wrap gap-x-6 text-[14.5px]">
              {more.map(([label, to]) => (
                <Link key={to} to={to} className="inline-flex min-h-[40px] items-center font-medium text-link hover:underline">
                  {label}
                </Link>
              ))}
            </p>
          )}
        </div>
        <Photos section={section} />
      </div>
    </section>
  )
}

/**
 * Country page as a shop: banner, one full-width section per product type, the
 * product list, an enquiry for anything not listed, then the buying notes.
 * First render uses no browser-only APIs, so the prerender gives the same HTML.
 */
export const CountryShopBody = ({ page, sections }: { page: CountryPage; sections: CountrySection[] }) => (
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

    {sections.map((s, i) => (
      <ProductType key={s.title} section={s} flip={i % 2 === 1} country={page.country} />
    ))}

    <div className={sections.length % 2 ? "" : "border-t border-line"}>
      <CountryProducts page={page} sections={sections} />
    </div>

    <section id="enquiry" aria-labelledby="enquiry-heading" className="scroll-mt-28 bg-card">
      <div className="container mx-auto px-4 py-10 md:py-16">
        <CustomEnquiry
          title="Want a product that is not listed?"
          text={`We can supply more than you see here. Type the brand and model, or describe what it has to do, and we will check it and reply with pricing and delivery for ${page.country}.`}
        />
      </div>
    </section>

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
        Brands we supply to {page.country}
      </h2>
      <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
        {page.brands.map((b) => (
          <li key={b.name}>
            <h3 className="text-[16.5px] font-semibold text-ink">
              {b.href ? (
                <Link to={b.href} className="text-link hover:underline">
                  {b.name}
                </Link>
              ) : (
                b.name
              )}
            </h3>
            <p className="mt-2 text-[15px] leading-[1.65] text-ink-body">{b.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-9 border-t border-line pt-7">
        <h3 className="text-[16.5px] font-semibold text-ink">{page.ruijie.title}</h3>
        <p className={`mt-2 max-w-[90ch] ${TEXT}`}>
          {page.ruijie.text}{" "}
          <Link to={RUIJIE_REYEE_PATH} className="font-medium text-link hover:underline">
            See the Ruijie Reyee range
          </Link>
        </p>
      </div>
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
  </div>
)
