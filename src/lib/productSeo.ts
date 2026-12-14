import { SITE_NAME, SITE_URL, toDescription } from "@/components/Seo"
import { createSlug } from "@/lib/utils"
import { getProductContent } from "@/content/productContent"
import { brandDisplayName } from "@/lib/brands"
import { categoryTrailFor } from "@/content/categories"

/**
 * The product page's head tags, built in one place so the browser
 * (ProductDetail) and the build-time prerender (src/prerender/entry.tsx)
 * cannot drift apart.
 */
export interface ProductSeoInput {
  /** ERP product id, used to look up Phase 2 copy in src/content/productContent.ts. */
  id?: string | number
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

/**
 * The product name as shown to people and search engines (title, H1,
 * JSON-LD, breadcrumb). ERP names spell some brands differently from the
 * manufacturers ("TPLink", "Tplink", "Mikrotik"); this only corrects the
 * brand spelling to the official one. URLs keep using the raw ERP name
 * (createSlug(p.name)), so no slug or canonical changes.
 */
export function displayProductName(name: string): string {
  return String(name ?? "")
    .replace(/\bTP ?Link\b/gi, "TP-Link")
    .replace(/\bMikrotik\b/g, "MikroTik")
}

const TITLE_MAX = 60
const TITLE_SUFFIX = " | HamtoS"
// Words and separators a shortened title must not end on.
const DANGLING = /(?:\s+(?:with|and|for|in|of|to|w\/|&|\+|-|–|\/|\|))+$|[\s,;:\-–\/|+(&]+$/i

/**
 * The <title> for a product page, at most 60 characters (Ahrefs "Title too
 * long"). Built only from the ERP product name, never from invented words:
 *   name + " | HamtoS" when it fits, else the name alone, else the name cut at
 *   a natural break (" with ", a dash, a comma or "(") or a word boundary.
 * Model numbers lead the ERP names, so they survive the cut.
 */
export function productTitle(name: string, max = TITLE_MAX): string {
  const n = String(name ?? "").replace(/\s+/g, " ").trim()
  if (n.length + TITLE_SUFFIX.length <= max) return n + TITLE_SUFFIX
  if (n.length <= max) return n
  let t = n.slice(0, max + 1)
  t = t.slice(0, t.lastIndexOf(" ") > 0 ? t.lastIndexOf(" ") : max)
  for (const sep of [" with ", " – ", " - ", ", ", " ("]) {
    const i = t.lastIndexOf(sep)
    if (i >= 35) {
      t = t.slice(0, i)
      break
    }
  }
  let prev: string
  do {
    prev = t
    t = t.replace(DANGLING, "").trim()
  } while (t !== prev)
  const open = t.lastIndexOf("(")
  if (open > t.lastIndexOf(")") && open >= 30) t = t.slice(0, open).replace(DANGLING, "").trim()
  return t
}

export function buildProductSeo(p: ProductSeoInput): ProductSeo {
  // One canonical URL per product: the name slug the product cards link to.
  // The same product also opens at its ERP code (/product/00294645); both
  // forms point search engines here.
  const canonicalUrl = `${SITE_URL}/product/${createSlug(p.name || "")}`
  const name = displayProductName(p.name)
  const content = getProductContent(p.id)
  const seoDescription =
    content?.metaDescription ||
    toDescription(p.meta) ||
    toDescription(p.overview) ||
    toDescription(p.details) ||
    toDescription(p.product_details) ||
    `${name} from ${SITE_NAME}, supplier of business networking and IT hardware. Request a quotation.`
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
      ...(p.price > 0
        ? {
            offers: {
              "@type": "Offer",
              url: canonicalUrl,
              priceCurrency: "AED",
              price: p.price.toFixed(2),
              availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              seller: { "@type": "Organization", name: SITE_NAME },
            },
          }
        : {}),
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
    title: content?.metaTitle ?? productTitle(name),
    description: seoDescription,
    canonical: canonicalUrl,
    image: p.image.startsWith("http") ? p.image : undefined,
    jsonLd,
  }
}
