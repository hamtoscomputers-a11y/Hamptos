/**
 * Types and small constants for the Phase 2 product copy. Kept apart from
 * src/content/productContent.ts (about 210 KB of copy for ~60 products) so the
 * main bundle can use them without pulling that copy into every page; the
 * product page loads the copy as its own chunk (useProductContent).
 */

export interface ProductFaq {
  q: string
  a: string
}

export interface ProductContent {
  /** Manufacturer model number as the manufacturer writes it today. */
  model: string
  /** Brand as the manufacturer writes it (the ERP has "Tplink", "UBIQUITI"…). */
  brand: "TP-Link" | "Ubiquiti" | "D-Link" | "Grandstream" | "Ruijie" | "Hikvision" | "Huawei" | "Dahua" | "MikroTik"
  /** ERP brand id, for the brand-page link. */
  brandId: number
  /** <title>, 50–60 characters, brand + model + primary keyword. */
  metaTitle: string
  /** Meta description, 140–160 characters. */
  metaDescription: string
  h1: string
  primaryKeyword: string
  secondaryKeywords: string[]
  /** Product introduction: one short paragraph. */
  intro: string
  /** Product overview: one or two paragraphs. */
  overview: string[]
  keyFeatures: string[]
  /** Official specifications, label then value. */
  specs: [string, string][]
  benefits: string[]
  useCases: string[]
  compatibility: string
  whyChoose: string
  faq: ProductFaq[]
  /** Related HamtoS product slugs for internal links (label, slug). */
  related: [string, string][]
  source: string
  checked: string
}

/**
 * Brands HamtoS may describe itself as an authorized partner for. Ikshama
 * confirmed on 9 Dec 2026 that HamtoS is an authorized partner for all the
 * brands it sells; the line is shown only for brands listed here.
 */
export const AUTHORIZED_BRANDS = new Set<string>([
  "TP-Link", "Ubiquiti", "D-Link", "Grandstream", "Ruijie", "Huawei", "MikroTik", "Hikvision", "Dahua",
])

export const COUNTRIES_SERVED = "Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda"
