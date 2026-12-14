import { useState } from "react"
import { ChevronRight, FileText } from "lucide-react"
import { Link } from "react-router-dom"
import { useWebsiteBrands } from "@/api/hooks/useProducts"
import { STORE_RANGES, type StoreRange } from "@/components/home/storefront/ranges"
import { useRangeProducts } from "@/components/home/storefront/useRangeProducts"
import { formatAed } from "@/components/home/productCard"
import { createSlug } from "@/lib/utils"
import { readBrands, type ErpCategory } from "@/components/home/storefront/types"
import { brandDisplayName, brandPath, displayProductName } from "@/lib/brands"

interface MegaMenuProps {
  categories: ErpCategory[]
  onNavigate: () => void
}

const count = (category: ErpCategory) => Number(category.product_count) || 0

/**
 * ERP categories that hold products and whose names belong to the range.
 * The ERP keeps most of the catalogue under one category, so many ranges
 * have none — the column is simply left out then, never padded.
 */
const categoriesFor = (range: StoreRange, categories: ErpCategory[]) =>
  categories
    .flatMap((category) => [category, ...(category.children ?? []).map((child) => ({ ...child, parentId: category.id }))])
    .filter((category) => count(category) > 0 && range.categoryKeywords.test(category.name))
    .slice(0, 6) as (ErpCategory & { parentId?: string })[]

const RangePane = ({ range, categories, onNavigate }: { range: StoreRange } & MegaMenuProps) => {
  const { products, isLoading } = useRangeProducts(range, 4)
  const { data: brandData } = useWebsiteBrands()
  const brands = readBrands(brandData).slice(0, 8)
  const related = categoriesFor(range, categories)

  return (
    <div className="grid min-h-[340px] flex-1 grid-cols-[minmax(0,1fr)_220px] gap-8 p-6">
      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-[18px] font-semibold text-ink">{range.label}</p>
          <Link to={range.href} onClick={onNavigate} className="text-[13px] font-semibold text-link hover:underline">
            Shop all {range.label.toLowerCase()}
          </Link>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <li key={index} className="h-[188px] animate-pulse rounded-lg bg-fg/[0.04]" />
              ))
            : products.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/product/${createSlug(product.name)}`}
                    state={{ productId: product.id }}
                    onClick={onNavigate}
                    className="group block rounded-lg border border-line bg-card p-2 transition-colors hover:border-brand-300"
                  >
                    <span className="block aspect-[4/3] overflow-hidden rounded-md bg-well">
                      {product.image && (
                        <img src={product.image} alt="" width={160} height={120} loading="lazy" className="h-full w-full object-contain" />
                      )}
                    </span>
                    <span className="mt-2 line-clamp-2 min-h-[34px] text-[12.5px] leading-[17px] text-ink-body group-hover:text-ink">
                      {displayProductName(product.name)}
                    </span>
                    <span className="tabular mt-1 block text-[13px] font-semibold text-ink">
                      {product.price > 0 ? `AED ${formatAed(product.price)}` : "Price on request"}
                    </span>
                  </Link>
                </li>
              ))}
        </ul>

        {related.length > 0 && (
          <div className="mt-5">
            <p className="text-[13px] font-semibold text-ink-grey">Categories</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {related.map((category) => (
                <li key={category.id}>
                  <Link
                    to={
                      category.parentId
                        ? `/products?category=${category.parentId}&parent_id=${category.id}`
                        : `/products?category=${category.id}`
                    }
                    onClick={onNavigate}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] text-ink-body hover:border-brand-300 hover:text-ink"
                  >
                    {category.name}
                    <span className="tabular text-ink-grey">{count(category)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5 border-l border-line pl-6">
        {brands.length > 0 && (
          <div>
            <p className="text-[13px] font-semibold text-ink-grey">Brands</p>
            <ul className="mt-2 space-y-0.5">
              {brands.map((brand) => (
                <li key={brand.id}>
                  <Link
                    to={brandPath(brand.id, brand.name)}
                    onClick={onNavigate}
                    className="block rounded px-2 py-1.5 text-[14px] text-ink-body hover:bg-fg/[0.05] hover:text-ink"
                  >
                    {brandDisplayName(brand.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <Link
          to="/get-quote?source=mega-menu"
          onPointerDown={onNavigate}
          className="mt-auto rounded-lg bg-brand-700/15 p-4 ring-1 ring-inset ring-brand-700/40 hover:bg-brand-700/25"
        >
          <FileText size={18} className="text-link" aria-hidden />
          <span className="mt-2 block text-[14px] font-semibold text-ink">Buying several items?</span>
          <span className="mt-1 block text-[12.5px] leading-snug text-ink-body">Send your list and get one quote.</span>
        </Link>
      </div>
    </div>
  )
}

/**
 * "All categories" mega menu, after the department menus on Microless and
 * Sharaf DG: ranges down the left, and the hovered range's products,
 * categories and brands on the right.
 *
 * Every entry is a real link — keyboard users tab through them, and crawlers
 * reading the rendered header find a link to every range.
 */
const MegaMenu = ({ categories, onNavigate }: MegaMenuProps) => {
  const [active, setActive] = useState(0)
  const range = STORE_RANGES[active]

  return (
    <div className="page-theme flex overflow-hidden rounded-b-xl border border-t-0 border-line bg-raised text-ink shadow-2xl shadow-black/25">
      <ul className="w-60 shrink-0 border-r border-line bg-fg/[0.035] py-2" aria-label="Ranges">
        {STORE_RANGES.map(({ label, icon: Icon, href }, index) => (
          <li key={label}>
            <Link
              to={href}
              onClick={onNavigate}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              aria-current={index === active ? "true" : undefined}
              className={`flex items-center gap-3 px-4 py-2.5 text-[14px] transition-colors ${
                index === active ? "bg-raised text-ink" : "text-ink-body hover:text-ink"
              }`}
            >
              <Icon size={18} strokeWidth={1.75} className={index === active ? "text-link" : "text-ink-grey"} aria-hidden />
              <span className="flex-1">{label}</span>
              <ChevronRight size={15} className={index === active ? "text-ink-grey" : "opacity-0"} aria-hidden />
            </Link>
          </li>
        ))}
        <li className="mt-2 border-t border-line pt-2">
          <Link to="/products" onClick={onNavigate} className="block px-4 py-2.5 text-[13px] font-semibold text-link hover:underline">
            Browse all products
          </Link>
        </li>
        <li>
          <Link to="/partners" onClick={onNavigate} className="block px-4 py-2.5 text-[13px] font-semibold text-link hover:underline">
            Our brand partners
          </Link>
        </li>
      </ul>
      <RangePane key={range.label} range={range} categories={categories} onNavigate={onNavigate} />
    </div>
  )
}

export default MegaMenu
