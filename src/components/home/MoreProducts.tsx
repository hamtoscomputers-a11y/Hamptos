import { useMemo, useState } from "react"
import { ShopCard } from "@/components/ShopCard"
import { useInViewOnce } from "@/hooks/useInViewOnce"
import { HOME_ROWS, type HomeRow } from "./homeRows"
import { useShopItems } from "./useMixedProducts"

/** Fills whole lines at two, three and five cards across. */
const STEP = 30
/** Cards each category row above already shows. */
const SHOWN_ABOVE = 30
const ALL = "All"
const ROWS: HomeRow[] = Object.values(HOME_ROWS)
const GRID = "mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-5"

/**
 * The long product list near the foot of the homepage: every category and
 * brand mixed, thirty at a time, with a filter for one category (Ikshama,
 * 26 Dec 2026: the homepage should show a lot of products).
 */
const MoreProducts = () => {
  const { ref, inView } = useInViewOnce<HTMLElement>()
  const { shop, error } = useShopItems(inView)
  const [tab, setTab] = useState(ALL)
  const [shown, setShown] = useState(STEP)

  const groups = useMemo(
    () =>
      shop && [
        { tab: ALL, items: shop.homeMix(ROWS.map((r) => r.all.cats), SHOWN_ABOVE) },
        ...ROWS.map((r) => ({ tab: r.title, items: shop.homeMix([r.all.cats], SHOWN_ABOVE) })),
      ],
    [shop],
  )
  if (error) return null

  const items = groups?.find((g) => g.tab === tab)?.items ?? []
  const visible = items.slice(0, shown)

  return (
    <section ref={ref} aria-labelledby="more-products-heading" className="container mx-auto px-4 py-8 md:py-12">
      <h2 id="more-products-heading" className="text-[22px] font-semibold leading-tight tracking-[-0.01em] text-ink md:text-[24px]">
        More products from every category
      </h2>
      <p className="mt-1 text-[14px] leading-[20px] text-ink-grey">Ask about one product, or add several to a list and send one request.</p>

      <div role="group" aria-label="Category" className="scrollbar-hidden -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 py-px sm:mx-0 sm:flex-wrap sm:px-0">
        {[ALL, ...ROWS.map((r) => r.title)].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={label === tab}
            onClick={() => {
              setTab(label)
              setShown(STEP)
            }}
            className={`inline-flex h-9 shrink-0 items-center rounded-full border px-4 text-[13.5px] font-medium transition-colors ${
              label === tab ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-card text-ink-body hover:border-brand-300 hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {groups ? (
        <>
          <ul className={GRID}>
            {visible.map((p) => (
              <li key={p.href} className="flex">
                <ShopCard product={p} />
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <p className="tabular text-[14px] text-ink-grey" aria-live="polite">
              Showing {visible.length} of {items.length.toLocaleString("en")}
            </p>
            {visible.length < items.length && (
              <button
                type="button"
                onClick={() => setShown((n) => n + STEP)}
                className="mt-3 inline-flex h-12 items-center rounded-lg bg-card px-8 text-[15px] font-semibold text-ink ring-1 ring-line transition hover:ring-brand-300"
              >
                Show {Math.min(STEP, items.length - visible.length)} more
              </button>
            )}
          </div>
        </>
      ) : (
        <div className={GRID} role="status" aria-label="Loading products">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="h-[330px] animate-pulse rounded-xl bg-fg/[0.05]" />
          ))}
        </div>
      )}
    </section>
  )
}

export default MoreProducts
