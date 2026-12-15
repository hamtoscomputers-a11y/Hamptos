import { SITE_NAME, SITE_URL, toDescription } from "@/components/Seo"
import { createSlug } from "@/lib/utils"
import type { ProductContent } from "@/content/productContentTypes"
import { brandDisplayName, displayProductName, fixBrandSpelling } from "@/lib/brands"
import { categoryTrailFor } from "@/content/categories"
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

export function buildProductSeo(p: ProductSeoInput): ProductSeo {
  // One canonical URL per product: the name slug the product cards link to.
  // The same product also opens at its ERP code (/product/00294645); both
  // forms point search engines here.
  const canonicalUrl = `${SITE_URL}/product/${createSlug(p.name || "")}`
  const name = displayProductName(p.name)
  const content = p.content
  const seoDescription = fitDescription(
    content?.metaDescription ||
    toDescription(fixBrandSpelling(p.meta ?? ""), 400) ||
    toDescription(fixBrandSpelling(p.overview ?? ""), 400) ||
    toDescription(fixBrandSpelling(p.details ?? ""), 400) ||
    toDescription(fixBrandSpelling(p.product_details ?? ""), 400) ||
    `${name} from ${SITE_NAME}, supplier of business networking and IT hardware. Request a quotation.`,
  )
  const photos = p.photos ?? []
  const brandName = brandDisplayName(content?.brand ?? p.brandName ?? "")
  // Breadcrumbs point at the prerendered /category/ hub pages. The old
  // /products?category=<id> listing has no own head tags (SPA shell).
  const trail = categoryTrailFor(p.id)
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name,
      ...(p.image.startsWith("http") ? { image: [p.image, ...photos.filter((u) => u.startsWith("http"))] } : {}),
      description: seoDescription,
      ...(p.code ? { sku: p.code } : {}),
      ...(content ? { mpn: content.model } : {}),
      ...(brandName && brandName !== "Hamtos" ? { brand: { "@type": "Brand", name: brandName } } : {}),
      // No Offer: HamtoS is quotation-only (14 Dec 2026), so the page states
      // no price, stock or cart. An Offer with a price would contradict the
      // visible page, which Google treats as misleading markup.
    },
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
    canonical: canonicalUrl,
    image: p.image.startsWith("http") ? p.image : undefined,
    jsonLd,
  }
}
