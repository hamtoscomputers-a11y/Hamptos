/**
 * Static model pages (/brand/<brand>/<model>) for models HamtoS supplies on
 * quotation that are not in the ERP catalogue. Added from the Spollex
 * networking & voice workbook (16 Dec 2026), one brand per batch.
 * Data: src/content/models/<brand>.ts, generated from
 * 04_Product_SEO/spollex_networking_voice/content_<brand>.py.
 */
export interface ModelProduct {
  /** Brand page slug: the page lives under /brand/<brand>. */
  brand: string
  sku: string
  slug: string
  /** H1 and product name. */
  name: string
  /** Site category hub (CategoryHub.name or h1). */
  hub: string
  /** Subcategory slugs in that hub whose pages list this model. */
  subs: string[]
  /** Group on the brand page and for related models. */
  group: string
  keyword: string
  metaTitle: string
  metaDescription: string
  short: string
  description: string[]
  use: string
  features: { title: string; text: string }[]
  productInfo: [string, string][]
  hardware: [string, string][]
  software: [string, string][]
  /** Box contents: [item, quantity] pairs, or the item alone where the maker lists no quantity. */
  inBox: (string | [string, string])[]
  faqs: { q: string; a: string }[]
  resources: { label: string; href: string }[]
  alt: string
  image: string
  /** Official manufacturer page the specs were checked against. */
  source: string
}

export type ModelLink = Pick<ModelProduct, "brand" | "slug" | "sku" | "name" | "hub" | "subs" | "group">

export interface ModelBrand {
  slug: string
  /** Brand as in "Authorized TP-Link partner". */
  name: string
  /** Range label used in headings ("TP-Link Omada"). */
  label: string
  /** Possessive for spec credits ("TP-Link's"). */
  maker: string
}

export const MODEL_BRANDS: Record<string, ModelBrand> = {
  "tp-link": { slug: "tp-link", name: "TP-Link", label: "TP-Link Omada", maker: "TP-Link's" },
  ubiquiti: { slug: "ubiquiti", name: "Ubiquiti", label: "Ubiquiti", maker: "Ubiquiti's" },
  "d-link": { slug: "d-link", name: "D-Link", label: "D-Link", maker: "D-Link's" },
  grandstream: { slug: "grandstream", name: "Grandstream", label: "Grandstream", maker: "Grandstream's" },
}

export const modelPath = (m: Pick<ModelProduct, "brand" | "slug">) => `/brand/${m.brand}/${m.slug}`
