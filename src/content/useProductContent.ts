import { useEffect, useState } from "react"
import type { ProductContent } from "./productContentTypes"

type Trail = { name: string; path: string }[]

type Lookup = (id: string | number | undefined | null) => { content: ProductContent | undefined; trail: Trail }

const NO_TRAIL: Trail = []

// The Phase 2 copy is ~210 KB of source, so it is a separate chunk that only
// the product page downloads (once, then cached). The category list behind the
// breadcrumb trail (~120 KB) loads the same way, from the chunk the category
// pages use. The prerender imports both directly, so raw HTML is unaffected.
let lookup: Lookup | null = null
let pending: Promise<Lookup> | null = null

/** Loads both chunks. Also called before the first render on a direct product visit (src/lib/routeChunks.tsx). */
export function loadProductContent(): Promise<Lookup> {
  if (!pending) {
    pending = Promise.all([import("./productContent"), import("./categories")]).then(([copy, categories]) => {
      lookup = (id) => ({
        content: copy.getProductContent(id),
        trail: categories.categoryTrailFor(id ?? undefined),
      })
      return lookup
    })
  }
  return pending
}

/**
 * Returns `ready` once both chunks have loaded, `content` for the given ERP
 * product id (undefined when the product has no Phase 2 copy) and the category
 * breadcrumb `trail` (empty when the product is not in a category). Start it
 * as early as possible so it loads alongside the product API request.
 */
export function useProductContent(id: string | number | undefined | null): {
  ready: boolean
  content: ProductContent | undefined
  trail: Trail
} {
  const [fn, setFn] = useState<Lookup | null>(() => lookup)
  useEffect(() => {
    if (fn) return
    let alive = true
    loadProductContent().then((l) => {
      if (alive) setFn(() => l)
    })
    return () => {
      alive = false
    }
  }, [fn])
  return fn ? { ready: true, ...fn(id) } : { ready: false, content: undefined, trail: NO_TRAIL }
}
