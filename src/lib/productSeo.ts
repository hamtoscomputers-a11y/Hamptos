import { SITE_NAME, SITE_URL, toDescription } from "@/components/Seo"
import { createSlug } from "@/lib/utils"

/**
 * The product page's head tags, built in one place so the browser
 * (ProductDetail) and the build-time prerender (src/prerender/entry.tsx)
 * cannot drift apart.
 */
export interface ProductSeoInput {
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

export function buildProductSeo(p: ProductSeoInput): ProductSeo {
  // One canonical URL per product: the name slug the product cards link to.
  // The same product also opens at its ERP code (/product/00294645); both
  // forms point search engines here.
  const canonicalUrl = `${SITE_URL}/product/${createSlug(p.name || "")}`
  const seoDescription =
    toDescription(p.meta) ||
    toDescription(p.overview) ||
    toDescription(p.details) ||
    toDescription(p.product_details) ||
    `Buy ${p.name} from ${SITE_NAME}, IT and networking hardware distributor in Dubai, UAE.`
  const photos = p.photos ?? []
  const brandName = p.brandName ?? ""
  const categoryName = p.categoryName ?? ""
  const categoryId = p.categoryId ?? ""
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      ...(p.image.startsWith("http") ? { image: [p.image, ...photos.filter((u) => u.startsWith("http"))] } : {}),
      description: seoDescription,
      ...(p.code ? { sku: p.code } : {}),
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
        ...(categoryName && categoryId
          ? [{ "@type": "ListItem", position: 2, name: categoryName, item: `${SITE_URL}/products?category=${categoryId}` }]
          : []),
        { "@type": "ListItem", position: categoryName && categoryId ? 3 : 2, name: p.name, item: canonicalUrl },
      ],
    },
  ]
  return {
    title: `${p.name} | ${SITE_NAME} UAE`,
    description: seoDescription,
    canonical: canonicalUrl,
    image: p.image.startsWith("http") ? p.image : undefined,
    jsonLd,
  }
}
