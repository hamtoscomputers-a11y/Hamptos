/**
 * Build-time prerender (ticket P0-01). Compiled by `vite build --ssr` and
 * driven by scripts/prerender.mjs. It renders the same <Seo> component the
 * browser uses, so the tags in the first HTML response are exactly the ones
 * react-helmet-async would write after JavaScript runs. Helmet marks them
 * data-rh="true" and replaces them on hydration, so nothing is duplicated.
 */
import { readFileSync, readdirSync } from "node:fs"
import { renderToString } from "react-dom/server"
import { HelmetProvider, type HelmetServerState } from "react-helmet-async"
import { StaticRouter } from "react-router-dom/server"
import Seo, { ALL_PRODUCTS_META, SITE_URL } from "@/components/Seo"
import { buildProductSeo, type ProductSeoInput } from "@/lib/productSeo"
export { displayProductName, isUaeOnlyCopy, productH1 } from "@/lib/productSeo"
export { fixBrandSpelling } from "@/lib/brands"
export { quoteHref } from "@/lib/quote"
export { fitName } from "@/lib/textFit"
export { hardwareSpecs } from "@/lib/specRows"
import { createSlug } from "@/lib/utils"
import { getProductContent } from "@/content/productContent"
import { ProductCopy, ProductFaqSection } from "@/components/products/ProductCopy"
import { COUNTRY_PAGES } from "@/content/countryPages"
import { COUNTRY_INDEX } from "@/content/countryIndex"
import { RANGE_BRAND_NAMES, countryRanges } from "@/content/countryBrands"
import { countryRangePath } from "@/content/countryBrandNotes"
import { CountryShopBody } from "@/components/country/CountryShopBody"
import { countryJsonLd } from "@/pages/CountryLandingPage"
import { CATEGORY_HUBS, categoryTrailFor, hubPath, productsInHub, productsInSub, subPath } from "@/content/categories"
export { categoryTrailFor, relatedProductsFor } from "@/content/categories"
import { homeItems } from "@/content/shopItems"
import { HOME_ROWS, type HomeRow } from "@/components/home/homeRows"
import { CategoryBody, categoryJsonLd } from "@/pages/CategoryPage"
import { BrandBody, brandJsonLd } from "@/pages/BrandBody"
import { BrandShopBody, brandShopJsonLd } from "@/pages/BrandShopPage"
import { priceNoteProductSlugs } from "@/content/priceNote"
import { BRAND_PAGES, brandProducts, brandShopMeta, brandShopPath } from "@/content/brandPages"
import { PARTNERS_META, PartnersBody, partnersJsonLd } from "@/pages/PartnersPage"
import { CONTACT_META, ContactBody, contactJsonLd } from "@/pages/ContactPage"
import { ABOUT_META, AboutBody, aboutJsonLd } from "@/pages/AboutPage"
import { BLOG_META, BlogBody, blogJsonLd } from "@/pages/BlogPage"
import { BlogPostBody, postSeo } from "@/pages/BlogPostPage"
import { BLOG_POSTS, loadBody, postPath } from "@/content/blog/load"
import { REYEE_PRODUCTS, reyeePath } from "@/content/ruijieReyee"
import { REYEE_LINKS } from "@/content/ruijieReyeeIndex"
import { ReyeeProductBody, reyeeProductJsonLd } from "@/pages/RuijieReyeePage"
import { withRelated } from "@/content/models/load"
import { UBIQUITI_MODELS } from "@/content/models/ubiquiti"
import { DLINK_MODELS } from "@/content/models/dLink"
import { GRANDSTREAM_MODELS } from "@/content/models/grandstream"
import { MODEL_LINKS } from "@/content/modelIndex"
import { modelPath, type ModelProduct } from "@/content/models/types"
import { ModelProductBody, modelProductJsonLd } from "@/pages/ModelProductPage"
import TermsAndConditions from "@/pages/TermsAndConditions"
import PrivacyPolicy from "@/pages/PrivacyPolicy"
import ReturnsAndRefundPolicy from "@/pages/ReturnsAndRefundPolicy"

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
  // Footer, routes and brand notes use the light COUNTRY_INDEX list.
  const key = (l: { slug: string; country: string }[]) => l.map((c) => `${c.slug}|${c.country}`).join("\n")
  if (key(COUNTRY_INDEX) !== key(COUNTRY_PAGES))
    throw new Error("src/content/countryIndex.ts is out of step with COUNTRY_PAGES in countryPages.ts")
  // The brand pages link to the country sections from the light notes file.
  for (const { slug } of COUNTRY_INDEX)
    for (const brand of Object.keys(RANGE_BRAND_NAMES)) {
      const promoted = countryRanges(slug).some((r) => r.brand === brand)
      if (promoted !== Boolean(countryRangePath(brand, slug)))
        throw new Error(`countryBrandNotes.ts and countryBrands.ts disagree on ${brand} for ${slug}`)
    }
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
        <CountryShopBody page={page} />
      </StaticRouter>,
    ),
  }))
}

