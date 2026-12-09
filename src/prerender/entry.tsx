/**
 * Build-time prerender (ticket P0-01). Compiled by `vite build --ssr` and
 * driven by scripts/prerender.mjs. It renders the same <Seo> component the
 * browser uses, so the tags in the first HTML response are exactly the ones
 * react-helmet-async would write after JavaScript runs. Helmet marks them
 * data-rh="true" and replaces them on hydration, so nothing is duplicated.
 */
import { renderToString } from "react-dom/server"
import { HelmetProvider, type HelmetServerState } from "react-helmet-async"
import { StaticRouter } from "react-router-dom/server"
import Seo, { SITE_URL } from "@/components/Seo"
import { buildProductSeo, type ProductSeoInput } from "@/lib/productSeo"
import { createSlug } from "@/lib/utils"
import { getProductContent } from "@/content/productContent"
import { ProductCopy, ProductFaqSection } from "@/components/products/ProductCopy"
import { COUNTRY_PAGES } from "@/content/countryPages"
import { CountryLandingBody, countryJsonLd } from "@/pages/CountryLandingPage"
import { CATEGORY_HUBS, hubPath, productsInHub, productsInSub, subPath } from "@/content/categories"
import { CategoryBody, categoryJsonLd } from "@/pages/CategoryPage"
import { BrandBody, brandJsonLd } from "@/pages/BrandBody"
import { BRAND_PAGES, brandProducts } from "@/content/brandPages"
import { PARTNERS_META, PartnersBody, partnersJsonLd } from "@/pages/PartnersPage"

type SeoProps = Parameters<typeof Seo>[0]

function head(url: string, props: SeoProps): string {
  const ctx: { helmet?: HelmetServerState } = {}
  renderToString(
    <HelmetProvider context={ctx}>
      <StaticRouter location={url}>
        <Seo {...props} />
      </StaticRouter>
    </HelmetProvider>,
  )
  const h = ctx.helmet!
  return [h.title.toString(), h.meta.toString(), h.link.toString(), h.script.toString()].join("\n    ")
}

export { createSlug, SITE_URL }

/** Phase 2 copy for the no-JavaScript body: H1 and the copy sections, or null. */
export function productBody(id: string | number, name: string): { h1: string; html: string } | null {
  const content = getProductContent(id)
  if (!content) return null
  const html = renderToString(
    <StaticRouter location="/">
      <ProductCopy content={content} name={name} />
      <ProductFaqSection content={content} />
    </StaticRouter>,
  )
  return { h1: content.h1, html }
}

/** Country landing pages: route, head tags, full body and the product slugs they link to. */
export function countryPages() {
  return COUNTRY_PAGES.map((page) => ({
    route: page.slug,
    productSlugs: page.products.map(([, slug]) => slug),
    head: head(`/${page.slug}`, {
      title: page.metaTitle,
      description: page.metaDescription,
      canonical: `${SITE_URL}/${page.slug}`,
      jsonLd: countryJsonLd(page),
    }),
    body: renderToString(
      <StaticRouter location={`/${page.slug}`}>
        <CountryLandingBody page={page} />
      </StaticRouter>,
    ),
  }))
}

/** Category hubs and subcategory pages: route, head, full body (every product linked), product slugs. */
export function categoryPages() {
  return CATEGORY_HUBS.flatMap((hub) =>
    [null, ...hub.subs].map((sub) => {
      const path = sub ? subPath(hub, sub) : hubPath(hub)
      return {
        route: path.slice(1),
        productSlugs: (sub ? productsInSub(hub, sub) : productsInHub(hub)).map((p) => p.slug),
        head: head(path, {
          title: sub ? sub.metaTitle : hub.metaTitle,
          description: sub ? sub.metaDescription : hub.metaDescription,
          canonical: `${SITE_URL}${path}`,
          jsonLd: categoryJsonLd(hub, sub),
        }),
        body: renderToString(
          <StaticRouter location={path}>
            <CategoryBody hub={hub} sub={sub} showAll />
          </StaticRouter>,
        ),
      }
    }),
  )
}

/** Brand store pages: route, head, full body (every product row), product slugs, ERP brand id. */
export function brandPages() {
  return BRAND_PAGES.map((brand) => {
    const path = `/brand/${brand.slug}`
    return {
      route: path.slice(1),
      brandId: brand.brandId,
      productSlugs: brandProducts(brand).map((p) => p.slug),
      head: head(path, {
        title: brand.metaTitle,
        description: brand.metaDescription,
        canonical: `${SITE_URL}${path}`,
        jsonLd: brandJsonLd(brand),
      }),
      body: renderToString(
        <StaticRouter location={path}>
          <BrandBody brand={brand} />
        </StaticRouter>,
      ),
    }
  })
}

/** The Partners page. */
export function partnersPage() {
  return {
    route: "partners",
    head: head("/partners", {
      title: PARTNERS_META.title,
      description: PARTNERS_META.description,
      canonical: `${SITE_URL}/partners`,
      jsonLd: partnersJsonLd(),
    }),
    body: renderToString(
      <StaticRouter location="/partners">
        <PartnersBody />
      </StaticRouter>,
    ),
  }
}

export const pages = {
  quote: () =>
    head("/get-quote", {
      title: "Request a Quote | Hamtos Computers",
      description: "Request a quote for IT and networking hardware from Hamtos Computers, distributor in Dubai, UAE.",
    }),
  terms: () =>
    head("/terms-and-conditions", {
      title: "Terms and Conditions - Hamtos Computers",
      description: "Terms and Conditions for Hamtos Computers - Read our terms of service, policies, and user agreements.",
    }),
  privacy: () =>
    head("/privacy-policy", {
      title: "Privacy Policy - Hamtos Computers",
      description: "Privacy Policy for Hamtos Computers - Learn how we collect, use, and protect your personal information.",
    }),
  returns: () =>
    head("/returns-and-refund-policy", {
      title: "Returns and Refund Policy - Hamtos Computers",
      description: "Returns and Refund Policy for Hamtos Computers - Learn about our return, exchange, and refund procedures.",
    }),
  brand: (path: string, brandName: string) =>
    head(path, {
      title: `${brandName} Products | Hamtos Computers`,
      description: `${brandName} networking and IT hardware from Hamtos Computers. Browse the range and request a quotation for your project.`,
    }),
  product: (input: ProductSeoInput) => {
    const seo = buildProductSeo(input)
    const path = new URL(seo.canonical).pathname
    return {
      path,
      seo,
      head: head(path, {
        title: seo.title,
        description: seo.description,
        canonical: seo.canonical,
        image: seo.image,
        type: "product",
        jsonLd: seo.jsonLd,
      }),
    }
  },
}
