import { createElement, lazy, Suspense, useState, type ComponentType } from "react"
import { loadModel } from "@/content/models/load"
import { loadBody } from "@/content/blog/load"
import { preloadProductContent } from "@/content/useProductContent"
import { productBySlugQuery, websiteSliderQuery } from "@/api/hooks/useProducts"
import { queryClient } from "@/lib/queryClient"
import { COUNTRY_INDEX } from "@/content/countryIndex"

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
  products: () => import("@/pages/AllProductsPage").then((m) => m.default),
  category: () => import("@/pages/CategoryPage").then((m) => m.default),
  partners: () => import("@/pages/PartnersPage").then((m) => m.default),
  reyeeModel: () => import("@/pages/RuijieReyeePage").then((m) => m.ReyeeProductPage),
  model: () => import("@/pages/ModelProductPage").then((m) => m.default),
  brand: () => import("@/pages/BrandProductsPage").then((m) => m.default),
  brandShop: () => import("@/pages/BrandShopPage").then((m) => m.default),
  country: () => import("@/pages/CountryLandingPage").then((m) => m.default),
  contact: () => import("@/pages/ContactPage").then((m) => m.default),
  about: () => import("@/pages/AboutPage").then((m) => m.default),
  blog: () => import("@/pages/BlogPage").then((m) => m.default),
  blogPost: () => import("@/pages/BlogPostPage").then((m) => m.default),
  terms: () => import("@/pages/TermsAndConditions").then((m) => m.default),
  privacy: () => import("@/pages/PrivacyPolicy").then((m) => m.default),
  returns: () => import("@/pages/ReturnsAndRefundPolicy").then((m) => m.default),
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
  if (first === "products" && !second) return "products"
  if (first === "category" && second) return "category"
  if (first === "partners" && !second) return "partners"
  if (first === "contact" && !second) return "contact"
  if (first === "about" && !second) return "about"
  if (first === "blog" && !third) return second ? "blogPost" : "blog"
  if (first === "terms-and-conditions" && !second) return "terms"
  if (first === "privacy-policy" && !second) return "privacy"
  if (first === "returns-and-refund-policy" && !second) return "returns"
  if (!second && COUNTRY_INDEX.some((c) => c.slug === first)) return "country"
  if (first === "brand" && second) {
    if (!third) return "brand"
    if (third === "products") return "brandShop"
    return second === "ruijie-reyee" ? "reyeeModel" : "model"
  }
  return null
}

/** The relations the product page asks the ERP for; part of the cache key. */
export const PRODUCT_INCLUDE = "brand,category,photos"

/** Longest a slow ERP may hold back the first render of a product page. */
const PRODUCT_WAIT_MS = 4000

/** The slug of a /product/<slug> path, or null. */
function productSlugFor(pathname: string): string | null {
  const [first, slug, ...rest] = pathname.split("/").filter(Boolean)
  if (first !== "product" || !slug || rest.length) return null
  try {
    return decodeURIComponent(slug)
  } catch {
    return null
  }
}

/**
 * Loads the product and its copy before the first render, so the prerendered
 * text stays on screen instead of giving way to "Loading product details...".
 * After PRODUCT_WAIT_MS the app mounts anyway and shows its loading state.
 */
async function preloadProduct(slug: string): Promise<void> {
  await Promise.race([
    Promise.all([queryClient.prefetchQuery(productBySlugQuery(slug, PRODUCT_INCLUDE)), preloadProductContent(slug)]),
    new Promise((resolve) => setTimeout(resolve, PRODUCT_WAIT_MS)),
  ])
}

/** Resolves when the page's chunk is ready. Never rejects: on a failed download the app still mounts. */
export async function preloadRouteChunk(pathname: string): Promise<void> {
  // The homepage's largest image is the first slide. ERP calls queue behind a
  // concurrency gate (src/api/axios.ts), so ask for the slides first, ahead of
  // the header's requests. Not awaited: the page still mounts at once.
  if (pathname === "/") void queryClient.prefetchQuery(websiteSliderQuery)
  const slug = productSlugFor(pathname)
  const name = routeChunkFor(pathname)
  if (!slug && !name) return
  try {
    if (slug) return await preloadProduct(slug)
    // A model page also needs its model's data (src/content/models).
    const [, brand, model] = pathname.split("/").filter(Boolean)
    // An article also needs its text (src/content/blog/posts).
    await Promise.all([loadChunk(name), name === "model" ? loadModel(brand, model) : name === "blogPost" ? loadBody(brand) : null])
  } catch {
    // The lazy page asks for the chunk again and reports the error itself.
  }
}