/** The homepage shows every category: a new one without a row, or a row that lost its products, stops the build. */
function checkHomeRows() {
  const views = Object.values(HOME_ROWS).flatMap((row: HomeRow) => [row.all, ...row.tabs])
  for (const { cats, href } of views) if (!homeItems(cats).length) throw new Error(`homeRows.ts: no products for ${href}`)
  const shown = new Set(views.flatMap((v) => v.cats))
  for (const hub of CATEGORY_HUBS)
    for (const sub of hub.subs) if (!shown.has(`${hub.slug}/${sub.slug}`)) throw new Error(`homeRows.ts: ${hub.slug}/${sub.slug} is not on the homepage`)
}

/** Category hubs and subcategory pages: route, head, full body (every product linked), product slugs. */
export function categoryPages() {
  checkHomeRows()
  return CATEGORY_HUBS.flatMap((hub) =>
    [null, ...hub.subs].map((sub) => {
      const path = sub ? subPath(hub, sub) : hubPath(hub)
      return {
        route: path.slice(1),
        productSlugs: [...(sub ? productsInSub(hub, sub) : productsInHub(hub)).map((p) => p.slug), ...priceNoteProductSlugs((sub ?? hub).priceNote)],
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

/** Brand store pages: route, head, full body, product slugs, ERP brand id (null for Ruijie Reyee). */
export function brandPages() {
  return BRAND_PAGES.map((brand) => {
    const path = `/brand/${brand.slug}`
    return {
      route: path.slice(1),
      brandId: brand.brandId,
      productSlugs: [...brandProducts(brand).map((p) => p.slug), ...priceNoteProductSlugs(brand.priceNote)],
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

/** /brand/<slug>/products: every product of the brand linked. */
export function brandShopPages() {
  return BRAND_PAGES.map((brand) => {
    const path = brandShopPath(brand)
    const { title, description } = brandShopMeta(brand)
    return {
      route: path.slice(1),
      productSlugs: brandProducts(brand).map((p) => p.slug),
      head: head(path, { title, description, canonical: `${SITE_URL}${path}`, jsonLd: brandShopJsonLd(brand) }),
      body: renderToString(
        <StaticRouter location={path}>
          <BrandShopBody brand={brand} showAll />
        </StaticRouter>,
      ),
    }
  })
}

/**
 * Full body of a policy page, so the first response carries the whole text
 * (Ahrefs "Low word count": the H1-only fallback had 7 to 11 words). These
 * pages are static JSX; their <Seo> tags go to a throwaway Helmet context
 * because head() already wrote them.
 */
export function policyBody(route: "terms-and-conditions" | "privacy-policy" | "returns-and-refund-policy"): string {
  const Page = { "terms-and-conditions": TermsAndConditions, "privacy-policy": PrivacyPolicy, "returns-and-refund-policy": ReturnsAndRefundPolicy }[route]
  return renderToString(
    <HelmetProvider context={{}}>
      <StaticRouter location={`/${route}`}>
        <Page />
      </StaticRouter>
    </HelmetProvider>,
  )
}

/** The Contact page. */
export function contactPage() {
  return {
    route: "contact",
    head: head("/contact", {
      title: CONTACT_META.title,
      description: CONTACT_META.description,
      canonical: `${SITE_URL}/contact`,
      jsonLd: contactJsonLd(),
    }),
    body: renderToString(
      <StaticRouter location="/contact">
        <ContactBody />
      </StaticRouter>,
    ),
  }
}

/** The About page. */
export function aboutPage() {
  return {
    route: "about",
    head: head("/about", { ...ABOUT_META, canonical: `${SITE_URL}/about`, jsonLd: aboutJsonLd() }),
    body: renderToString(
      <StaticRouter location="/about">
        <AboutBody />
      </StaticRouter>,
    ),
  }
}

/** The blog list and every published article, with the site paths the article text links to. */
export async function blogPages() {
  const list = {
    route: "blog",
    links: [] as string[],
    head: head("/blog", { ...BLOG_META, canonical: `${SITE_URL}/blog`, jsonLd: blogJsonLd() }),
    body: renderToString(
      <StaticRouter location="/blog">
        <BlogBody />
      </StaticRouter>,
    ),
  }
  const posts = await Promise.all(
    BLOG_POSTS.map(async (post) => {
      const text = await loadBody(post.slug)
      if (!text) throw new Error(`blog: no text for ${post.slug}`)
      const path = postPath(post)
      return {
        route: path.slice(1),
        links: [...text.html.matchAll(/href="(\/[^"#]*)/g)].map((m) => m[1]),
        head: head(path, postSeo(post, text.words)),
        body: renderToString(
          <StaticRouter location={path}>
            <BlogPostBody post={post} body={text} />
          </StaticRouter>,
        ),
      }
    }),
  )
  return [list, ...posts]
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

/** Ruijie Reyee model pages (static content, no ERP products). */
export function ruijiePages() {
  // Category hubs link to the Ruijie pages through the light REYEE_LINKS list.
  const key = (l: { slug: string; name: string; hub: string; image: string }[]) =>
    l.map((p) => `${p.slug}|${p.name}|${p.hub}|${p.image}`).join("\n")
  if (key(REYEE_LINKS) !== key(REYEE_PRODUCTS))
    throw new Error("src/content/ruijieReyeeIndex.ts is out of step with REYEE_PRODUCTS in ruijieReyee.ts")
  // Subcategory pages list the models tagged with their slug; a typo would drop them silently.
  for (const l of REYEE_LINKS)
    for (const s of l.subs ?? [])
      if (!CATEGORY_HUBS.some((h) => (h.name === l.hub || h.h1 === l.hub) && h.subs.some((x) => x.slug === s)))
        throw new Error(`ruijieReyeeIndex.ts: ${l.slug} names subcategory "${s}", which is not in hub "${l.hub}"`)
  return REYEE_PRODUCTS.map((p) => {
    const path = reyeePath(p)
    return {
      route: path.slice(1),
      head: head(path, {
        title: p.metaTitle,
        description: p.metaDescription,
        canonical: `${SITE_URL}${path}`,
        image: p.image,
        type: "product",
        jsonLd: reyeeProductJsonLd(p),
      }),
      body: renderToString(
        <StaticRouter location={path}>
          <ReyeeProductBody product={p} />
        </StaticRouter>,
      ),
    }
  })
}

/** One JSON file per model (public/data/models/<brand>), in the order of MODEL_LINKS. The build runs in the repo root. */
function modelFiles(brand: string): ModelProduct[] {
  const dir = `public/data/models/${brand}`
  const slugs = MODEL_LINKS.filter((l) => l.brand === brand).map((l) => l.slug)
  const files = readdirSync(dir).length
  if (files !== slugs.length) throw new Error(`${dir} has ${files} files, modelIndex.ts lists ${slugs.length}`)
  return slugs.map((slug) => JSON.parse(readFileSync(`${dir}/${slug}.json`, "utf8")) as ModelProduct)
}

/** Static model pages, /brand/<brand>/<model> (src/content/models). One list per brand. */
const MODEL_BRAND_DATA: Record<string, ModelProduct[]> = { "tp-link": modelFiles("tp-link"), ubiquiti: UBIQUITI_MODELS, "d-link": DLINK_MODELS, grandstream: GRANDSTREAM_MODELS }

export function modelPages() {
  const all = Object.values(MODEL_BRAND_DATA).flat()
  // Category hubs and brand pages link through the light MODEL_LINKS list.
  const key = (l: { brand: string; slug: string; name: string; hub: string; group: string; subs: string[] }[]) =>
    l.map((p) => `${p.brand}|${p.slug}|${p.name}|${p.hub}|${p.group}|${p.subs.join(",")}`).join("\n")
  if (key(MODEL_LINKS) !== key(all)) throw new Error("src/content/modelIndex.ts is out of step with src/content/models/*.ts")
  for (const l of MODEL_LINKS) {
    if (!CATEGORY_HUBS.some((h) => h.name === l.hub || h.h1 === l.hub)) throw new Error(`modelIndex.ts: ${l.slug} names unknown hub "${l.hub}"`)
    for (const s of l.subs)
      if (!CATEGORY_HUBS.some((h) => (h.name === l.hub || h.h1 === l.hub) && h.subs.some((x) => x.slug === s)))
        throw new Error(`modelIndex.ts: ${l.slug} names subcategory "${s}", which is not in hub "${l.hub}"`)
  }
  return all.map((p) => {
    const path = modelPath(p)
    return {
      route: path.slice(1),
      head: head(path, {
        title: p.metaTitle,
        description: p.metaDescription,
        canonical: `${SITE_URL}${path}`,
        image: p.image.startsWith("/") ? `${SITE_URL}${p.image}` : p.image,
        type: "product",
        jsonLd: modelProductJsonLd(p),
      }),
      body: renderToString(
        <StaticRouter location={path}>
          <ModelProductBody product={withRelated(p, MODEL_BRAND_DATA[p.brand])} />
        </StaticRouter>,
      ),
    }
  })
}

export const pages = {
  quote: () =>
    head("/get-quote", {
      title: "Request a Quote | Hamtos Computers",
      description: "Request a quote for switches, routers, firewalls and Wi-Fi from Hamtos Computers in Dubai. Bulk order pricing, with delivery to the UAE and Africa.",
    }),
  allProducts: () => head("/products", { ...ALL_PRODUCTS_META, noindex: true }),
  terms: () =>
    head("/terms-and-conditions", {
      title: "Terms and Conditions - Hamtos Computers",
      description: "Terms and Conditions for Hamtos Computers: website use, pricing and payment, orders, shipping, international orders, warranty and governing law.",
    }),
  privacy: () =>
    head("/privacy-policy", {
      title: "Privacy Policy - Hamtos Computers",
      description: "Privacy Policy for Hamtos Computers: what personal data we collect, how we use it, cookies, data sharing and security, and your rights.",
    }),
  returns: () =>
    head("/returns-and-refund-policy", {
      title: "Returns and Refund Policy - Hamtos Computers",
      description: "How returns work at Hamtos Computers: what can be returned, damaged or incorrect items, cancellations, refunds, exchanges and international returns.",
    }),
  /** Test records still live in the ERP (ticket P0-05): noindex until they are switched off there. */
  noindex: (path: string, name: string) => head(path, { title: `${name} | Hamtos Computers`, noindex: true }),
  brand: (path: string, brandName: string) =>
    head(path, {
      title: `${brandName} Products | Hamtos Computers`,
      description: `${brandName} networking and IT hardware from Hamtos Computers. Browse the range and request a quotation for your project.`,
    }),
  product: (input: Omit<ProductSeoInput, "trail">) => {
    const seo = buildProductSeo({ ...input, content: input.content ?? getProductContent(input.id), trail: categoryTrailFor(input.id) })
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
