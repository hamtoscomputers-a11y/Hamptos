import { quoteHref as buildQuoteHref } from "@/lib/quote"
import { useMemo, useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { FileText } from "lucide-react"
import Seo, { SITE_URL } from "@/components/Seo"
import {
  CATEGORY_HUBS,
  brandNameOf,
  brandsIn,
  findHub,
  hubPath,
  productsInHub,
  productsInSub,
  subPath,
  type CategoryHub,
  type CategoryProduct,
  type SubCategory,
} from "@/content/categories"
import { reyeeLinksInHub, reyeeLinksInSub } from "@/content/ruijieReyeeIndex"
import { PriceNoteSection } from "@/components/PriceNoteBlock"
import { MODEL_LINKS } from "@/content/modelIndex"
import { MODEL_BRANDS, modelPath } from "@/content/models/types"

const PAGE_SIZE = 24
const PROSE = "max-w-[80ch] text-[15px] leading-[1.7] text-ink-body"

const quoteHref = (label: string) =>
  buildQuoteHref("category-page", label)

/** Structured data: CollectionPage, breadcrumbs, and the listed product URLs. */
export function categoryJsonLd(hub: CategoryHub, sub: SubCategory | null) {
  const url = `${SITE_URL}${sub ? subPath(hub, sub) : hubPath(hub)}`
  const products = sub ? productsInSub(hub, sub) : productsInHub(hub)
  const crumbs = [
    { name: "Home", item: `${SITE_URL}/` },
    { name: hub.name, item: `${SITE_URL}${hubPath(hub)}` },
    ...(sub ? [{ name: sub.name, item: url }] : []),
  ]
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: sub ? sub.h1 : hub.h1,
      description: sub ? sub.metaDescription : hub.metaDescription,
      inLanguage: "en",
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
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
    },
  ]
}

const Breadcrumbs = ({ hub, sub }: { hub: CategoryHub; sub: SubCategory | null }) => (
  <nav aria-label="Breadcrumb" className="text-[13px] text-ink-grey">
    <Link to="/" className="hover:text-ink">
      Home
    </Link>{" "}
    &rsaquo;{" "}
    {sub ? (
      <>
        <Link to={hubPath(hub)} className="hover:text-ink">
          {hub.name}
        </Link>{" "}
        &rsaquo; <span className="text-ink-body">{sub.name}</span>
      </>
    ) : (
      <span className="text-ink-body">{hub.name}</span>
    )}
  </nav>
)

/** Subcategory tiles: the first product's photo, the name and the count. */
const SubTiles = ({ hub, current }: { hub: CategoryHub; current?: string }) => (
  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
    {hub.subs.map((sub) => {
      const items = productsInSub(hub, sub)
      const coverItem = items.find((p) => p.image)
      const cover = coverItem?.image
      const active = sub.slug === current
      return (
        <li key={sub.slug}>
          <Link
            to={subPath(hub, sub)}
            aria-current={active ? "page" : undefined}
            className={`group flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 transition hover:ring-brand-300 ${
              active ? "ring-brand-500" : "ring-line"
            }`}
          >
            <span className="m-2 flex aspect-[4/3] items-center justify-center rounded-lg bg-white p-3">
              {cover && (
                <img src={cover} alt={coverItem?.name || sub.name} width={160} height={120} loading="lazy" className="max-h-full w-auto object-contain" />
              )}
            </span>
            <span className="px-3 pb-3 pt-1">
              <span className="block text-[14px] font-semibold leading-snug text-ink group-hover:underline">{sub.name}</span>
              <span className="tabular block text-[12.5px] text-ink-grey">{items.length} products</span>
            </span>
          </Link>
        </li>
      )
    })}
  </ul>
)

const ProductTile = ({ product }: { product: CategoryProduct }) => (
  <li>
    <Link
      to={`/product/${product.slug}`}
      state={{ productId: product.id }}
      className="group flex h-full flex-col rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300"
    >
      <span className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-white p-2">
        {product.image ? (
          <img src={product.image} alt={product.name} width={200} height={150} loading="lazy" className="max-h-full w-auto object-contain" />
        ) : (
          <img src="/placeholder.svg" alt="" width={200} height={150} className="max-h-full w-auto opacity-40" />
        )}
      </span>
      {product.brandId != null && <span className="mt-2 text-[12px] font-semibold uppercase tracking-wide text-ink-grey">{brandNameOf(product.brandId)}</span>}
      <span className="mt-0.5 line-clamp-3 text-[13.5px] leading-[19px] text-ink-body group-hover:text-ink">{product.name}</span>
      <span className="mt-auto pt-2 text-[13px] font-semibold text-link">View details &amp; ask for quotation</span>
    </Link>
  </li>
)

/**
 * The product list with a brand filter and "show more". `showAll` renders every
 * product at once (used by the build-time prerender, so the first HTML response
 * links to each product).
 */
