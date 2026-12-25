import { quoteHref as buildQuoteHref } from "@/lib/quote"
import { useMemo, useState, type ReactNode } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowDownUp, BadgeCheck, ChevronDown, FileText, Search, SlidersHorizontal, Truck, X } from "lucide-react"
import Seo, { SITE_URL } from "@/components/Seo"
import {
  CATEGORY_HUBS,
  brandNameOf,
  findHub,
  hubPath,
  productsInHub,
  productsInSub,
  subPath,
  type CategoryHub,
  type SubCategory,
} from "@/content/categories"
import { reyeeLinksInHub, reyeeLinksInSub } from "@/content/ruijieReyeeIndex"
import { MODEL_LINKS } from "@/content/modelIndex"
import { MODEL_BRANDS, modelPath } from "@/content/models/types"
import { HelpCard } from "@/components/quote/HelpCard"
import { ShopCard, type ShopCardProduct } from "@/components/ShopCard"
import { FirewallThroughput, LayerDiagram, PoeLadder, PortSizes } from "@/components/BuyingVisuals"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { PORT_RANGES, productFacets, type ProductFacets } from "@/lib/productFacets"

const PAGE_SIZE = 24
/** The help card sits after this many products, once the first rows have been seen. */
const HELP_AFTER = 8

const quoteHref = (label: string) => buildQuoteHref("category-page", label)

interface ListItem extends ShopCardProduct {
  brand: string
  facets: ProductFacets
}

/**
 * Everything the page lists: the ERP products first, then the models HamtoS
 * supplies on quotation that live on static pages (Omada, UniFi, D-Link,
 * Grandstream and Ruijie Reyee). A buyer has no reason to see two lists.
 */
export function categoryItems(hub: CategoryHub, sub: SubCategory | null): ListItem[] {
  const erp = (sub ? productsInSub(hub, sub) : productsInHub(hub)).map((p) => ({
    id: p.id,
    name: p.name,
    href: `/product/${p.slug}`,
    image: p.image,
    brand: brandNameOf(p.brandId),
    cats: p.cats,
  }))
  const models = MODEL_LINKS.filter((m) => (m.hub === hub.name || m.hub === hub.h1) && (!sub || m.subs.includes(sub.slug))).map((m) => ({
    name: m.name,
    href: modelPath(m),
    image: `/images/models/${m.brand}/${m.slug}.webp`,
    brand: MODEL_BRANDS[m.brand].name,
    cats: m.subs.map((x) => `${hub.slug}/${x}`),
  }))
  const reyee = (sub ? reyeeLinksInSub(sub.slug, hub.name, hub.h1) : reyeeLinksInHub(hub.name, hub.h1)).map((m) => ({
    name: m.name,
    href: `/brand/ruijie-reyee/${m.slug}`,
    image: m.image,
    brand: "Ruijie Reyee",
    cats: (m.subs ?? []).map((x) => `${hub.slug}/${x}`),
  }))
  return [...erp, ...models, ...reyee].map((i) => ({ ...i, facets: productFacets(i.name, i.cats) }))
}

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

const Breadcrumbs = ({ hub, sub }: { hub: CategoryHub; sub: SubCategory | null }) => (
  <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
    <Link to="/" className="hover:text-white hover:underline">
      Home
    </Link>{" "}
    &rsaquo;{" "}
    {sub ? (
      <>
        <Link to={hubPath(hub)} className="hover:text-white hover:underline">
          {hub.name}
        </Link>{" "}
        &rsaquo; <span className="text-white">{sub.name}</span>
      </>
    ) : (
      <span className="text-white">{hub.name}</span>
    )}
  </nav>
)

/** One photo each from up to three brands, for the banner. */
const bannerItems = (items: ListItem[]) => {
  const seen = new Set<string>()
  return items.filter((i) => i.image && !seen.has(i.brand) && seen.add(i.brand)).slice(0, 3)
}

