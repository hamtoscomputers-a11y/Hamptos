import { Link } from "react-router-dom"
import { Check, Plus } from "lucide-react"
import { brandDisplayName, displayProductName } from "@/lib/brands"
import { facetChips, productFacets } from "@/lib/productFacets"
import { quoteHref } from "@/lib/quote"
import { toggleQuoteItem, useQuoteList } from "@/lib/quoteList"

export interface ShopCardProduct {
  name: string
  href: string
  image?: string
  brand?: string
  /** ERP id, passed on so the product page can load by id. */
  id?: string | number
  /** "hub/sub" categories, where known: they fill in chips the name leaves out. */
  cats?: string[]
}

/** Tick that puts a product on the quote list. */
export const QuoteListButton = ({ product, className = "", long = false }: { product: ShopCardProduct; className?: string; long?: boolean }) => {
  const added = useQuoteList().some((i) => i.name === product.name)
  const Icon = added ? Check : Plus
  return (
    <button
      type="button"
      onClick={() => toggleQuoteItem({ name: product.name, image: product.image })}
      aria-pressed={added}
      aria-label={long ? undefined : `${added ? "Remove from" : "Add to"} quote list: ${displayProductName(product.name)}`}
      className={`relative z-10 inline-flex items-center justify-center gap-1.5 font-medium transition-colors ${
        added ? "bg-brand-700/10 text-link" : "text-ink-body hover:bg-fg/[0.05] hover:text-ink"
      } ${className}`}
    >
      <Icon size={16} aria-hidden />
      {long ? (added ? "On your quote list" : "Add to quote list") : added ? "On list" : "Add to list"}
    </button>
  )
}

const Chips = ({ product }: { product: ShopCardProduct }) => {
  const chips = facetChips(productFacets(product.name, product.cats))
  if (!chips.length) return null
  return (
    <ul className="mt-2 flex flex-wrap gap-1" aria-label="Key specifications">
      {chips.map((c) => (
        <li key={c} className="rounded bg-fg/[0.05] px-1.5 py-0.5 text-[12px] leading-[18px] text-ink-body">
          {c}
        </li>
      ))}
    </ul>
  )
}

/**
 * The product card of every listing (category pages, All products, brand
 * listings). The whole card opens the product; the two controls at the foot
 * ask for a quotation at once or collect the product for a combined one.
 */
export const ShopCard = ({ product, priority = false }: { product: ShopCardProduct; priority?: boolean }) => {
  const name = displayProductName(product.name)
  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-line transition-shadow hover:shadow-[0_10px_28px_-14px_rgb(0_40_70/0.45)] hover:ring-brand-300">
      <span className="relative block aspect-[5/4] bg-white">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.image ? name : ""}
          width={280}
          height={210}
          loading={priority ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-contain p-3 ${product.image ? "" : "opacity-40"}`}
        />
      </span>
      <div className="flex flex-1 flex-col border-t border-line px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
        {product.brand && <p className="text-[12.5px] text-ink-grey">{brandDisplayName(product.brand)}</p>}
        <h3 className="mt-0.5 line-clamp-3 text-[14px] font-medium leading-[20px] text-ink">
          <Link
            to={product.href}
            state={product.id != null ? { productId: product.id } : undefined}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-link"
          >
            {name}
          </Link>
        </h3>
        <Chips product={product} />
        <div className="mt-auto pt-3">
          <Link
            to={quoteHref("ask-for-product", product.name)}
            className="relative z-10 flex h-10 items-center justify-center rounded-lg bg-brand-700 px-2 text-center text-[13.5px] font-semibold text-white transition-colors hover:bg-brand-600"
          >
            Ask for quotation
          </Link>
          <QuoteListButton product={product} className="mt-1.5 h-9 w-full rounded-lg text-[13px]" />
        </div>
      </div>
    </article>
  )
}

/** The same card as one row, for the list view. */
export const ShopRow = ({ product }: { product: ShopCardProduct }) => {
  const name = displayProductName(product.name)
  return (
    <article className="group relative flex gap-4 overflow-hidden rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300 sm:p-4">
      <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-white p-2 sm:h-32 sm:w-36">
        <img src={product.image || "/placeholder.svg"} alt={product.image ? name : ""} loading="lazy" width={144} height={128} className="max-h-full max-w-full object-contain" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">
          {product.brand && <p className="text-[12.5px] text-ink-grey">{brandDisplayName(product.brand)}</p>}
          <h3 className="mt-0.5 line-clamp-3 text-[15px] font-medium leading-snug text-ink">
            <Link
              to={product.href}
              state={product.id != null ? { productId: product.id } : undefined}
              className="after:absolute after:inset-0 after:content-[''] group-hover:text-link"
            >
              {name}
            </Link>
          </h3>
          <Chips product={product} />
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:w-[180px] sm:flex-col sm:items-stretch">
          <Link
            to={quoteHref("ask-for-product", product.name)}
            className="relative z-10 flex h-10 items-center justify-center rounded-lg bg-brand-700 px-4 text-[13.5px] font-semibold text-white transition-colors hover:bg-brand-600"
          >
            Ask for quotation
          </Link>
          <QuoteListButton product={product} className="h-9 rounded-lg px-3 text-[13px]" />
        </div>
      </div>
    </article>
  )
}
