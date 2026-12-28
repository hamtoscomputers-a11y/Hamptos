import { PostCard } from "@/components/blog/PostCard"
import { BLOG_POSTS } from "@/content/blog/load"
import { quoteHref as buildQuoteHref } from "@/lib/quote"
import { useMemo, type ReactNode } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import Seo, { SITE_URL } from "@/components/Seo"
import { CATEGORY_HUBS, findHub, hubPath, subPath, type CategoryHub, type SubCategory } from "@/content/categories"
import { categoryItems } from "@/content/shopItems"
import { FirewallThroughput, LayerDiagram, PoeLadder, PortSizes } from "@/components/BuyingVisuals"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { PriceNoteCard } from "@/components/PriceNoteBlock"
import { Listing } from "@/components/shop/Listing"
import { Assurances, PageBanner, PhotoTile, PhotoTrio, photosByBrand } from "@/components/shop/PageParts"

const quoteHref = (label: string) => buildQuoteHref("category-page", label)

/** Structured data: CollectionPage, breadcrumbs, and the listed product URLs. */
export function categoryJsonLd(hub: CategoryHub, sub: SubCategory | null) {
  const url = `${SITE_URL}${sub ? subPath(hub, sub) : hubPath(hub)}`
  const products = categoryItems(hub, sub)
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
          url: `${SITE_URL}${p.href}`,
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

/** Hub pages: subcategories as photo tiles. */
const SubTiles = ({ hub }: { hub: CategoryHub }) => (
  <section aria-labelledby="shop-by-type" className="container mx-auto px-4 pt-7">
    <h2 id="shop-by-type" className="text-[20px] font-semibold text-ink">
      Choose a type
    </h2>
    <ul className={`mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 ${hub.subs.length === 5 ? "lg:grid-cols-5" : hub.subs.length > 3 ? "lg:grid-cols-6" : hub.subs.length === 2 ? "sm:!grid-cols-2" : ""}`}>
      {hub.subs.map((sub) => {
        const items = categoryItems(hub, sub)
        return (
          <li key={sub.slug}>
            <PhotoTile to={subPath(hub, sub)} image={items.find((p) => p.image)?.image} name={sub.name} note={`${items.length} products`} />
          </li>
        )
      })}
    </ul>
  </section>
)

/** Subcategory pages: a slim switcher, so the products stay near the top. */
const SubNav = ({ hub, current }: { hub: CategoryHub; current: string }) => (
  <nav aria-label={`${hub.name} types`} className="border-b border-line bg-card">
    <ul className="scrollbar-hidden container mx-auto flex gap-1 overflow-x-auto px-4">
      {[{ slug: "", name: `All ${hub.name}`, to: hubPath(hub) }, ...hub.subs.map((s) => ({ slug: s.slug, name: s.name, to: subPath(hub, s) }))].map((s) => (
        <li key={s.slug} className="shrink-0">
          <Link
            to={s.to}
            aria-current={s.slug === current ? "page" : undefined}
            className={`flex h-12 items-center border-b-2 px-3 text-[14px] font-medium transition-colors ${
              s.slug === current ? "border-brand-700 text-ink dark:border-brand-300" : "border-transparent text-ink-body hover:text-ink"
            }`}
          >
            {s.name}
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)

/** Drawings that belong to a category's buying advice, by "hub" or "hub/sub". */
const VISUALS: Record<string, ReactNode> = {
  "network-switches": <PortSizes />,
  "network-switches/poe-switches": <PoeLadder />,
  "network-switches/unmanaged-switches": <PortSizes />,
  "network-switches/managed-switches": <LayerDiagram />,
  "network-switches/core-aggregation-switches": <LayerDiagram />,
  "routers-firewalls/firewalls": <FirewallThroughput />,
  "networking-accessories/poe-injectors-power": <PoeLadder />,
  "wireless/access-points": <PoeLadder />,
}

/** "PoE budget: add up the watts" -> a heading and its text; plain points stay whole. */
const splitPoint = (point: string): [string | null, string] => {
  const m = point.match(/^([^:.]{3,48}): (.+)$/s)
  return m ? [m[1], m[2].charAt(0).toUpperCase() + m[2].slice(1)] : [null, point]
}

const BuyingHelp = ({ hub, sub, title }: { hub: CategoryHub; sub: SubCategory | null; title: string }) => {
  const { priceNote, guide = [] } = sub ?? hub
  const visual = VISUALS[sub ? `${hub.slug}/${sub.slug}` : hub.slug]
  if (!priceNote && !guide.length) return null
  return (
    <section aria-label={`Buying advice: ${title}`} className="container mx-auto px-4 pt-12">
      <div className={`grid gap-x-12 gap-y-8 ${visual || priceNote ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : ""}`}>
        {guide.length > 0 && (
          <div>
            <h2 className="text-[22px] font-semibold leading-snug text-ink">What to check before you buy</h2>
            {!sub && hub.intro.slice(1).map((p) => <p key={p.slice(0, 24)} className="mt-2 max-w-[72ch] text-[15px] leading-[1.7] text-ink-body">{p}</p>)}
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {guide.map((point) => {
                const [lead, text] = splitPoint(point)
                return (
                  <div key={point.slice(0, 32)} className="py-4 sm:grid sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6">
                    {lead && <dt className="text-[15px] font-semibold leading-snug text-ink">{lead}</dt>}
                    <dd className={`text-[15px] leading-[1.65] text-ink-body ${lead ? "mt-1 sm:mt-0" : "sm:col-span-2"}`}>{text}</dd>
                  </div>
                )
              })}
            </dl>
          </div>
        )}
        {(visual || priceNote) && (
          <div className="space-y-6">
            {visual}
            {priceNote && <PriceNoteCard note={priceNote} />}
          </div>
        )}
      </div>
    </section>
  )
}

const OtherHubs = ({ current }: { current: string }) => (
  <section aria-labelledby="other-categories" className="container mx-auto px-4 pt-10">
    <h2 id="other-categories" className="text-[20px] font-semibold text-ink">
      Other categories
    </h2>
    <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-3">
      {CATEGORY_HUBS.filter((h) => h.slug !== current).map((h) => {
        const cover = categoryItems(h, null).find((p) => p.image)
        return (
          <li key={h.slug}>
            <Link to={hubPath(h)} className="group flex h-full items-center gap-3 rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300">
              <span className="hidden h-14 w-16 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 sm:flex">
                {cover && <img src={cover.image} alt="" width={64} height={48} loading="lazy" className="max-h-full w-auto object-contain" />}
              </span>
              <span className="text-[14.5px] font-semibold leading-snug text-ink group-hover:text-link">{h.h1}</span>
            </Link>
          </li>
        )
      })}
      <li>
        <Link to="/partners" className="flex h-full min-h-[56px] items-center rounded-xl bg-card p-3 text-[14.5px] font-semibold text-ink ring-1 ring-line transition hover:text-link hover:ring-brand-300">
          Our brand partners
        </Link>
      </li>
    </ul>
  </section>
)

/** Hub or subcategory body. Rendered as is by the prerender (with every product). */
/** Blog articles about this category, if there are any. */
const Guides = ({ hub }: { hub: string }) => {
  const posts = BLOG_POSTS.filter((p) => p.hubs.includes(hub)).slice(0, 3)
  if (!posts.length) return null
  return (
    <section aria-labelledby="guides-heading" className="container mx-auto px-4 pt-10">
      <h2 id="guides-heading" className="text-[22px] font-semibold text-ink">
        Buying guides
      </h2>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} heading="h3" />
        ))}
      </div>
    </section>
  )
}

