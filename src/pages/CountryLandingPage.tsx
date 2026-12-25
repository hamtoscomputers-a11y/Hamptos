import { Check } from "lucide-react"
import { Link, useLocation } from "react-router-dom"
import Seo, { SITE_URL } from "@/components/Seo"
import { PriceNoteCard } from "@/components/PriceNoteBlock"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { CountryShopBody } from "@/components/country/CountryShopBody"
import { ShopCard } from "@/components/ShopCard"
import { DeliveryMap } from "@/components/shop/DeliveryMap"
import { Assurances, FaqList, PageBanner, PhotoTile } from "@/components/shop/PageParts"
import { CATEGORY_PRODUCTS, brandHrefOf } from "@/content/categories"
import { REYEE_LINKS } from "@/content/ruijieReyeeIndex"
import { coverFor, itemsBySlug } from "@/content/shopItems"
import { COUNTRY_PAGES, RUIJIE_REYEE_PATH, deliveryFacts, getCountryPage, quoteHref, type CountryPage } from "@/content/countryPages"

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

const H2 = "text-[22px] font-semibold leading-snug text-ink"
const Paras = ({ items }: { items: string[] }) => (
  <div className="mt-3 max-w-[72ch] space-y-3 text-[15.5px] leading-[1.7] text-ink-body">
    {items.map((p) => (
      <p key={p.slice(0, 24)}>{p}</p>
    ))}
  </div>
)

/** Product photo for a brand named on a country page ("Ubiquiti UniFi" -> a Ubiquiti product). */
const brandPhoto = (b: { name: string; href: string | null }) =>
  b.href === RUIJIE_REYEE_PATH ? REYEE_LINKS.find((m) => m.image)?.image : CATEGORY_PRODUCTS.find((p) => p.image && b.href && brandHrefOf(p.brandId) === b.href)?.image

/**
 * The page body: what we supply and how it gets there first, then products to
 * ask about, then buying advice, delivery, questions and the quote form.
 * Plain markup with no browser-only APIs so the prerender renders exactly this.
 */
export const CountryLandingBody = ({ page }: { page: CountryPage }) =>
  page.sections ? <CountryShopBody page={page} sections={page.sections} /> : <CountryStandardBody page={page} />

const CountryStandardBody = ({ page }: { page: CountryPage }) => {
  const quote = quoteHref(page.country)
  const others = COUNTRY_PAGES.filter((c) => c.slug !== page.slug)
  const products = itemsBySlug(page.products.map(([, slug]) => slug))
  return (
    <div className="pb-14">
      <PageBanner
        crumbs={[{ name: "Home", to: "/" }, { name: page.country }]}
        title={page.h1}
        quote={quote}
        more={{ label: "See popular products", href: "#products" }}
        aside={<DeliveryMap active={page.slug} className="-my-4 w-[340px]" />}
      >
        <p>{page.lead}</p>
      </PageBanner>
      <Assurances />

      <section id="categories" aria-labelledby="categories-heading" className="container mx-auto scroll-mt-32 px-4 pt-7">
        <h2 id="categories-heading" className={H2}>
          What we supply to {page.country}
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {page.categories.map((c) => (
            <li key={c.label}>
              <PhotoTile to={c.href} image={coverFor(c.href)} name={c.label} note={c.text} />
            </li>
          ))}
        </ul>
      </section>

      <section id="products" aria-labelledby="products-heading" className="container mx-auto scroll-mt-32 px-4 pt-12">
        <h2 id="products-heading" className={H2}>
          Popular products
        </h2>
        <p className="mt-1 text-[15px] text-ink-body">Ask about one product, or add several to a list and send one request.</p>
        <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-6">
          {products.map((p) => (
            <li key={p.href} className="flex">
              <ShopCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-label={`Buying in ${page.country}`} className="container mx-auto grid items-start gap-x-12 gap-y-8 px-4 pt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <h2 className={H2}>{page.demandTitle}</h2>
          <Paras items={page.demand} />
          <h2 className={`${H2} mt-9`}>Where our equipment is used</h2>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {page.applications.map((a) => (
              <div key={a.title} className="py-4 sm:grid sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-6">
                <dt className="text-[15px] font-semibold leading-snug text-ink">{a.title}</dt>
                <dd className="mt-1 text-[15px] leading-[1.65] text-ink-body sm:mt-0">{a.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <PriceNoteCard note={page.priceNote} />
      </section>

      <section aria-labelledby="brands-heading" className="container mx-auto px-4 pt-12">
        <h2 id="brands-heading" className={H2}>
          Featured brands
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {page.brands.map((b) => {
            const photo = brandPhoto(b)
            return (
              <li key={b.name} className="group relative flex items-center gap-4 rounded-xl bg-card p-4 ring-1 ring-line transition hover:ring-brand-300">
                {photo && (
                  <span className="flex h-[84px] w-[96px] shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
                    <img src={photo} alt="" width={96} height={84} loading="lazy" className="h-full w-full object-contain" />
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="text-[16px] font-semibold text-ink">
                    {b.href ? (
                      <Link to={b.href} className="after:absolute after:inset-0 after:content-[''] group-hover:text-link">
                        {b.name}
                      </Link>
                    ) : (
                      b.name
                    )}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.55] text-ink-body">{b.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-label={`Delivery to ${page.country}`} className="container mx-auto grid items-start gap-6 px-4 pt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="rounded-2xl bg-card p-5 ring-1 ring-line md:p-7">
          <h2 className={H2}>Delivery and supply to {page.country}</h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-ink-body">
            {[...deliveryFacts(page.country), ...page.supply].map((s) => (
              <li key={s} className="flex gap-2.5">
                <Check size={17} className="mt-[4px] shrink-0 text-link" aria-hidden />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-card p-5 ring-1 ring-line md:p-7">
          <h2 className="text-[18px] font-semibold leading-snug text-ink">HamtoS Computers in {page.country}</h2>
          <Paras items={page.intro} />
          <h2 className="mt-6 text-[18px] font-semibold leading-snug text-ink">{page.ruijie.title}</h2>
          <Paras items={[page.ruijie.text]} />
          <Link to={RUIJIE_REYEE_PATH} className="mt-3 inline-block text-[15px] font-medium text-link hover:underline">
            See the Ruijie Reyee range
          </Link>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="container mx-auto px-4 pt-12">
        <h2 id="faq-heading" className={`${H2} mb-3`}>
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

      <section aria-labelledby="other-countries" className="container mx-auto px-4 pt-10">
        <h2 id="other-countries" className="text-[20px] font-semibold text-ink">
          Other countries we serve
        </h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {others.map((c) => (
            <li key={c.slug}>
              <Link to={`/${c.slug}`} className="flex h-full min-h-[56px] items-center rounded-xl bg-card px-4 py-3 text-[14.5px] font-semibold leading-snug text-ink ring-1 ring-line transition hover:text-link hover:ring-brand-300">
                Networking equipment for {c.country}
              </Link>
            </li>
          ))}
        </ul>
      </section>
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
