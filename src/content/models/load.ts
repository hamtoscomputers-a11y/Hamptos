import type { ModelProduct } from "./types"

/** Brands with one chunk of data, so a model page only downloads its own brand's models. */
const LOADERS: Record<string, () => Promise<ModelProduct[]>> = {
  ubiquiti: () => import("./ubiquiti").then((m) => m.UBIQUITI_MODELS),
  "d-link": () => import("./dLink").then((m) => m.DLINK_MODELS),
  grandstream: () => import("./grandstream").then((m) => m.GRANDSTREAM_MODELS),
}

/** Brands with too many models for one chunk: one file per model in public/data/models/<brand>/. */
const FILE_BRANDS = ["tp-link"]

export const hasModelBrand = (brand: string | undefined) => !!brand && (brand in LOADERS || FILE_BRANDS.includes(brand))

/** Same group first, then the rest of the same hub, from the same brand. */
export function withRelated(p: ModelProduct, all: ModelProduct[], max = 5): ModelProduct {
  if (p.related) return p
  const same = all.filter((q) => q.slug !== p.slug && q.group === p.group)
  const hub = all.filter((q) => q.slug !== p.slug && q.group !== p.group && q.hub === p.hub)
  return { ...p, related: [...same, ...hub].slice(0, max) }
}

/** null: the brand has no such model. */
const loaded = new Map<string, ModelProduct | null>()

/** The model if it has already loaded, so a page can render without an empty first frame. */
export const loadedModel = (brand: string | undefined, slug: string | undefined) => loaded.get(`${brand}/${slug}`)

async function fetchModel(brand: string, slug: string): Promise<ModelProduct | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null
  if (FILE_BRANDS.includes(brand)) {
    const res = await fetch(`/data/models/${brand}/${slug}.json`)
    if (res.status >= 500) throw new Error(`Model data: HTTP ${res.status}`)
    // The server answers unknown files with the app's own HTML.
    const text = res.ok ? await res.text() : ""
    return text.startsWith("{") ? (JSON.parse(text) as ModelProduct) : null
  }
  const all = await LOADERS[brand]()
  const found = all.find((p) => p.slug === slug)
  return found ? withRelated(found, all) : null
}

export async function loadModel(brand: string, slug: string): Promise<ModelProduct | null> {
  if (!hasModelBrand(brand)) return null
  const key = `${brand}/${slug}`
  const known = loaded.get(key)
  if (known !== undefined) return known
  const model = await fetchModel(brand, slug)
  loaded.set(key, model)
  return model
}