export const CategoryBody = ({ hub, sub, showAll = false }: { hub: CategoryHub; sub: SubCategory | null; showAll?: boolean }) => {
  const items = useMemo(() => categoryItems(hub, sub), [hub, sub])
  const title = sub ? sub.h1 : hub.h1
  const name = sub ? sub.name : hub.name
  return (
    <div className="pb-14">
      <PageBanner
        crumbs={[{ name: "Home", to: "/" }, ...(sub ? [{ name: hub.name, to: hubPath(hub) }, { name: sub.name }] : [{ name: hub.name }])]}
        title={title}
        quote={quoteHref(title)}
        more={{ label: `See ${items.length} products`, href: "#products-heading" }}
        aside={<PhotoTrio photos={photosByBrand(items)} />}
      >
        <p>{sub ? sub.intro : hub.intro[0]}</p>
      </PageBanner>
      {sub && hub.subs.length > 1 ? <SubNav hub={hub} current={sub.slug} /> : null}
      <Assurances />
      {!sub && hub.subs.length > 1 && <SubTiles hub={hub} />}

      <Listing key={sub?.slug ?? hub.slug} items={items} label={`All ${lowerName(name)}`} title={title} showAll={showAll} />

      <BuyingHelp hub={hub} sub={sub} title={title} />
      {!sub && <Guides hub={hub.slug} />}

      <QuotePanel
        source="category-panel"
        title={`Get a price on ${lowerName(name)}`}
        text="Send one request for everything you need. Models that are not listed here can be supplied too."
        points={["Model numbers and quantities, if you have them", "What you need to connect, if you do not", "The country and city we should deliver to"]}
      />
      <OtherHubs current={hub.slug} />
    </div>
  )
}

/** "PoE Switches" -> "PoE switches": lowercase ordinary words, keep PoE, 10G, IP. */
const lowerName = (name: string) =>
  name
    .split(" ")
    .map((w) => (/[A-Z0-9]/.test(w.slice(1)) ? w : w.toLowerCase()))
    .join(" ")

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
