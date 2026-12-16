import type { ModelProduct } from "./types"

/** One chunk per brand, so a model page only downloads its own brand's data. */
const LOADERS: Record<string, () => Promise<ModelProduct[]>> = {
  "tp-link": () => import("./tpLink").then((m) => m.TPLINK_MODELS),
  ubiquiti: () => import("./ubiquiti").then((m) => m.UBIQUITI_MODELS),
  "d-link": () => import("./dLink").then((m) => m.DLINK_MODELS),
  grandstream: () => import("./grandstream").then((m) => m.GRANDSTREAM_MODELS),
}

export const hasModelBrand = (brand: string | undefined) => !!brand && brand in LOADERS

export const loadBrandModels = (brand: string): Promise<ModelProduct[]> => (LOADERS[brand] ? LOADERS[brand]() : Promise.resolve([]))