const Banner = ({ hub, sub, items }: { hub: CategoryHub; sub: SubCategory | null; items: ListItem[] }) => {
  const title = sub ? sub.h1 : hub.h1
  const photos = bannerItems(items)
  return (
    <section className="brand-surface">
      <div className="container mx-auto flex items-center gap-10 px-4 py-6 md:py-8">
        <div className="min-w-0 flex-1">
          <Breadcrumbs hub={hub} sub={sub} />
          <h1 className="mt-3 text-[28px] font-bold leading-[1.15] text-white md:text-[38px]">{title}</h1>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.65] text-white/85">{sub ? sub.intro : hub.intro[0]}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to={quoteHref(title)}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-4 sm:px-5 text-[15px] font-semibold text-[#004672] transition-colors hover:bg-white/90"
            >
              <FileText size={17} aria-hidden />
              Ask for quotation
            </Link>
            <a
              href="#products-heading"
              className="inline-flex h-11 items-center rounded-lg px-4 text-[15px] font-semibold text-white sm:px-5 ring-1 ring-inset ring-white/45 transition-colors hover:bg-white/10"
            >
              See {items.length} products
            </a>
          </div>
        </div>
        {photos.length === 3 && (
          <div className="hidden shrink-0 grid-cols-2 gap-3 lg:grid lg:w-[380px]" aria-hidden>
            {photos.map((p, i) => (
              <span key={p.href} className={`flex items-center justify-center rounded-xl bg-white p-2 ${i === 0 ? "col-span-2 h-[150px]" : "h-[110px]"}`}>
                <img src={p.image} alt="" width={280} height={110} className="h-full w-full object-contain" />
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/** What a buyer wants settled before asking for a price. Confirmed facts only. */
const Assurances = () => (
  <ul className="container mx-auto grid gap-x-8 gap-y-2 px-4 py-3.5 text-[14px] text-ink-body sm:grid-cols-3">
    {[
      { icon: BadgeCheck, text: "Authorized partner for the brands we sell" },
      { icon: Truck, text: "Delivery to Africa in 2–6 business days" },
      { icon: FileText, text: "Lower prices for bulk orders, on quotation" },
    ].map(({ icon: Icon, text }) => (
      <li key={text} className="flex items-center gap-2.5">
        <Icon size={18} className="shrink-0 text-link" aria-hidden />
        {text}
      </li>
    ))}
  </ul>
)

/** Hub pages: subcategories as photo tiles. */
const SubTiles = ({ hub }: { hub: CategoryHub }) => (
  <section aria-labelledby="shop-by-type" className="container mx-auto px-4 pt-7">
    <h2 id="shop-by-type" className="text-[20px] font-semibold text-ink">
      Choose a type
    </h2>
    <ul className={`mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 ${hub.subs.length > 3 ? "lg:grid-cols-6" : hub.subs.length === 2 ? "sm:!grid-cols-2" : ""}`}>
      {hub.subs.map((sub) => {
        const items = categoryItems(hub, sub)
        const cover = items.find((p) => p.image)
        return (
          <li key={sub.slug}>
            <Link to={subPath(hub, sub)} className="group flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-line transition hover:ring-brand-300">
              <span className="relative block h-[130px] bg-white sm:h-[160px]">
                {cover && <img src={cover.image} alt={cover.name} width={160} height={120} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-2" />}
              </span>
              <span className="border-t border-line px-3 py-3">
                <span className="block text-[14.5px] font-semibold leading-snug text-ink group-hover:text-link">{sub.name}</span>
                <span className="tabular mt-0.5 block text-[13px] text-ink-grey">{items.length} products</span>
              </span>
            </Link>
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

type FilterGroup = "brand" | "ports" | "power" | "speed" | "management"
type Filters = Record<FilterGroup, string[]>
const NO_FILTERS: Filters = { brand: [], ports: [], power: [], speed: [], management: [] }
const GROUPS: { key: FilterGroup; title: string; values: (i: ListItem) => string[]; order?: string[] }[] = [
  { key: "brand", title: "Brand", values: (i) => (i.brand ? [i.brand] : []) },
  {
    key: "ports",
    title: "Ports",
    values: (i) => (i.facets.ports ? PORT_RANGES.filter((r) => r.test(i.facets.ports as number)).map((r) => r.label) : []),
    order: PORT_RANGES.map((r) => r.label),
  },
  { key: "power", title: "PoE and uplinks", values: (i) => [i.facets.poe ? "PoE" : "", i.facets.tenGig ? "10G or SFP+" : ""].filter(Boolean) },
  { key: "speed", title: "Port speed", values: (i) => (i.facets.speed ? [i.facets.speed] : []), order: ["Fast Ethernet", "Gigabit", "2.5G", "10G"] },
  { key: "management", title: "Management", values: (i) => (i.facets.management ? [i.facets.management] : []), order: ["Unmanaged", "Smart", "Managed"] },
]

const matches = (item: ListItem, filters: Filters, query: string, skip?: FilterGroup) =>
  GROUPS.every((g) => g.key === skip || !filters[g.key].length || g.values(item).some((v) => filters[g.key].includes(v))) &&
  query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => `${item.name} ${item.brand}`.toLowerCase().includes(word))

const SORTS = [
  { value: "default", label: "Recommended" },
  { value: "name", label: "Name: A to Z" },
  { value: "ports_asc", label: "Ports: low to high" },
  { value: "ports_desc", label: "Ports: high to low" },
] as const
type Sort = (typeof SORTS)[number]["value"]

const sortItems = (items: ListItem[], sort: Sort) => {
  if (sort === "default") return items
  if (sort === "name") return [...items].sort((a, b) => a.name.localeCompare(b.name))
  // Products whose name gives no port count go last either way.
  const dir = sort === "ports_asc" ? 1 : -1
  return [...items].sort((a, b) => {
    if (!a.facets.ports || !b.facets.ports) return Number(!a.facets.ports) - Number(!b.facets.ports)
    return dir * (a.facets.ports - b.facets.ports)
  })
}

const FilterPanel = ({ items, filters, query, onToggle }: { items: ListItem[]; filters: Filters; query: string; onToggle: (group: FilterGroup, value: string) => void }) => (
  <div className="divide-y divide-line">
    {GROUPS.map((g) => {
      const counts = new Map<string, number>()
      for (const i of items) for (const v of g.values(i)) if (!counts.has(v)) counts.set(v, 0)
      // A filter that cannot narrow the list is noise.
      if (counts.size < 2 && !(g.key === "power" && counts.size)) return null
      for (const i of items) if (matches(i, filters, query, g.key)) for (const v of g.values(i)) counts.set(v, (counts.get(v) ?? 0) + 1)
      const values = [...counts.keys()].sort((a, b) => (g.order ? g.order.indexOf(a) - g.order.indexOf(b) : a.localeCompare(b)))
      return (
        <fieldset key={g.key} className="py-4 first:pt-0">
          <legend className="float-left mb-2 w-full text-[14.5px] font-semibold text-ink">{g.title}</legend>
          <div className="clear-both space-y-0.5">
            {values.map((v) => {
              const count = counts.get(v) ?? 0
              const checked = filters[g.key].includes(v)
              return (
                <label
                  key={v}
                  className={`flex min-h-[34px] cursor-pointer items-center gap-2.5 text-[14px] ${count || checked ? "text-ink-body hover:text-ink" : "text-ink-grey opacity-60"}`}
                >
                  <input type="checkbox" checked={checked} onChange={() => onToggle(g.key, v)} className="h-[18px] w-[18px] shrink-0 cursor-pointer accent-[#0b6fb3]" />
                  <span className="min-w-0 flex-1">{v}</span>
                  <span className="tabular text-[13px] text-ink-grey">{count}</span>
                </label>
              )
            })}
          </div>
        </fieldset>
      )
    })}
  </div>
)

/**
 * Filters beside a product grid. `showAll` renders every product at once: the
 * build-time prerender uses it, so the first HTML response links to each one.
 */
const Listing = ({ items, label, title, showAll }: { items: ListItem[]; label: string; title: string; showAll: boolean }) => {
  const [filters, setFilters] = useState<Filters>(NO_FILTERS)
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<Sort>("default")
  const [shown, setShown] = useState(PAGE_SIZE)
  const [drawer, setDrawer] = useState(false)

  const result = useMemo(() => sortItems(items.filter((i) => matches(i, filters, query.trim())), sort), [items, filters, query, sort])
  const visible = showAll ? result : result.slice(0, shown)
  const active = GROUPS.flatMap((g) => filters[g.key].map((value) => ({ group: g.key, value })))
  const withFilters = items.length > 6

  const toggle = (group: FilterGroup, value: string) => {
    setShown(PAGE_SIZE)
    setFilters((f) => ({ ...f, [group]: f[group].includes(value) ? f[group].filter((v) => v !== value) : [...f[group], value] }))
  }
  const reset = () => {
    setFilters(NO_FILTERS)
    setQuery("")
    setShown(PAGE_SIZE)
  }
  const panel: ReactNode = <FilterPanel items={items} filters={filters} query={query.trim()} onToggle={toggle} />
  const cells = visible.map((p, i) => (
    <li key={p.href} className="flex">
      <ShopCard product={p} priority={i < 4} />
    </li>
  ))
  // Dense grid flow: the products after the help card fill any gap it leaves in a row.
  if (cells.length > HELP_AFTER)
    cells.splice(
      HELP_AFTER,
      0,
      <li key="help" className="col-span-full">
        <HelpCard source="category-help" subject={title} poe={visible.filter((p) => p.facets.poe).length > visible.length / 2} />
      </li>,
    )

  return (
    <section aria-labelledby="products-heading" className="container mx-auto px-4 pt-7">
      <div className={withFilters ? "lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-8" : ""}>
        {withFilters && (
          <aside aria-label="Filters" className="hidden lg:block">
            <div className="sticky top-[124px] max-h-[calc(100vh-140px)] overflow-y-auto rounded-xl bg-card px-4 py-4 ring-1 ring-line">{panel}</div>
          </aside>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="products-heading" className="scroll-mt-32 text-[20px] font-semibold text-ink">
              {label}
            </h2>
            <p className="tabular text-[14px] text-ink-body" aria-live="polite">
              {result.length} {result.length === 1 ? "product" : "products"}
            </p>
          </div>

          {withFilters && (
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDrawer(true)}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-card px-4 text-[14.5px] font-semibold text-ink ring-1 ring-line sm:flex-none lg:hidden"
              >
                <SlidersHorizontal size={17} aria-hidden />
                Filters{active.length > 0 && <span className="tabular rounded-full bg-brand-700 px-2 text-[12.5px] text-white">{active.length}</span>}
              </button>
              <label className="relative flex h-11 flex-1 items-center rounded-lg bg-card ring-1 ring-line sm:order-last sm:flex-none">
                <span className="sr-only">Sort products</span>
                <ArrowDownUp size={16} className="pointer-events-none absolute left-3 text-ink-grey" aria-hidden />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="h-full w-full cursor-pointer appearance-none rounded-lg bg-transparent pl-9 pr-6 text-[13.5px] sm:pr-9 sm:text-[14px] text-ink [&>option]:bg-card"
                >
                  {SORTS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-3 text-ink-grey" aria-hidden />
              </label>
              <label className="relative flex h-11 w-full items-center rounded-lg bg-card ring-1 ring-line focus-within:ring-2 focus-within:ring-brand-300 sm:w-auto sm:min-w-[260px] sm:flex-1">
                <span className="sr-only">Search in {label.toLowerCase()}</span>
                <Search size={17} className="pointer-events-none absolute left-3 text-ink-grey" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setShown(PAGE_SIZE)
                  }}
                  placeholder="Search by model or feature"
                  className="h-full w-full rounded-lg !bg-transparent pl-10 pr-3 text-[14.5px] text-ink outline-none placeholder:text-ink-grey"
                />
              </label>
            </div>
          )}

          {active.length > 0 && (
            <ul className="mt-3 flex flex-wrap items-center gap-2" aria-label="Active filters">
              {active.map((a) => (
                <li key={a.group + a.value}>
                  <button
                    type="button"
                    onClick={() => toggle(a.group, a.value)}
                    aria-label={`Remove filter: ${a.value}`}
                    className="flex h-9 items-center gap-1.5 rounded-full bg-brand-700/10 pl-3.5 pr-2.5 text-[13.5px] text-ink ring-1 ring-inset ring-brand-700/25 hover:bg-brand-700/20"
                  >
                    {a.value}
                    <X size={15} aria-hidden />
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={reset} className="h-9 px-2 text-[13.5px] font-medium text-link hover:underline">
                  Clear all
                </button>
              </li>
            </ul>
          )}

          {result.length ? (
            <ul className={`mt-4 grid grid-flow-row-dense grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 ${withFilters ? "xl:grid-cols-4" : "lg:grid-cols-4"}`}>{cells}</ul>
          ) : (
            <div className="mt-4 rounded-xl bg-card px-6 py-10 text-center ring-1 ring-line">
              <p className="text-[17px] font-semibold text-ink">No listed product matches</p>
              <p className="mx-auto mt-1.5 max-w-[52ch] text-[14.5px] text-ink-body">
                We can often supply models that are not on the site. Send us the model number, or clear the filters to see everything.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link to={buildQuoteHref("category-no-match", query.trim() || title)} className="inline-flex h-11 items-center rounded-lg bg-brand-700 px-5 text-[14.5px] font-semibold text-white hover:bg-brand-600">
                  Ask for quotation
                </Link>
                <button type="button" onClick={reset} className="h-11 rounded-lg px-5 text-[14.5px] font-semibold text-ink ring-1 ring-line hover:ring-brand-300">
                  Clear filters
                </button>
              </div>
            </div>
          )}

          {visible.length < result.length && (
            <div className="mt-7 text-center">
              <p className="tabular text-[13.5px] text-ink-grey">
                Showing {visible.length} of {result.length}
              </p>
              <button
                type="button"
                onClick={() => setShown((n) => n + PAGE_SIZE)}
                className="mt-2 inline-flex h-11 items-center rounded-lg bg-card px-8 text-[14.5px] font-semibold text-ink ring-1 ring-line transition hover:ring-brand-300"
              >
                Show {Math.min(PAGE_SIZE, result.length - visible.length)} more
              </button>
            </div>
          )}
        </div>
      </div>

      {withFilters && (
        <Sheet open={drawer} onOpenChange={setDrawer}>
          <SheetContent side="left" className="flex w-[86%] flex-col gap-0 bg-card p-0 lg:hidden">
            <SheetTitle className="border-b border-line px-5 py-4 text-[18px] font-semibold text-ink">Filters</SheetTitle>
            <SheetDescription className="sr-only">Narrow the product list</SheetDescription>
            <div className="flex-1 overflow-y-auto px-5 py-4">{panel}</div>
            <div className="flex gap-3 border-t border-line p-4">
              <button type="button" onClick={reset} className="h-12 rounded-lg px-4 text-[15px] font-semibold text-ink ring-1 ring-line">
                Clear
              </button>
              <button type="button" onClick={() => setDrawer(false)} className="h-12 flex-1 rounded-lg bg-brand-700 text-[15px] font-semibold text-white">
                Show {result.length} {result.length === 1 ? "product" : "products"}
              </button>
            </div>
          </SheetContent>
        </Sheet>
      )}
    </section>
  )
}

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
            {priceNote && (
              <div className="rounded-2xl bg-card p-5 ring-1 ring-line md:p-6">
                <h2 className="text-[18px] font-semibold leading-snug text-ink">{priceNote.title}</h2>
                <div className="mt-2 space-y-2.5 text-[14.5px] leading-[1.65] text-ink-body">
                  {priceNote.text.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
                {priceNote.links && (
                  <ul className="mt-4 divide-y divide-line border-t border-line">
                    {priceNote.links.map(([label, href]) => (
                      <li key={href}>
                        <Link to={href} className="flex min-h-[44px] items-center py-2 text-[14.5px] font-medium text-link hover:underline">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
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
    <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-5">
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
export const CategoryBody = ({ hub, sub, showAll = false }: { hub: CategoryHub; sub: SubCategory | null; showAll?: boolean }) => {
  const items = useMemo(() => categoryItems(hub, sub), [hub, sub])
  const title = sub ? sub.h1 : hub.h1
  const name = sub ? sub.name : hub.name
  return (
    <div className="pb-14">
      <Banner hub={hub} sub={sub} items={items} />
      {sub && hub.subs.length > 1 ? <SubNav hub={hub} current={sub.slug} /> : null}
      <Assurances />
      {!sub && hub.subs.length > 1 && <SubTiles hub={hub} />}

      <Listing key={sub?.slug ?? hub.slug} items={items} label={`All ${lowerName(name)}`} title={title} showAll={showAll} />

      <BuyingHelp hub={hub} sub={sub} title={title} />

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
