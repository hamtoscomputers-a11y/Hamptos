import { useState } from "react"
import { useInViewOnce } from "@/hooks/useInViewOnce"
import ProductCarouselSection from "./ProductCarouselSection"
import type { HomeRow } from "./homeRows"
import { useMixedProducts } from "./useMixedProducts"

/** Two lines of fifteen. */
const LIMIT = 30
const ALL = "All"

/** "467 products from TP-Link, Ubiquiti and 7 more brands", counted from the list itself. */
const summary = (total: number, brands: string[]) => {
  const products = `${total} product${total === 1 ? "" : "s"} from `
  if (brands.length === 1) return products + brands[0]
  const rest = brands.length - 4
  return rest > 1
    ? `${products}${brands.slice(0, 4).join(", ")} and ${rest} more brands`
    : `${products}${brands.slice(0, -1).join(", ")} and ${brands[brands.length - 1]}`
}

/** One homepage row: a category's products with the brands mixed, and a tab for each type in it. */
const CategoryRow = ({ row, tone = "light" }: { row: HomeRow; tone?: "light" | "blue" }) => {
  const { ref, inView } = useInViewOnce<HTMLElement>()
  const [active, setActive] = useState(ALL)
  const view = row.tabs.find((t) => t.label === active) ?? row.all
  const { products, total, brands, isLoading, error } = useMixedProducts(view.cats, LIMIT, inView)

  return (
    <ProductCarouselSection
      title={row.title}
      // A blank line while loading keeps the row's height.
      subtitle={isLoading ? "\u00a0" : summary(total, brands)}
      products={products}
      isLoading={isLoading}
      error={error}
      tabs={row.tabs.length ? [{ label: ALL }, ...row.tabs] : []}
      activeTab={active}
      onTabChange={setActive}
      exploreHref={view.href}
      tone={tone}
      lines={2}
      containerRef={ref}
    />
  )
}

export default CategoryRow
