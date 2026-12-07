import { useMemo } from "react"
import { useProductSearch } from "@/api/hooks/useProducts"
import { toCardProduct, type CardProduct } from "../productCard"
import { rangeSearchParams, type StoreRange } from "./ranges"

/**
 * A range's products, from the shared per-range search cache.
 *
 * `enabled` lets callers hold the request back until it is needed — the mega
 * menu only asks once a range is hovered, the tiles once they near the
 * viewport — since the backend sits on shared hosting with few workers.
 */
export const useRangeProducts = (range: StoreRange, limit: number, enabled = true) => {
  const params = useMemo(() => (enabled ? rangeSearchParams(range.term) : { q: "" }), [enabled, range.term])
  const query = useProductSearch(params as ReturnType<typeof rangeSearchParams>)

  const products = useMemo<CardProduct[]>(() => {
    const rows = ((query.data as { results?: { products?: unknown[] } } | undefined)?.results?.products ?? []) as unknown[]
    return rows
      .map(toCardProduct)
      .filter((product) => product.name && (!range.match || range.match(product.name)))
      .slice(0, limit)
  }, [query.data, range, limit])

  return { products, isLoading: enabled && query.isLoading, error: query.error }
}
