import { createElement, lazy, Suspense, useState, type ComponentType } from "react"
import { loadBrandModels } from "@/content/models/load"

/**
 * Page chunks that are loaded on demand, and which URL needs which chunk.
 *
 * main.tsx calls preloadRouteChunk before the first render: createRoot throws
 * away the prerendered HTML as soon as it mounts, so mounting before the page's
 * chunk has arrived would swap finished text for an empty box (a layout shift).
 * React.lazy suspends once even when the chunk is already there, which still
 * paints that empty box, so lazyPage renders a loaded chunk directly.
 */
const CHUNKS = {
  category: () => import("@/pages/CategoryPage").then((m) => m.default),
  partners: () => import("@/pages/PartnersPage").then((m) => m.default),
  ruijie: () => import("@/pages/RuijieReyeePage").then((m) => m.default),
  reyeeModel: () => import("@/pages/RuijieReyeePage").then((m) => m.ReyeeProductPage),
  model: () => import("@/pages/ModelProductPage").then((m) => m.default),
  brand: () => import("@/pages/BrandProductsPage").then((m) => m.default),
} satisfies Record<string, () => Promise<ComponentType>>

type ChunkName = keyof typeof CHUNKS

const loaded: Partial<Record<ChunkName, ComponentType>> = {}

async function loadChunk(name: ChunkName): Promise<ComponentType> {
  const page = await CHUNKS[name]()
  loaded[name] = page
  return page
}

/** A route component for one chunk: rendered at once when loaded, behind a placeholder when not. */
export function lazyPage(name: ChunkName): ComponentType {
  const Lazy = lazy(async () => ({ default: await loadChunk(name) }))
  // Decided once per mount, so a chunk that finishes loading later does not
  // swap the component type and remount the page.
  return function LazyPage() {
    const [Page] = useState<ComponentType>(() => loaded[name] ?? Lazy)
    return <Suspense fallback={<div className="min-h-[60vh]" />}>{createElement(Page)}</Suspense>
  }
}

/** The chunk a path renders with, or null when the page is in the entry bundle. */
export function routeChunkFor(pathname: string): ChunkName | null {
  const [first, second, third, ...rest] = pathname.split("/").filter(Boolean)
  if (rest.length) return null
  if (first === "category" && second) return "category"
  if (first === "partners" && !second) return "partners"
  if (first === "brand" && second) {
    if (second === "ruijie-reyee") return third ? "reyeeModel" : "ruijie"
    if (!third) return "brand"
    // /brand/<id>/products only redirects (LegacyBrandRedirect).
    return third === "products" ? null : "model"
  }
  return null
}

/** Resolves when the page's chunk is ready. Never rejects: on a failed download the app still mounts. */
export async function preloadRouteChunk(pathname: string): Promise<void> {
  const name = routeChunkFor(pathname)
  if (!name) return
  try {
    // A model page also needs its brand's model data (src/content/models).
    const brand = name === "model" ? pathname.split("/").filter(Boolean)[1] : null
    await Promise.all([loadChunk(name), brand ? loadBrandModels(brand) : null])
  } catch {
    // The lazy page asks for the chunk again and reports the error itself.
  }
}
