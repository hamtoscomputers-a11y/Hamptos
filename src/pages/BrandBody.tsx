import { quoteHref as buildQuoteHref } from "@/lib/quote"
import { Link } from "react-router-dom"
import { SITE_URL } from "@/components/Seo"
import { PriceNoteCard } from "@/components/PriceNoteBlock"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { DeliveryMap } from "@/components/shop/DeliveryMap"
import { Listing } from "@/components/shop/Listing"
import { Assurances, FaqList, PageBanner, PhotoTile, PhotoTrio } from "@/components/shop/PageParts"
import { brandItems, brandTypes } from "@/content/shopItems"
import { BRAND_COUNTRIES, BRAND_PAGES, brandCountryNotes, brandFaqs, brandProducts, type BrandPage } from "@/content/brandPages"

const quoteHref = (brand: BrandPage) => buildQuoteHref("brand-page", `${brand.name} products`)

/** Structured data: CollectionPage about the brand, its product list, and breadcrumbs. */
export function brandJsonLd(brand: BrandPage) {
  const url = `${SITE_URL}/brand/${brand.slug}`
  const products = brandItems(brand)
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: brand.metaTitle,
      description: brand.metaDescription,
      inLanguage: "en",
      about: { "@type": "Brand", name: brand.name },
      isPartOf: { "@type": "WebSite", name: "Hamtos Computers", url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: products.length,
        itemListElement: products.slice(0, 30).map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}${p.href}`,
          name: p.name,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Brands", item: `${SITE_URL}/partners` },
        { "@type": "ListItem", position: 3, name: brand.name, item: url },
      ],
    },
  ]
}

/**
 * The brand store body. Plain markup without browser-only APIs: the prerender
 * renders it with `showAll`, so the first HTML response links to every product.
 */
export const BrandBody = ({ brand, logo, showAll = false }: { brand: BrandPage; logo?: string; showAll?: boolean }) => {
  const items = brandItems(brand)
  const types = brandTypes(brand)
  const photos = [...new Set(items.flatMap((i) => (i.image ? [i.image] : [])))]
  // Spread the picks over the list, so the banner is not three near-identical models.
  const trio = [0, 0.35, 0.7].map((at) => photos[Math.floor(at * photos.length)]).filter(Boolean)

  return (
    <div className="pb-14">
      <PageBanner
        crumbs={[{ name: "Home", to: "/" }, { name: "Brands", to: "/partners" }, { name: brand.name }]}
        title={`${brand.name} ${brand.noun}`}
        quote={quoteHref(brand)}
        more={{ label: `See ${items.length} products`, href: "#products-heading" }}
        aside={<PhotoTrio photos={[...new Set(trio)]} />}
      >
        <p>{brand.intro[0]}</p>
        <p>
          <strong className="font-semibold text-white">HamtoS Computers is an authorized {brand.name} partner and seller.</strong> Bulk
          and project orders get discounted pricing.
        </p>
      </PageBanner>
      <Assurances />

      {types.length > 1 && (
        <section aria-labelledby="brand-categories" className="container mx-auto px-4 pt-7">
          <h2 id="brand-categories" className="text-[20px] font-semibold text-ink">
            Shop {brand.name} by category
          </h2>
          <ul className="scrollbar-hidden -mx-4 mt-3 flex gap-3 overflow-x-auto px-4 py-0.5">
            {types.map((t) => (
              <li key={t.href} className="w-[158px] shrink-0 sm:w-[200px]">
                <PhotoTile
                  to={t.href}
                  state={{ brand: brand.name }}
                  image={t.image}
                  name={`${brand.name} ${t.name}`}
                  note={`${t.count} ${t.count === 1 ? "product" : "products"}`}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <Listing key={brand.slug} items={items} label={`All ${brand.name} products`} title={`${brand.name} products`} showAll={showAll} />

      <section aria-label={`About ${brand.name}`} className="container mx-auto grid items-start gap-6 px-4 pt-12 lg:grid-cols-2">
        <div className="rounded-2xl bg-card p-5 ring-1 ring-line md:p-7">
          {logo && (
            <span className="mb-5 flex h-20 w-40 items-center justify-center rounded-xl bg-white p-3 ring-1 ring-line">
              <img src={logo} alt={`${brand.name} logo`} width={140} height={56} loading="lazy" className="max-h-full w-auto object-contain" />
            </span>
          )}
          <h2 className="text-[20px] font-semibold leading-snug text-ink">{brand.name} at HamtoS</h2>
          <p className="mt-1 text-[14px] text-ink-grey">{brand.lines}</p>
          {brand.intro.slice(1).map((p) => (
            <p key={p.slice(0, 32)} className="mt-3 text-[15px] leading-[1.7] text-ink-body">
              {p}
            </p>
          ))}
        </div>
        {brand.priceNote && <PriceNoteCard note={brand.priceNote} />}
      </section>

      <section aria-labelledby="buy-in-africa" className="container mx-auto px-4 pt-12">
        <div className="grid overflow-hidden rounded-2xl bg-card ring-1 ring-line lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="brand-surface flex flex-col px-5 py-7 md:px-8">
            <h2 id="buy-in-africa" className="text-[22px] font-semibold leading-snug text-white">
              Buy {brand.name} in {BRAND_COUNTRIES}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              HamtoS delivers {brand.name} products from Dubai to six African markets in 2–6 business days.
            </p>
            <DeliveryMap className="mx-auto mt-4 w-full max-w-[400px]" />
          </div>
          <ul className="grid sm:grid-cols-2">
            {brandCountryNotes(brand).map((n) => (
              <li key={n.href} className="flex flex-col border-t border-line px-5 py-5 sm:odd:border-r md:px-6">
                <h3 className="text-[16px] font-semibold text-ink">{n.heading}</h3>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-ink-body">{n.text}</p>
                <Link to={n.href} className="mt-auto pt-2.5 text-[14px] font-medium text-link hover:underline">
                  Networking equipment in {n.country}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="brand-faq" className="container mx-auto px-4 pt-12">
        <h2 id="brand-faq" className="mb-3 text-[20px] font-semibold text-ink">
          Buying {brand.name} from HamtoS
        </h2>
        <FaqList items={brandFaqs(brand)} />
      </section>

      <QuotePanel
        source="brand-panel"
        title={`Get a price on ${brand.name}`}
        text={`Send your list for one quotation with bulk pricing. ${brand.name} models not listed here can be supplied on request.`}
        points={["Model numbers and quantities, if you have them", "What you need to connect, if you do not", "The country and city we should deliver to"]}
      />

      <section aria-labelledby="other-brands" className="container mx-auto px-4 pt-10">
        <h2 id="other-brands" className="text-[20px] font-semibold text-ink">
          Other brands we sell
        </h2>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BRAND_PAGES.filter((b) => b.slug !== brand.slug).map((b) => (
            <li key={b.slug}>
              <Link to={`/brand/${b.slug}`} className="group flex h-full items-center gap-3 rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300">
                <span className="hidden h-14 w-16 shrink-0 items-center justify-center rounded-lg bg-white p-1 sm:flex">
                  <img src={brandProducts(b).find((p) => p.image)?.image} alt="" width={64} height={48} loading="lazy" className="h-full w-full object-contain" />
                </span>
                <span className="text-[15px] font-semibold text-ink group-hover:text-link">{b.name}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link to="/partners" className="flex h-full min-h-[56px] items-center rounded-xl bg-card p-3 text-[15px] font-semibold text-ink ring-1 ring-line transition hover:text-link hover:ring-brand-300">
              All brand partners
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
