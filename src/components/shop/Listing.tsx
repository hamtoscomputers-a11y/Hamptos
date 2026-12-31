import { useMemo, useState, type ReactNode } from "react"
import { Link, useLocation } from "react-router-dom"
import { ArrowDownUp, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react"
import { HelpCard } from "@/components/quote/HelpCard"
import { ShopCard } from "@/components/ShopCard"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import type { ListItem } from "@/content/shopItems"
import { PORT_RANGES } from "@/lib/productFacets"
import { quoteHref as buildQuoteHref } from "@/lib/quote"

const PAGE_SIZE = 24
/** The help card sits after this many products, once the first rows have been seen. */
const HELP_AFTER = 8
/** The prerendered page shows this many cards; a longer list goes on as plain links, or the HTML would pass 1.5 MB. */
const MAX_PRERENDERED_CARDS = 96

type FilterGroup = "type" | "brand" | "ports" | "power" | "speed" | "management"
type Filters = Record<FilterGroup, string[]>
const NO_FILTERS: Filters = { type: [], brand: [], ports: [], power: [], speed: [], management: [] }
const GROUPS: { key: FilterGroup; title: string; values: (i: ListItem) => string[]; order?: string[] }[] = [
  { key: "type", title: "Product type", values: (i) => i.types ?? [] },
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

const NameLinks = ({ items }: { items: ListItem[] }) => (
  <ul className="mt-6 grid gap-x-6 gap-y-2 text-[14px] sm:grid-cols-2">
    {items.map((p) => (
      <li key={p.href}>
        <Link to={p.href} className="text-link hover:underline">
          {p.name}
        </Link>
      </li>
    ))}
  </ul>
)

/**
 * Filters beside a product grid. `showAll` lists every product at once: the
 * build-time prerender uses it, so the first HTML response links to each one.
 */
export const Listing = ({ items, label, title, showAll }: { items: ListItem[]; label: string; title: string; showAll: boolean }) => {
  const location = useLocation()
  const [filters, setFilters] = useState<Filters>(() => {
    // A brand page links here with its brand already chosen.
    const brand = (location.state as { brand?: string } | null)?.brand
    return brand && items.some((i) => i.brand === brand) ? { ...NO_FILTERS, brand: [brand] } : NO_FILTERS
  })
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<Sort>("default")
  const [shown, setShown] = useState(PAGE_SIZE)
  const [drawer, setDrawer] = useState(false)

  const result = useMemo(() => sortItems(items.filter((i) => matches(i, filters, query.trim())), sort), [items, filters, query, sort])
  const visible = result.slice(0, showAll ? MAX_PRERENDERED_CARDS : shown)
  const linksOnly = showAll ? result.slice(MAX_PRERENDERED_CARDS) : []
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

          {linksOnly.length > 0 && (
            <NameLinks items={linksOnly} />
          )}

          {!showAll && visible.length < result.length && (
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
              {/* The rest as plain links, so every product stays reachable from
                  the page (for people and crawlers) without 400 cards in it. */}
              <details className="mt-6 text-left">
                <summary className="mx-auto w-fit cursor-pointer text-[14px] font-medium text-link hover:underline">
                  List the other {result.length - visible.length} by name
                </summary>
                <NameLinks items={result.slice(visible.length)} />
              </details>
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
