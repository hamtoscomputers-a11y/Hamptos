import { quoteHref as buildQuoteHref } from "@/lib/quote"
import { Link } from "react-router-dom"
import { BadgeCheck, FileText, Truck } from "lucide-react"
import { SITE_URL } from "@/components/Seo"
import type { CategoryProduct } from "@/content/categories"
import { PriceNoteSection } from "@/components/PriceNoteBlock"
import { MODEL_LINKS } from "@/content/modelIndex"
import { MODEL_BRANDS, modelPath } from "@/content/models/types"
import {
  BRAND_COUNTRIES,
  BRAND_PAGES,
  brandCategories,
  brandCountryNotes,
  brandFaqs,
  brandProducts,
  lowerName,
  type BrandPage,
} from "@/content/brandPages"

const PROSE = "max-w-[80ch] text-[15.5px] leading-[1.7] text-ink-body"
const NEW_ARRIVALS = 12

const quoteHref = (brand: BrandPage) =>
  buildQuoteHref("brand-page", `${brand.name} products`)

/** Structured data: CollectionPage about the brand, its product list, and breadcrumbs. */
/** Static model pages for this brand (src/content/models), grouped as on the model pages. */
const BrandModels = ({ brand }: { brand: BrandPage }) => {
  const models = MODEL_LINKS.filter((m) => m.brand === brand.slug)
  if (!models.length) return null
  const groups = [...new Set(models.map((m) => m.group))]
  const label = MODEL_BRANDS[brand.slug]?.label ?? brand.name
  return (
    <section id="more-models" aria-labelledby="brand-more-models" className="container mx-auto scroll-mt-24 px-4 pt-8">
      <h2 id="brand-more-models" className="text-[20px] font-semibold text-ink">
        More {label} models on quotation
      </h2>
      <p className={`mt-1 ${PROSE}`}>
        Each of these {models.length} models has its own page with specifications checked against {brand.name}'s official data.
      </p>
      <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g}>
            <h3 className="text-[15px] font-semibold text-ink">{label} {g.toLowerCase()}</h3>
            <ul className="mt-1.5 space-y-1 text-[14.5px]">
              {models
                .filter((m) => m.group === g)
                .map((m) => (
                  <li key={m.slug}>
                    <Link to={modelPath(m)} className="text-link hover:underline">
                      {m.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function brandJsonLd(brand: BrandPage) {
  const url = `${SITE_URL}/brand/${brand.slug}`
  const products = brandProducts(brand)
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
          url: `${SITE_URL}/product/${p.slug}`,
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

const Tile = ({ product }: { product: CategoryProduct }) => (
  <li className="w-[176px] shrink-0 snap-start sm:w-[196px]">
    <Link
      to={`/product/${product.slug}`}
      state={{ productId: product.id }}
      className="group flex h-full flex-col rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300"
    >
      <span className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-white p-2">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.image ? product.name : ""}
          width={180}
          height={135}
          loading="lazy"
          className={`max-h-full w-auto object-contain ${product.image ? "" : "opacity-40"}`}
        />
      </span>
      <span className="mt-2 line-clamp-3 text-[13.5px] leading-[19px] text-ink-body group-hover:text-ink">{product.name}</span>
      <span className="mt-auto pt-2 text-[13px] font-semibold text-link">View details &amp; ask for quotation</span>
    </Link>
  </li>
)

/** A horizontally scrolling product row, like a store's "new arrivals" shelf. */
const Row = ({ products, label }: { products: CategoryProduct[]; label: string }) => (
  <ul aria-label={label} className="-mx-4 mt-3 flex snap-x gap-3 overflow-x-auto px-4 pb-3">
    {products.map((p) => (
      <Tile key={p.id} product={p} />
    ))}
  </ul>
)

/**
 * The brand store body. Plain markup without browser-only APIs, so the
 * prerender renders exactly this (every product row in full).
 */
export const BrandBody = ({ brand, logo }: { brand: BrandPage; logo?: string }) => {
  const products = brandProducts(brand)
  const categories = brandCategories(brand)
  const notes = brandCountryNotes(brand)
  const faqs = brandFaqs(brand)
  const others = BRAND_PAGES.filter((b) => b.slug !== brand.slug)

  return (
    <div className="pb-10">
      <section className="container mx-auto px-4 pt-6 md:pt-8">
        <nav aria-label="Breadcrumb" className="text-[13px] text-ink-grey">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>{" "}
          &rsaquo;{" "}
          <Link to="/partners" className="hover:text-ink">
            Brands
          </Link>{" "}
          &rsaquo; <span className="text-ink-body">{brand.name}</span>
        </nav>

        <div className="mt-4 flex flex-col gap-6 rounded-2xl bg-card px-5 py-7 ring-1 ring-line md:flex-row md:items-start md:px-8 md:py-9">
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-700/10 px-3 py-1 text-[13px] font-semibold text-link ring-1 ring-inset ring-brand-700/30">
              <BadgeCheck size={15} aria-hidden /> Authorized {brand.name} seller
            </p>
            <h1 className="mt-3 text-[26px] font-bold leading-tight text-ink md:text-[32px]">
              {brand.name} {brand.noun}
            </h1>
            <p className="mt-1 text-[14px] text-ink-grey">{brand.lines}</p>
            <div className={`mt-3 ${PROSE}`}>
              {brand.intro.map((p) => (
                <p key={p.slice(0, 32)} className="mt-2 first:mt-0">
                  {p}
                </p>
              ))}
              <p className="mt-2">
                <strong className="font-semibold text-ink">HamtoS Computers is an authorized {brand.name} partner and seller.</strong>{" "}
                Ask for a quotation on any {brand.name} model, with discounted pricing for bulk and project orders. We deliver from
                Dubai to the UAE and to {BRAND_COUNTRIES}.
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={quoteHref(brand)}
                className="inline-flex h-10 items-center rounded-full bg-brand-700 px-5 text-[14px] font-semibold text-white hover:bg-brand-600"
              >
                Request a {brand.name} quotation
              </Link>
              <a href="#categories" className="inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold text-ink ring-1 ring-line hover:ring-brand-300">
                Shop by category
              </a>
            </div>
          </div>
          {logo && (
            <div className="flex h-24 w-40 shrink-0 items-center justify-center rounded-xl bg-white p-4 ring-1 ring-line md:h-28 md:w-48">
              <img src={logo} alt={`${brand.name} logo`} width={160} height={80} className="max-h-full w-auto object-contain" />
            </div>
          )}
        </div>
      </section>

      <section id="categories" aria-labelledby="brand-categories" className="container mx-auto scroll-mt-24 px-4 pt-8">
        <h2 id="brand-categories" className="text-[20px] font-semibold text-ink">
          Shop {brand.name} by category
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.href}>
              <a
                href={`#${c.sub.slug}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[14px] text-ink-body ring-1 ring-line hover:text-ink hover:ring-brand-300"
              >
                {c.sub.name}
                <span className="tabular text-[12.5px] text-ink-grey">{c.products.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {brand.priceNote && <PriceNoteSection note={brand.priceNote} quoteHref={quoteHref(brand)} />}

      <section aria-labelledby="new-arrivals" className="container mx-auto px-4 pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="new-arrivals" className="text-[20px] font-semibold text-ink">
            New {brand.name} arrivals
          </h2>
          <p className="tabular text-[13px] text-ink-grey">{products.length} {brand.name} products in total</p>
        </div>
        <Row products={products.slice(0, NEW_ARRIVALS)} label={`New ${brand.name} arrivals`} />
      </section>

      {categories.map((c) => (
        <section key={c.href} id={c.sub.slug} aria-labelledby={`h-${c.sub.slug}`} className="container mx-auto scroll-mt-24 px-4 pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id={`h-${c.sub.slug}`} className="text-[18px] font-semibold text-ink">
              {brand.name} {c.sub.name}
              <span className="tabular ml-2 text-[13px] font-normal text-ink-grey">{c.products.length}</span>
            </h2>
            <Link to={c.href} className="text-[14px] font-semibold text-link hover:underline">
              All {lowerName(c.sub.name)}, every brand
            </Link>
          </div>
          <Row products={c.products} label={`${brand.name} ${c.sub.name}`} />
        </section>
      ))}

      <BrandModels brand={brand} />

      <section aria-labelledby="buy-in-africa" className="container mx-auto px-4 pt-10">
        <h2 id="buy-in-africa" className="text-[20px] font-semibold text-ink">
          Buy {brand.name} in {BRAND_COUNTRIES}
        </h2>
        <p className={`mt-2 ${PROSE}`}>
          <Truck size={16} className="mr-1.5 inline align-[-2px] text-link" aria-hidden />
          HamtoS delivers {brand.name} products from Dubai to six African markets in 2–6 business days. Every model is
          priced by quotation, with discounted pricing for bulk and project orders.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <li key={n.href} className="flex flex-col rounded-xl bg-card p-4 ring-1 ring-line">
              <h3 className="text-[16px] font-semibold text-ink">{n.heading}</h3>
              <p className="mt-1 text-[14px] leading-[1.6] text-ink-body">{n.text}</p>
              <Link to={n.href} className="mt-auto pt-2 text-[13.5px] font-semibold text-link hover:underline">
                Networking equipment in {n.country}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="brand-faq" className="container mx-auto px-4 pt-10">
        <h2 id="brand-faq" className="text-[20px] font-semibold text-ink">
          Buying {brand.name} from HamtoS
        </h2>
        <dl className="mt-3 max-w-[80ch] divide-y divide-line rounded-xl bg-card px-5 ring-1 ring-line">
          {faqs.map((f) => (
            <div key={f.q} className="py-4">
              <dt className="text-[15px] font-semibold text-ink">{f.q}</dt>
              <dd className="mt-1 text-[14.5px] leading-[1.65] text-ink-body">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container mx-auto px-4 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-700/10 px-5 py-5 ring-1 ring-inset ring-brand-700/30 md:px-7">
          <div className="flex items-start gap-3">
            <FileText size={22} className="mt-0.5 shrink-0 text-link" aria-hidden />
            <div>
              <p className="text-[16px] font-semibold text-ink">Buying {brand.name} for a project or in bulk?</p>
              <p className="mt-0.5 text-[14px] text-ink-body">
                Send your list for one quotation with bulk pricing. {brand.name} models not listed here can be supplied on request.
              </p>
            </div>
          </div>
          <Link
            to={quoteHref(brand)}
            className="inline-flex h-10 items-center rounded-full bg-brand-700 px-5 text-[14px] font-semibold text-white hover:bg-brand-600"
          >
            Request a quotation
          </Link>
        </div>
      </section>

      <section aria-labelledby="other-brands" className="container mx-auto px-4 pt-8">
        <h2 id="other-brands" className="text-[16px] font-semibold text-ink">
          Other brands we sell
        </h2>
        <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-[14.5px]">
          {others.map((b) => (
            <li key={b.slug}>
              <Link to={`/brand/${b.slug}`} className="text-link hover:underline">
                {b.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/partners" className="text-link hover:underline">
              All brand partners
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
