import { Link, useLocation, useParams } from "react-router-dom"
import Seo, { SITE_URL } from "@/components/Seo"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { Listing } from "@/components/shop/Listing"
import { PageBanner } from "@/components/shop/PageParts"
import { brandShopMeta, brandShopPath, findBrandPage, type BrandPage } from "@/content/brandPages"
import { brandItems, brandSection } from "@/content/shopItems"
import { quoteHref } from "@/lib/quote"
import LegacyBrandRedirect from "@/pages/LegacyBrandRedirect"

/** Structured data: the product list and breadcrumbs. */
export function brandShopJsonLd(brand: BrandPage) {
  const url = `${SITE_URL}${brandShopPath(brand)}`
  const { h1, description } = brandShopMeta(brand)
  const products = brandItems(brand)
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: h1,
      description,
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
        { "@type": "ListItem", position: 3, name: brand.name, item: `${SITE_URL}/brand/${brand.slug}` },
        { "@type": "ListItem", position: 4, name: "All products", item: url },
      ],
    },
  ]
}

/**
 * Every product of a brand, /brand/<slug>/products. A category of the brand is
 * a hash (#access-points), so it can be linked and shared without giving
 * search engines a second URL for the same list.
 */
export const BrandShopBody = ({ brand, showAll = false }: { brand: BrandPage; showAll?: boolean }) => {
  const { hash } = useLocation()
  const all = brandItems(brand)
  const tabs = brand.details.sections.map((s) => brandSection(all, s))
  const active = tabs.find((t) => `#${t.section.id}` === hash)
  const quote = quoteHref("brand-page", `${brand.name} ${active ? active.section.short : "products"}`)

  return (
    <div className="pb-14">
      <PageBanner
        crumbs={[{ name: "Home", to: "/" }, { name: "Brands", to: "/partners" }, { name: brand.name, to: `/brand/${brand.slug}` }, { name: "All products" }]}
        title={brandShopMeta(brand).h1}
        quote={quote}
        more={{ label: `About ${brand.name}`, href: `/brand/${brand.slug}` }}
      >
        <p>
          {all.length} {brand.name} models, each priced by quotation. Add several to one request, or ask for a model that is not listed.
        </p>
      </PageBanner>

      <nav aria-label={`${brand.name} categories`} className="border-b border-line bg-card">
        <ul className="scrollbar-hidden container mx-auto flex gap-1 overflow-x-auto px-4">
          {[{ id: "", name: "All products", count: all.length }, ...tabs.map((t) => ({ id: t.section.id, name: t.section.short, count: t.items.length }))].map((t) => {
            const current = t.id === (active?.section.id ?? "")
            return (
              <li key={t.id} className="shrink-0">
                <Link
                  to={{ pathname: brandShopPath(brand), hash: t.id }}
                  aria-current={current ? "page" : undefined}
                  className={`flex h-12 items-center gap-1.5 border-b-2 px-3 text-[14px] font-medium transition-colors ${
                    current ? "border-brand-700 text-ink dark:border-brand-300" : "border-transparent text-ink-body hover:text-ink"
                  }`}
                >
                  <span className="inline-block first-letter:uppercase">{t.name}</span>
                  <span className="tabular text-[13px] font-normal text-ink-grey">{t.count}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <Listing
        key={active?.section.id ?? "all"}
        items={active?.items ?? all}
        label={active ? `${brand.name} ${active.section.short}` : `${brand.name} models`}
        title={`${brand.name} ${active ? active.section.short : "products"}`}
        showAll={showAll}
      />

      <QuotePanel
        source="brand-panel"
        title={`Get a price on ${brand.name}`}
        text={`Send your list for one quotation with bulk pricing. ${brand.name} models not listed here can be supplied on request.`}
        points={["Model numbers and quantities, if you have them", "What you need to connect, if you do not", "The country and city we should deliver to"]}
      />
    </div>
  )
}

const BrandShopPage = () => {
  const { brandId } = useParams<{ brandId: string }>()
  const brand = findBrandPage(brandId)
  // /brand/26/products was the old address of the brand page itself.
  if (!brand) return <LegacyBrandRedirect />
  const { title, description } = brandShopMeta(brand)
  return (
    <>
      <Seo title={title} description={description} canonical={`${SITE_URL}${brandShopPath(brand)}`} jsonLd={brandShopJsonLd(brand)} />
      <BrandShopBody key={brand.slug} brand={brand} />
    </>
  )
}

export default BrandShopPage
