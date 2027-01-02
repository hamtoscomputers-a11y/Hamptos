import { SITE_NAME, SITE_URL, toDescription } from "@/components/Seo"
import { createSlug } from "@/lib/utils"
import type { ProductContent } from "@/content/productContentTypes"
import { displayProductName, fixBrandSpelling } from "@/lib/brands"
import { fitDescription, fitName, H1_MAX_CHARS, TITLE_MAX_CHARS, TITLE_MAX_EM, textWidthEm } from "@/lib/textFit"

/**
 * The product page's head tags, built in one place so the browser
 * (ProductDetail) and the build-time prerender (src/prerender/entry.tsx)
 * cannot drift apart.
 */
export interface ProductSeoInput {
  /** ERP product id. */
  id?: string | number
  /**
   * Phase 2 copy for this product (src/content/productContent.ts), passed in
   * by the caller so this module stays out of the copy's chunk.
   */
  content?: ProductContent
  /**
   * Category breadcrumb trail (categoryTrailFor in src/content/categories.ts),
   * passed in for the same reason: that module carries the ~120 KB category
   * product list, which must not end up in the entry bundle.
   */
  trail: { name: string; path: string }[]
  name: string
  code?: string
  image: string
  photos?: string[]
  brandName?: string
  price: number
  inStock: boolean
  categoryName?: string
  categoryId?: string | number
  meta?: string
  overview?: string
  details?: string
  product_details?: string
}

export interface ProductSeo {
  title: string
  description: string
  /** The opening of the ERP description, for the prerendered page body. Empty when there is none or it is UAE-only copy. */
  excerpt: string
  canonical: string
  image?: string
  jsonLd: Record<string, unknown>[]
}

/** ERP test records (ticket P0-05). Kept out of search with noindex until the ERP switches them off; same ids as SKIP_IDS in scripts/prerender.mjs. */
export const TEST_PRODUCT_IDS = new Set(["70", "71", "494"])

export { displayProductName }

const TITLE_SUFFIX = " | HamtoS"

/**
 * The <title> for a product page: at most 60 characters and about 550 px
 * (Screaming Frog flags over 561 px). Built only from the ERP product name,
 * never from invented words: name + " | HamtoS" when it fits, else the name
 * alone, else the name cut at a natural break or a word (see fitName).
 */
export function productTitle(name: string, max = TITLE_MAX_CHARS): string {
  const n = String(name ?? "").replace(/\s+/g, " ").trim()
  const withSuffix = n + TITLE_SUFFIX
  if (withSuffix.length <= max && textWidthEm(withSuffix) <= TITLE_MAX_EM) return withSuffix
  return fitName(n, max, TITLE_MAX_EM)
}

/** The product page H1: the Phase 2 H1 or the display name, at most 70 characters. */
export function productH1(name: string, contentH1?: string): string {
  return fitName(contentH1 || displayProductName(name), H1_MAX_CHARS)
}

/**
 * Old ERP marketing copy written for the UAE only ("…for small offices in
 * Abu Dhabi", "24 port switch GCC solution"). HamtoS now serves the UAE and
 * six African markets, so these lines make poor search snippets.
 * "GCC" followed by a model number or "convergence"/"series" is the
 * Grandstream GCC product line, not the Gulf region.
 */
const UAE_ONLY_COPY = /\b(Dubai|Abu Dhabi|Sharjah|UAE|Emirates)\b|\bGCC\b(?!\s*(?:\d|convergence|series))/i

/** True for a sentence written for the UAE only. */
export const isUaeOnlyCopy = (text: string): boolean => UAE_ONLY_COPY.test(text)

/** ERP descriptions too short (under 110 characters) or UAE-only get the neutral snippet instead. */
export function needsNeutralDescription(desc: string): boolean {
  const d = String(desc ?? "").replace(/\s+/g, " ").trim()
  return d.length < 110 || UAE_ONLY_COPY.test(d)
}

/**
 * A meta description built only from facts we hold for every product: its
 * ERP name, its HamtoS subcategory, and how HamtoS sells (quotation only,
 * delivery to the UAE and Africa). The longest version that fits 160
 * characters / ~960 px wins; no specs, prices or stock are added.
 */
export function neutralDescription(name: string, categoryName?: string): string {
  const n = String(name ?? "").replace(/\s+/g, " ").trim()
  const range = categoryName ? `, part of the ${SITE_NAME} ${categoryName} range` : ` from ${SITE_NAME}`
  const candidates = [
    `${n}${range}. Delivery to the UAE and Africa, with bulk and project pricing on quotation.`,
    `${n}${range}. Delivery to the UAE and Africa. Request a quotation.`,
    `${n}. Delivery to the UAE and Africa, with bulk and project pricing on quotation from ${SITE_NAME}.`,
    `${n}. Delivery to the UAE and Africa. Request a quotation from ${SITE_NAME}.`,
  ]
  for (const c of candidates) if (fitDescription(c) === c) return c
  return fitDescription(candidates[candidates.length - 1])
}

export function buildProductSeo(p: ProductSeoInput): ProductSeo {
  // One canonical URL per product: the name slug the product cards link to.
  // The same product also opens at its ERP code (/product/00294645); both
  // forms point search engines here.
  const canonicalUrl = `${SITE_URL}/product/${createSlug(p.name || "")}`
  const name = displayProductName(p.name)
  const content = p.content
  // Breadcrumbs point at the prerendered /category/ hub pages. The old
  // /products?category=<id> listing has no own head tags (SPA shell).
  const trail = p.trail
  const erpDescription =
    toDescription(fixBrandSpelling(p.meta ?? ""), 400) ||
    toDescription(fixBrandSpelling(p.overview ?? ""), 400) ||
    toDescription(fixBrandSpelling(p.details ?? ""), 400) ||
    toDescription(fixBrandSpelling(p.product_details ?? ""), 400)
  // fitDescription can cut long ERP copy back to its first sentence; when
  // that leaves fewer than 110 characters, the neutral snippet is used too.
  // The same goes for copy whose first sentence is too long for a snippet: it
  // would end mid-sentence on "…", with no model, delivery or quote message.
  const fittedErp = erpDescription ? fitDescription(erpDescription) : ""
  const seoDescription = content?.metaDescription
    ? fitDescription(content.metaDescription)
    : fittedErp && !fittedErp.endsWith("…") && !needsNeutralDescription(erpDescription) && !needsNeutralDescription(fittedErp)
      ? fittedErp
      : neutralDescription(name, trail.at(-1)?.name)
  // No Product JSON-LD (16 Dec 2026, Ikshama's decision): HamtoS is
  // quotation-only, so there is no price, review or rating to give, and
  // Google flags Product markup without one of those as a critical
  // "Product snippets" error. Breadcrumbs stay.
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        ...trail.map((c, i) => ({ "@type": "ListItem", position: i + 2, name: c.name, item: `${SITE_URL}${c.path}` })),
        { "@type": "ListItem", position: trail.length + 2, name, item: canonicalUrl },
      ],
    },
  ]
  return {
    title: content?.metaTitle ? fitName(content.metaTitle, TITLE_MAX_CHARS, TITLE_MAX_EM) : productTitle(name),
    description: seoDescription,
    excerpt: fittedErp && !needsNeutralDescription(erpDescription) ? fittedErp : "",
    canonical: canonicalUrl,
    // The ERP's "no image" graphic makes a poor share preview; Seo falls back to the site image.
    image: p.image.startsWith("http") && !/no_image/i.test(p.image) ? p.image : undefined,
    jsonLd,
  }
}
