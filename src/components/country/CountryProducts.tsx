import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Search } from "lucide-react"
import { ShopCard } from "@/components/ShopCard"
import type { CountryPage } from "@/content/countryPages"
import { mergeItems, mixedItems } from "@/content/shopItems"
import { quoteHref } from "@/lib/quote"

const STEP = 20
const ALL = "All"

/** The order brands take turns in; any other brand follows. */
const BRANDS = ["Ubiquiti", "TP-Link", "MikroTik", "Grandstream", "Ruijie Reyee", "D-Link"]
/** The country's own favourite brands lead the list, in the order its page names them. */
const brandOrder = (page: CountryPage) => {
  const rank = (brand: string) => {
    const i = page.brands.findIndex((b) => b.name.includes(brand.split(" ").pop()!))
    return i < 0 ? page.brands.length : i
  }
  return [...BRANDS].sort((a, b) => rank(a) - rank(b))
}

/** Products for one country: a type filter, a search box and twenty at a time. */
export const CountryProducts = ({ page }: { page: CountryPage }) => {
  const groups = useMemo(() => {
    const order = brandOrder(page)
    const own = page.sections.map((s) => ({ tab: s.tab, items: mixedItems(s.cats, order) }))
    const featured = page.products.map(([, slug]) => `/product/${slug}`)
    return [{ tab: ALL, items: mergeItems(featured, own.map((g) => g.items)) }, ...own]
  }, [page])
  const [tab, setTab] = useState(ALL)
  const [query, setQuery] = useState("")
  const [shown, setShown] = useState(STEP)

  const words = query.trim().toLowerCase().split(/\s+/)
  const result = (groups.find((g) => g.tab === tab)?.items ?? []).filter((i) => {
    const name = `${i.name} ${i.brand}`.toLowerCase()
    return words.every((w) => name.includes(w))
  })
  const visible = result.slice(0, shown)

  return (
    <section id="products" aria-labelledby="products-heading" className="container mx-auto scroll-mt-28 px-4 py-10 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h2 id="products-heading" className="text-[24px] font-semibold leading-tight text-ink md:text-[30px]">
            Products we deliver to {page.country}
          </h2>
          <p className="mt-2 text-[15.5px] text-ink-body">Ask about one product, or add several to a list and send one request.</p>
        </div>
        <label className="relative flex h-12 w-full items-center rounded-lg bg-card ring-1 ring-line focus-within:ring-2 focus-within:ring-brand-300 sm:w-[320px]">
          <span className="sr-only">Search these products</span>
          <Search size={17} className="pointer-events-none absolute left-3.5 text-ink-grey" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setShown(STEP)
            }}
            placeholder="Search by model or brand"
            className="h-full w-full rounded-lg !bg-transparent pl-10 pr-3 text-[15px] text-ink outline-none placeholder:text-ink-grey"
          />
        </label>
      </div>

      <div role="group" aria-label="Product type" className="scrollbar-hidden -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0">
        {groups.map((g) => (
          <button
            key={g.tab}
            type="button"
            aria-pressed={g.tab === tab}
            onClick={() => {
              setTab(g.tab)
              setShown(STEP)
            }}
            className={`h-11 shrink-0 rounded-full px-4 text-[14.5px] font-medium transition-colors ${
              g.tab === tab ? "bg-brand-700 text-white" : "bg-card text-ink ring-1 ring-inset ring-line hover:ring-brand-300"
            }`}
          >
            {g.tab} <span className={`tabular text-[13px] ${g.tab === tab ? "text-white/75" : "text-ink-grey"}`}>{g.items.length}</span>
          </button>
        ))}
      </div>

      {visible.length ? (
        <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {visible.map((p) => (
            <li key={p.href} className="flex">
              <ShopCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-xl bg-card px-6 py-10 text-center ring-1 ring-line">
          <p className="text-[17px] font-semibold text-ink">Nothing listed for “{query.trim()}”</p>
          <p className="mx-auto mt-1.5 max-w-[52ch] text-[15px] text-ink-body">We can often supply models that are not on the site. Send us the model number and we will check it.</p>
          <Link
            to={quoteHref("country-no-match", query.trim())}
            className="mt-5 inline-flex h-11 items-center rounded-lg bg-brand-700 px-5 text-[14.5px] font-semibold text-white hover:bg-brand-600"
          >
            Ask for quotation
          </Link>
        </div>
      )}

      {visible.length > 0 && (
        <div className="mt-8 text-center">
          <p className="tabular text-[14px] text-ink-grey" aria-live="polite">
            Showing {visible.length} of {result.length}
          </p>
          {visible.length < result.length && (
            <button
              type="button"
              onClick={() => setShown((n) => n + STEP)}
              className="mt-3 inline-flex h-12 items-center rounded-lg bg-card px-8 text-[15px] font-semibold text-ink ring-1 ring-line transition hover:ring-brand-300"
            >
              Show {Math.min(STEP, result.length - visible.length)} more
            </button>
          )}
        </div>
      )}
    </section>
  )
}
