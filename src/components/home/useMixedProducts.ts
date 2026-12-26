import { useEffect, useMemo, useState } from "react"
import type { CardProduct } from "./productCard"

type ShopItems = typeof import("@/content/shopItems")

let loaded: ShopItems | undefined

/**
 * The product list the category pages use. It is a chunk of its own, asked for
 * once `enabled` and shared by every product section on the page.
 */
export const useShopItems = (enabled: boolean) => {
  const [shop, setShop] = useState(loaded)
  const [error, setError] = useState<unknown>()

  useEffect(() => {
    if (!enabled || shop) return
    let live = true
    import("@/content/shopItems")
      .then((m) => {
        loaded = m
        if (live) setShop(m)
      })
      .catch((e) => live && setError(e))
    return () => {
      live = false
    }
  }, [enabled, shop])

  return { shop, error }
}

/** Products of several categories with the brands taking turns. */
export const useMixedProducts = (cats: string[], limit: number, enabled: boolean) => {
  const { shop, error } = useShopItems(enabled)

  return useMemo(() => {
    const items = shop?.homeItems(cats) ?? []
    const products = items.slice(0, limit).map(
      (p): CardProduct => ({
        id: String(p.id ?? p.href),
        name: p.name,
        slug: "",
        href: p.href,
        brand: p.brand,
        image: p.image ?? "",
        price: 0,
        inStock: false,
      }),
    )
    return { products, total: items.length, brands: [...new Set(items.map((p) => p.brand))], isLoading: !shop && !error, error }
  }, [shop, error, cats, limit])
}
