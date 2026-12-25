import { useEffect, useState } from "react"
import { REMOVED_PRODUCT_IDS } from "@/lib/removedProducts"
import type { CardProduct } from "../productCard"

const STORAGE_KEY = "hamtos_recently_viewed"
const LIMIT = 12
const EVENT = "hamtos:recently-viewed"

/**
 * Products this browser has opened, newest first. Kept on the visitor's own
 * device only (localStorage), never sent anywhere, and read defensively: the
 * store can be empty, full, or refuse access in private windows.
 */
export const readRecentlyViewed = (): CardProduct[] => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]")
    return Array.isArray(parsed) ? (parsed as CardProduct[]).filter((item) => item?.id && item?.name && !REMOVED_PRODUCT_IDS.has(String(item.id))) : []
  } catch {
    return []
  }
}

const remember = (product: CardProduct) => {
  try {
    const rest = readRecentlyViewed().filter((item) => item.id !== product.id)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([product, ...rest].slice(0, LIMIT)))
    window.dispatchEvent(new Event(EVENT))
  } catch {
    // Storage full or blocked: the history is a convenience, so skip it.
  }
}

/** Rendered on the product page: records the visit once the product is known. */
export const RecordRecentlyViewed = ({ product }: { product: CardProduct }) => {
  const { id, name, image, price, originalPrice, discountPercent, inStock, slug } = product
  useEffect(() => {
    if (!id || !name) return
    remember({ id, name, image, price, originalPrice, discountPercent, inStock, slug })
  }, [id, name, image, price, originalPrice, discountPercent, inStock, slug])
  return null
}

/** The visitor's history, kept current if another tab adds to it. */
export const useRecentlyViewed = () => {
  const [items, setItems] = useState<CardProduct[]>([])
  useEffect(() => {
    const load = () => setItems(readRecentlyViewed())
    load()
    window.addEventListener(EVENT, load)
    window.addEventListener("storage", load)
    return () => {
      window.removeEventListener(EVENT, load)
      window.removeEventListener("storage", load)
    }
  }, [])
  return items
}
