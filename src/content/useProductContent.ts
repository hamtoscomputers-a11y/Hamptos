import { useEffect, useState } from "react"
import type { ProductContent } from "./productContentTypes"

type Trail = { name: string; path: string }[]
type Copy = Record<number, ProductContent>
type Id = string | number | undefined | null

const NO_TRAIL: Trail = []

// The product copy is ~300 KB of source, so it is one chunk per brand and a
// product page downloads only its own brand's. The category list behind the
// breadcrumb trail (~150 KB) loads the same way, from the chunk the category
// pages use. The prerender imports all of it directly, so raw HTML is unaffected.
// Keyed by ERP brand id; `slug` is how that brand's product slugs start.
const BRANDS: Record<string, { slug: string; load: () => Promise<{ COPY: Copy }> }> = {
  "21": { slug: "d-link-", load: () => import("./productCopy/dLink") },
  "26": { slug: "tplink-", load: () => import("./productCopy/tpLink") },
  "27": { slug: "ubiquiti-", load: () => import("./productCopy/ubiquiti") },
  "28": { slug: "mikrotik-", load: () => import("./productCopy/mikroTik") },
  "29": { slug: "grandstream-", load: () => import("./productCopy/grandstream") },
  "30": { slug: "dahua-", load: () => import("./productCopy/dahua") },
  "31": { slug: "hikvision-", load: () => import("./productCopy/hikvision") },
  "33": { slug: "huawei-", load: () => import("./productCopy/huawei") },
}

const loadedCopy: Record<string, Copy> = {}
let trailFor: ((id: string | number | undefined) => Trail) | null = null

const hasCopy = (brand: string) => !(brand in BRANDS) || brand in loadedCopy
const isReady = (brand: string) => trailFor !== null && hasCopy(brand)

/** Loads a brand's copy and the category list. A brand without copy only needs the list. */
async function load(brand: string): Promise<void> {
  await Promise.all([
    hasCopy(brand) ? null : BRANDS[brand].load().then((m) => void (loadedCopy[brand] = m.COPY)),
    trailFor ? null : import("./categories").then((m) => void (trailFor = m.categoryTrailFor)),
  ])
}

/**
 * Called before the first render on a direct product visit
 * (src/lib/routeChunks.tsx), when only the slug is known. If the slug does not
 * name the brand, the hook below loads the copy once the product has arrived.
 */
export function preloadProductContent(slug: string): Promise<void> {
  const brand = Object.keys(BRANDS).find((id) => slug.startsWith(BRANDS[id].slug))
  return load(brand ?? "")
}

/**
 * Returns `ready` once the brand's copy and the category list have loaded,
 * `content` for the given ERP product id (undefined when the product has no
 * written copy) and the category breadcrumb `trail` (empty when the product is
 * not in a category).
 */
export function useProductContent(
  id: Id,
  brandId: Id,
): {
  ready: boolean
  content: ProductContent | undefined
  trail: Trail
} {
  const brand = String(brandId ?? "")
  const ready = isReady(brand)
  const [, rerender] = useState(0)
  useEffect(() => {
    if (ready) return
    let alive = true
    load(brand).then(() => {
      if (alive) rerender((n) => n + 1)
    })
    return () => {
      alive = false
    }
  }, [ready, brand])
  if (!ready || !trailFor) return { ready: false, content: undefined, trail: NO_TRAIL }
  return { ready: true, content: loadedCopy[brand]?.[Number(id)], trail: trailFor(id ?? undefined) }
}