const ProductList = ({ products, label, showAll = false }: { products: CategoryProduct[]; label: string; showAll?: boolean }) => {
  const [brand, setBrand] = useState<number | null>(null)
  const [shown, setShown] = useState(PAGE_SIZE)
  const brands = useMemo(() => brandsIn(products), [products])
  const filtered = brand == null ? products : products.filter((p) => p.brandId === brand)
  const visible = showAll ? filtered : filtered.slice(0, shown)

  const chip = (active: boolean) =>
    `inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] ring-1 transition ${
      active ? "bg-brand-700 text-white ring-brand-700" : "text-ink-body ring-line hover:ring-brand-300 hover:text-ink"
    }`

  return (
    <section aria-labelledby="products-heading" className="container mx-auto px-4 pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="products-heading" className="scroll-mt-24 text-[20px] font-semibold text-ink">
          {label}
        </h2>
        <p className="tabular text-[13px] text-ink-grey">
          {filtered.length} product{filtered.length === 1 ? "" : "s"}
        </p>
      </div>
      {brands.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by brand">
          <button type="button" className={chip(brand == null)} onClick={() => { setBrand(null); setShown(PAGE_SIZE) }}>
            All brands
          </button>
          {brands.map((b) => (
            <button key={b.id} type="button" className={chip(brand === b.id)} aria-pressed={brand === b.id} onClick={() => { setBrand(b.id); setShown(PAGE_SIZE) }}>
              {b.name}
              <span className={`tabular ${brand === b.id ? "text-white/80" : "text-ink-grey"}`}>{b.count}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {visible.map((p) => (
          <ProductTile key={p.id} product={p} />
        ))}
      </ul>
      {visible.length < filtered.length && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShown((n) => n + PAGE_SIZE)}
            className="inline-flex h-10 items-center rounded-full px-6 text-[14px] font-semibold text-ink ring-1 ring-line hover:ring-brand-300"
          >
            Show more ({filtered.length - visible.length} left)
          </button>
        </div>
      )}
    </section>
  )
}

/** "What to check before you buy": short, general buying advice for the category. */
const BuyingGuide = ({ title, points }: { title: string; points: string[] }) => (
  <section aria-labelledby="buying-guide" className="container mx-auto px-4 pt-8">
    <h2 id="buying-guide" className="text-[18px] font-semibold text-ink">
      {title}: what to check before you buy
    </h2>
    <ul className={`mt-2 list-disc space-y-1.5 pl-5 ${PROSE}`}>
      {points.map((p) => (
        <li key={p.slice(0, 40)}>{p}</li>
      ))}
    </ul>
  </section>
)

/**
 * Ruijie Reyee models for this hub. Ruijie is not in the ERP, so these model
 * pages live under /brand/ruijie-reyee and are not in the product list above.
 */
const ReyeeModels = ({ hub, sub }: { hub: CategoryHub; sub: SubCategory | null }) => {
  const models = sub ? reyeeLinksInSub(sub.slug, hub.name, hub.h1) : reyeeLinksInHub(hub.name, hub.h1)
  if (!models.length) return null
  return (
    <section aria-labelledby="reyee-models" className="container mx-auto px-4 pt-8">
      <h2 id="reyee-models" className="text-[18px] font-semibold text-ink">
        Ruijie Reyee {(sub ?? hub).name.toLowerCase()}
      </h2>
      <p className={`mt-1 ${PROSE}`}>
        We supply {models.length === 1 ? "this Reyee model" : `these ${models.length} Reyee models`} on quotation. Each page has the full specifications.
      </p>
      <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-[14.5px] sm:grid-cols-2 lg:grid-cols-3">
        {models.map((m) => (
          <li key={m.slug}>
            <Link to={`/brand/ruijie-reyee/${m.slug}`} className="text-link hover:underline">
              {m.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * Models from src/content/models (static pages under /brand/<brand>/<model>,
 * not in the ERP), one block per brand.
 */
const StaticModels = ({ hub, sub }: { hub: CategoryHub; sub: SubCategory | null }) => {
  const inHub = MODEL_LINKS.filter((m) => m.hub === hub.name || m.hub === hub.h1)
  const models = sub ? inHub.filter((m) => m.subs.includes(sub.slug)) : inHub
  const brands = [...new Set(models.map((m) => m.brand))]
  return (
    <>
      {brands.map((b) => {
        const list = models.filter((m) => m.brand === b)
        const label = MODEL_BRANDS[b].label
        return (
          <section key={b} aria-labelledby={`models-${b}`} className="container mx-auto px-4 pt-8">
            <h2 id={`models-${b}`} className="text-[18px] font-semibold text-ink">
              More {label} {(sub ?? hub).name.toLowerCase()} on quotation
            </h2>
            <p className={`mt-1 ${PROSE}`}>
              {list.length === 1 ? "This model has" : `These ${list.length} models have`} a full specification page and can be
              quoted with the rest of your order.
            </p>
            <ul className="mt-2 grid gap-x-6 gap-y-1.5 text-[14.5px] sm:grid-cols-2 lg:grid-cols-3">
              {list.map((m) => (
                <li key={m.slug}>
                  <Link to={modelPath(m)} className="text-link hover:underline">
                    {m.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </>
  )
}

const QuoteBand = ({ label }: { label: string }) => (
  <section className="container mx-auto px-4 pt-8">
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-700/10 px-5 py-5 ring-1 ring-inset ring-brand-700/30 md:px-7">
      <div className="flex items-start gap-3">
        <FileText size={22} className="mt-0.5 shrink-0 text-link" aria-hidden />
        <div>
          <p className="text-[16px] font-semibold text-ink">Buying for a project or in bulk?</p>
          <p className="mt-0.5 text-[14px] text-ink-body">
            Send your list for one quotation with bulk pricing. Models not listed here can be supplied on request. We deliver to the UAE and Africa.
          </p>
        </div>
      </div>
      <Link
        to={quoteHref(label)}
        className="inline-flex h-10 items-center rounded-full bg-brand-700 px-5 text-[14px] font-semibold text-white hover:bg-brand-600"
      >
        Request a quotation
      </Link>
    </div>
  </section>
)

const OtherHubs = ({ current }: { current: string }) => (
  <section aria-labelledby="other-categories" className="container mx-auto px-4 pt-8">
    <h2 id="other-categories" className="text-[16px] font-semibold text-ink">
      Other categories
    </h2>
    <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-[14.5px]">
      {CATEGORY_HUBS.filter((h) => h.slug !== current).map((h) => (
        <li key={h.slug}>
          <Link to={hubPath(h)} className="text-link hover:underline">
            {h.h1}
          </Link>
        </li>
      ))}
      <li>
        <Link to="/partners" className="text-link hover:underline">
          Our brand partners
        </Link>
      </li>
    </ul>
  </section>
)

/** Hub or subcategory body. Plain markup without browser-only APIs, so the prerender renders exactly this. */
export const CategoryBody = ({ hub, sub, showAll = false }: { hub: CategoryHub; sub: SubCategory | null; showAll?: boolean }) => {
  const products = sub ? productsInSub(hub, sub) : productsInHub(hub)
  const title = sub ? sub.h1 : hub.h1
  const priceNote = (sub ?? hub).priceNote
  return (
    <div className="pb-10">
      <section className="container mx-auto px-4 pt-6 md:pt-8">
        <Breadcrumbs hub={hub} sub={sub} />
        <h1 className="mt-3 text-[26px] font-bold leading-tight text-ink md:text-[32px]">{title}</h1>
        <div className={`mt-2 ${PROSE}`}>
          {(sub ? [sub.intro] : hub.intro).map((p) => (
            <p key={p.slice(0, 32)} className="mt-2 first:mt-0">
              {p}
            </p>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to={quoteHref(title)}
            className="inline-flex h-10 items-center rounded-full bg-brand-700 px-5 text-[14px] font-semibold text-white hover:bg-brand-600"
          >
            Get a quote
          </Link>
          <a href="#products-heading" className="inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold text-ink ring-1 ring-line hover:ring-brand-300">
            See {products.length} products
          </a>
        </div>
      </section>

      <section aria-label={`${hub.name} categories`} className="container mx-auto px-4 pt-6">
        {sub && <h2 className="mb-3 text-[16px] font-semibold text-ink">{hub.name} besides {sub.name}</h2>}
        <SubTiles hub={hub} current={sub?.slug} />
      </section>

      <ProductList
        key={sub?.slug ?? hub.slug}
        products={products}
        label={sub ? `All ${sub.name.toLowerCase()}` : `All ${hub.name.toLowerCase()}`}
        showAll={showAll}
      />

      {priceNote && <PriceNoteSection note={priceNote} quoteHref={quoteHref(title)} />}

      {(sub ? sub.guide : hub.guide)?.length ? <BuyingGuide title={title} points={(sub ? sub.guide : hub.guide) ?? []} /> : null}

      <ReyeeModels hub={hub} sub={sub} />
      <StaticModels hub={hub} sub={sub} />

      <QuoteBand label={title} />
      <OtherHubs current={hub.slug} />
    </div>
  )
}

const CategoryPage = () => {
  const { hubSlug, subSlug } = useParams<{ hubSlug: string; subSlug?: string }>()
  const hub = findHub(hubSlug)
  const sub = hub && subSlug ? hub.subs.find((s) => s.slug === subSlug) ?? null : null
  if (!hub) return <Navigate to="/products" replace />
  if (subSlug && !sub) return <Navigate to={hubPath(hub)} replace />
  const path = sub ? subPath(hub, sub) : hubPath(hub)
  return (
    <>
      <Seo
        title={sub ? sub.metaTitle : hub.metaTitle}
        description={sub ? sub.metaDescription : hub.metaDescription}
        canonical={`${SITE_URL}${path}`}
        jsonLd={categoryJsonLd(hub, sub)}
      />
      <CategoryBody hub={hub} sub={sub} />
    </>
  )
}

export default CategoryPage
