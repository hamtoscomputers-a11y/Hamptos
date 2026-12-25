import { Fragment, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { ShopCard, ShopRow } from "@/components/ShopCard"
import { createSlug } from "@/lib/utils"
import { quoteHref } from "@/lib/quote"

interface Product {
  /** ERP id, or the page path for a model on a static page. */
  id: string
  name: string
  image?: string
  brand?: string
  /** Static page of a model that is not in the ERP. */
  href?: string
}

interface ProductGridProps {
  products: Product[]
  viewMode?: "grid" | "list"
  /** Placeholder cards while the catalogue answers. */
  isLoading?: boolean
  /** Shown across the full width after the first eight products. */
  insert?: ReactNode
  /** What the buyer searched for, passed to the quote form when nothing matches. */
  query?: string
}

const GRID = "grid grid-flow-row-dense grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4"
const INSERT_AFTER = 8

/** The product list of the All products page and the brand fallback listing. */
const ProductGrid = ({ products, viewMode = "grid", isLoading = false, insert, query }: ProductGridProps) => {
  if (isLoading)
    return (
      <div className={`mt-4 ${GRID}`} role="status" aria-label="Loading products">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="animate-pulse overflow-hidden rounded-xl bg-card ring-1 ring-line motion-reduce:animate-none">
            <div className="aspect-[4/3] bg-fg/[0.05]" />
            <div className="space-y-2.5 p-4">
              <div className="h-3 w-1/3 rounded bg-fg/[0.07]" />
              <div className="h-4 rounded bg-fg/[0.07]" />
              <div className="h-4 w-2/3 rounded bg-fg/[0.07]" />
              <div className="!mt-6 h-10 rounded-lg bg-fg/[0.07]" />
            </div>
          </div>
        ))}
      </div>
    )

  const items = (products ?? [])
    .filter((p) => p?.id && p.name)
    .map((p) => ({ id: p.href ? undefined : p.id, name: p.name, image: p.image, brand: p.brand, href: p.href ?? `/product/${createSlug(p.name)}` }))

  if (!items.length)
    return (
      <div className="mt-4 rounded-xl bg-card px-6 py-12 text-center ring-1 ring-line">
        <h2 className="text-[18px] font-semibold text-ink">{query ? `Nothing listed for “${query}”` : "No products match these filters"}</h2>
        <p className="mx-auto mt-2 max-w-[54ch] text-[15px] leading-relaxed text-ink-body">
          We can often supply models that are not on the site. Send us the model number and quantity and we will check it.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to={quoteHref("listing-no-match", query)} className="inline-flex h-11 items-center rounded-lg bg-brand-700 px-5 text-[14.5px] font-semibold text-white hover:bg-brand-600">
            Ask for quotation
          </Link>
          <Link to="/products" className="inline-flex h-11 items-center rounded-lg px-5 text-[14.5px] font-semibold text-ink ring-1 ring-line hover:ring-brand-300">
            See all products
          </Link>
        </div>
      </div>
    )

  return (
    <ul className={`mt-4 ${viewMode === "list" ? "space-y-3" : GRID}`}>
      {items.map((p, i) => (
        <Fragment key={p.id ?? p.href}>
          {insert && i === INSERT_AFTER && <li className="col-span-full">{insert}</li>}
          <li className={viewMode === "list" ? "" : "flex"}>{viewMode === "list" ? <ShopRow product={p} /> : <ShopCard product={p} priority={i < 4} />}</li>
        </Fragment>
      ))}
    </ul>
  )
}

export default ProductGrid
