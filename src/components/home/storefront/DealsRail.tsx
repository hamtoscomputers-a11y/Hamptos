import { useMemo } from "react"
import { useOnSaleProducts } from "@/api/hooks/useProducts"
import { useInViewOnce } from "@/hooks/useInViewOnce"
import ProductCarouselSection from "../ProductCarouselSection"
import { toCardProduct } from "../productCard"

const DEALS_PARAMS = { limit: 12, start: 1 }

const Deals = () => {
  const { data, isLoading, error } = useOnSaleProducts(DEALS_PARAMS)

  // A deal is a product whose promo price really undercuts its price. The
  // on-sale endpoint is trusted for the list but not for that test, so the
  // card mapper's own check decides; nothing is shown as a deal without it.
  const products = useMemo(
    () => (((data as { data?: unknown[] } | undefined)?.data ?? []) as unknown[]).map(toCardProduct).filter((product) => product.name && product.originalPrice),
    [data],
  )

  if (error || (!isLoading && products.length === 0)) return null

  return (
    <ProductCarouselSection
      title="Deals"
      subtitle="Reduced prices on selected stock, while it lasts."
      products={products}
      isLoading={isLoading}
      showExplore={false}
      tone="brand"
    />
  )
}

/**
 * Deals row, after the Sharaf DG and Microless deal strips.
 *
 * Renders only when the ERP has products with a real promo price — the row is
 * absent rather than filled with full-price stock dressed up as deals. Held
 * back until it nears the viewport, like the other below-the-fold rails.
 */
const DealsRail = () => {
  const { ref, inView } = useInViewOnce<HTMLDivElement>()
  return <div ref={ref}>{inView && <Deals />}</div>
}

export default DealsRail
