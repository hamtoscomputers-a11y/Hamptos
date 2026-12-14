import { useEffect, useState } from "react"
import type { ProductContent } from "./productContentTypes"

type Lookup = (id: string | number | undefined | null) => ProductContent | undefined

// The Phase 2 copy is ~210 KB of source, so it is a separate chunk that only
// the product page downloads (once, then cached). The prerender imports
// productContent.ts directly, so raw HTML is unaffected.
let lookup: Lookup | null = null
let pending: Promise<Lookup> | null = null

function loadLookup(): Promise<Lookup> {
  if (!pending) {
    pending = import("./productContent").then((m) => {
      lookup = m.getProductContent
      return lookup
    })
  }
  return pending
}

/**
 * Returns `ready` once the copy chunk has loaded and `content` for the given
 * ERP product id (undefined when the product has no Phase 2 copy). Start it
 * as early as possible so it loads alongside the product API request.
 */
export function useProductContent(id: string | number | undefined | null): {
  ready: boolean
  content: ProductContent | undefined
} {
  const [fn, setFn] = useState<Lookup | null>(() => lookup)
  useEffect(() => {
    if (fn) return
    let alive = true
    loadLookup().then((l) => {
      if (alive) setFn(() => l)
    })
    return () => {
      alive = false
    }
  }, [fn])
  return { ready: !!fn, content: fn ? fn(id) : undefined }
}
