// Ticket P0-01: write route-specific HTML so titles, descriptions, canonicals,
// one H1 and Product/Breadcrumb JSON-LD are in the first response, before any
// JavaScript runs. Runs after `vite build` and the SSR build of
// src/prerender/entry.tsx (see package.json).
//
// Catalogue data: the live API when it is reachable, otherwise the committed
// snapshot scripts/catalogue-snapshot.json. One product the API cannot give
// after retries (scripts/erp-api.mjs) sends the whole build to the snapshot.
//
// The VPS serves dist/ with nginx. A prerendered route is written as
// dist/<path>/index.html, which nginx serves for /<path> when its try_files
// includes $uri/ . Routes with a query string (category listings) are not
// prerendered: nginx cannot choose a file by query string.
//
// Deliberately NOT prerendered (they keep today's shell):
//   /                    dist/index.html is also the SPA fallback for every route
//   test products        ERP ids in SKIP_IDS, pending ticket P0-05 (they get a
//                        noindex page instead of the product page)
//   products with no name, and brands with no products.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"
import { brandDisplayName, brandSlug } from "./brands.mjs"
import { erpGet } from "./erp-api.mjs"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const DIST = path.join(ROOT, "dist")
const SNAPSHOT = path.join(ROOT, "scripts", "catalogue-snapshot.json")
// How much of an ERP description the pages are built from. The snapshot holds
// the same cut, so a build gives the same pages from the API and from it.
const DESC_CHARS = 159
const LEAD_CHARS = 500
const SKIP_IDS = new Set(["70", "71", "494"])
// Keep in step with REMOVED_PRODUCT_IDS in src/lib/removedProducts.ts.
const REMOVED_IDS = new Set(["70", "71", "494"])

const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

async function fromApi(keepSentence) {
  const norm = (h) =>
    !h ? "" : String(h).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim()
  // The full text often names Dubai or the UAE further down, and productSeo.ts
  // then swaps the whole description for its neutral one-line snippet.
  const opening = (d) => (d.length <= DESC_CHARS ? d : `${d.slice(0, DESC_CHARS).replace(/\s+\S*$/, "")}…`)
  // The page body can hold more than a snippet, so it gets the opening in whole
  // sentences. Sentences that fail keepSentence (UAE-only copy) are left out.
  const wholeSentences = (d) => {
    let out = ""
    for (const s of d.split(/(?<=[.!?])\s+(?=[A-Z0-9])/)) {
      if (!keepSentence(s)) continue
      if (!/[.!?]$/.test(s) || out.length + s.length + 1 > LEAD_CHARS) break
      out = out ? `${out} ${s}` : s
    }
    return out
  }
  const list = []
  for (let start = 1; ; start += 200) {
    const page = await erpGet("products", { limit: 200, start })
    list.push(...(page.data ?? []))
    if ((page.data ?? []).length < 200) break
  }
  const products = []
  for (const row of list) {
    const j = await erpGet(`products/slug/${row.id}`, { include: "brand,category,photos" })
    const d = j.data
    const text = [d.metadata, d.overview, d.details, d.product_details].map(norm).find(Boolean) || ""
    products.push({
      id: d.id, name: String(d.name ?? "").trim(), code: d.code || "", price: d.unit_price || d.net_price || d.price,
      promo: d.promo_price || null, qty: d.quantity, img: d.image_url || "", imgf: d.image || "",
      photos: Array.isArray(d.photos) ? d.photos.map((p) => p.photo_url || p.photo).filter(Boolean) : [],
      brand: d.brand && typeof d.brand === "object" ? { id: d.brand.id, name: d.brand.name } : null,
      cat: d.category && typeof d.category === "object" ? { id: d.category.id, name: d.category.name } : null,
      specs: d.key_information || "",
      desc: opening(text),
      lead: wholeSentences(text),
    })
  }
  const brands = (await erpGet("brands", { limit: 500 })).data ?? []
  return { taken: new Date().toISOString(), source: "api", products, brands }
}

async function loadCatalogue(keepSentence) {
  try {
    return await fromApi(keepSentence)
  } catch (err) {
    if (!existsSync(SNAPSHOT)) throw new Error(`API unreachable (${err.message}) and no snapshot`)
    const snap = JSON.parse(readFileSync(SNAPSHOT, "utf8"))
    console.log(`prerender: API unreachable (${err.message}); using snapshot taken ${snap.taken}`)
    return { ...snap, source: "snapshot" }
  }
}

function page(template, headHtml, bodyHtml, { keepNoscript = false } = {}) {
  let html = template
    .replace(/\s*<title>[\s\S]*?<\/title>/, "")
    .replace(/\s*<meta [^>]*data-rh="true"[^>]*\/?>/g, "")
    .replace(/\s*<script type="application\/ld\+json" data-rh="true">[\s\S]*?<\/script>/g, "")
  html = html.replace("</head>", `    ${headHtml}\n  </head>`)
  if (!keepNoscript) html = html.replace(/\s*<!--[^>]*crawlers that do not run JavaScript[\s\S]*?<\/noscript>/, "")
  // Every prerendered body ends with the same small site footer, so the
  // policy, quote and partner pages have internal links in the first HTML
  // response too (the React footer only exists after JavaScript runs).
  if (bodyHtml) html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}${SITE_FOOTER}</div>`)
  return html
}

/** Stand-in for a 301 on a static host: canonical + immediate refresh + JS replace. */
function redirectPage(to, label, title = `${label} Products | Hamtos Computers`) {
  const u = esc(to)
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${esc(title)}</title>
    <link rel="canonical" href="${u}" />
    <meta http-equiv="refresh" content="0; url=${u}" />
    <script>location.replace(${JSON.stringify(to)})</script>
  </head>
  <body><p>This page has moved to <a href="${u}">${u}</a>.</p></body>
</html>
`
}

// Other addresses for /about. Keep in step with the redirect routes in src/App.tsx.
const ABOUT_ALIASES = ["about-us", "aboutus", "about-hamtos"]

// Keep in step with CATEGORY_HUBS (src/content/categories.ts), BRAND_PAGES
// (src/content/brandPages.ts) and COUNTRY_PAGES (src/content/countryPages.ts).
// The build fails below if one of these links has no prerendered page.
const SITE_FOOTER_LINKS = [
  ["/category/network-switches", "Network switches"],
  ["/category/routers-firewalls", "Routers, gateways and firewalls"],
  ["/category/wireless", "Wireless access points and controllers"],
  ["/category/ip-telephony", "IP telephony and VoIP"],
  ["/category/networking-accessories", "Networking accessories"],
  ["/category/smart-home-security", "Security cameras and smart home"],
  ["/brand/tp-link", "TP-Link"],
  ["/brand/ubiquiti", "Ubiquiti"],
  ["/brand/mikrotik", "MikroTik"],
  ["/brand/huawei", "Huawei"],
  ["/brand/d-link", "D-Link"],
  ["/brand/grandstream", "Grandstream"],
  ["/brand/hikvision", "Hikvision"],
  ["/brand/dahua", "Dahua"],
  ["/kenya", "Kenya"],
  ["/nigeria", "Nigeria"],
  ["/ghana", "Ghana"],
  ["/ethiopia", "Ethiopia"],
  ["/tanzania", "Tanzania"],
  ["/uganda", "Uganda"],
  ["/get-quote", "Request a quote"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/partners", "Partners"],
  ["/blog", "Blog"],
  ["/returns-and-refund-policy", "Returns and refunds"],
  ["/terms-and-conditions", "Terms and conditions"],
  ["/privacy-policy", "Privacy policy"],
]
// The company's own profiles. Keep in step with SOCIAL_LINKS in
// src/components/footer/footerLinks.ts and sameAs in src/pages/Index.tsx.
const SOCIAL_PROFILES = [
  ["Facebook", "https://www.facebook.com/hamtoscomputers/"],
  ["X", "https://x.com/HamtosComputers"],
  ["YouTube", "https://www.youtube.com/@hamtoscomputers"],
  ["LinkedIn", "https://www.linkedin.com/company/hamtos-trading/"],
]
const SITE_FOOTER =
  `<footer style="max-width:72rem;margin:0 auto;padding:1rem;font-family:system-ui,sans-serif"><nav aria-label="Site"><ul>` +
  SITE_FOOTER_LINKS.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("") +
  `</ul></nav><p>Hamtos Computers Trading LLC, Dubai. <a href="tel:+97142528481">+971 4 252 8481</a>, <a href="mailto:info@hamtos.com">info@hamtos.com</a></p>` +
  `<p>Follow us: ${SOCIAL_PROFILES.map(([label, url]) => `<a href="${url}" rel="me">${label}</a>`).join(", ")}</p></footer>`

const FALLBACK_STYLE = "max-width:72rem;margin:0 auto;padding:1.5rem 1rem;font-family:system-ui,sans-serif;line-height:1.5"

// Same sentence the form page shows, plus the facts already in its meta
// description, and links to the category hubs a buyer can quote from.
const QUOTE_INTRO =
  `<p>Tell us what you need and the sales team will reply with pricing.</p>` +
  `<p>Request a quote for switches, routers, firewalls and Wi-Fi from Hamtos Computers in Dubai, with bulk order pricing and delivery to the UAE and Africa.</p>` +
  `<ul>` +
  [
    ["/category/network-switches", "Network switches"],
    ["/category/routers-firewalls", "Routers and firewalls"],
    ["/category/wireless", "Wireless"],
    ["/category/ip-telephony", "IP telephony"],
    ["/category/networking-accessories", "Networking accessories"],
    ["/category/smart-home-security", "Security cameras and smart home"],
  ].map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("") +
  `</ul>` +
  `<h2>What to put in your request</h2>` +
  `<p>List the model numbers and how many of each you need. No model numbers yet? Describe the job instead, say 24 PoE cameras in a warehouse or Wi-Fi for a 40-room guesthouse.</p>` +
  `<p>Tell us which country the order ships to, so the quote covers delivery to the right place.</p>` +
  `<h2>Bulk and project orders</h2>` +
  `<p>Buying for more than one site, or the same switch by the dozen? Put it all in one request. Bulk quantities are priced lower than single units, and one quote is easier to get signed off than five.</p>` +
  `<p>If your team already runs UniFi, Omada or another controller, say so and ask us to keep the quote within that range, so the new kit joins the network you have.</p>`

/** Raw-HTML "Related products" list for a product page (same subcategory). */
function relatedHtml(items, sub, heading) {
  if (!items.length) return ""
  const more = sub ? `<p><a href="${esc(sub.path)}">See all ${esc(sub.name)}</a></p>` : ""
  return (
    `<section aria-labelledby="related-products"><h2 id="related-products">${esc(heading)}</h2><ul>` +
    items.map((q) => `<li><a href="/product/${esc(q.slug)}">${esc(q.name)}</a></li>`).join("") +
    `</ul>${more}</section>`
  )
}

/** Main photo of a product page. Lazy pages wait for JavaScript; crawlers and the first paint get this one. */
function photoHtml(p, name) {
  if (!/^https?:/.test(p.img || "") || /no_image/i.test(p.img)) return ""
  return (
    `<p><img src="${esc(p.img)}" alt="${esc(name)}" width="420" height="420" fetchpriority="high" ` +
    `style="display:block;width:100%;max-width:420px;height:auto;aspect-ratio:1/1;object-fit:contain;background:#fff;border-radius:12px" /></p>`
  )
}

const PRODUCTS_INTRO =
  `<p>Every product is priced on quotation. Add what you need to your quote list and send it as one request.</p><ul>` +
  SITE_FOOTER_LINKS.filter(([href]) => /^\/(category|brand)\//.test(href)).map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("") +
  `</ul><p><a href="/get-quote">Request a quote</a></p>`

/** The ERP's specification rows, for products without datasheet copy (that copy has its own table). */
function specsHtml(rows, name) {
  if (rows.length < 2) return ""
  return (
    `<h2>${esc(name)} specifications</h2><table style="border-collapse:collapse;width:100%;max-width:44rem"><tbody>` +
    rows
      .map((r) => `<tr><th scope="row" style="text-align:left;vertical-align:top;padding:.4rem 1rem .4rem 0;width:38%">${esc(r.label)}</th><td style="padding:.4rem 0">${esc(r.value)}</td></tr>`)
      .join("") +
    `</tbody></table>`
  )
}

function write(route, html) {
  const dir = path.join(DIST, route)
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, "index.html"), html)
}

async function main() {
  const entryPath = path.join(ROOT, ".prerender", "entry.js")
  const r = await import(pathToFileURL(entryPath).href)
  const template = readFileSync(path.join(DIST, "index.html"), "utf8")
  const cat = await loadCatalogue((s) => !r.isUaeOnlyCopy(s))

  // dist/index.html is left untouched on purpose: nginx also serves it as the
  // fallback for every route without a file (cart,
  // unknown URLs), so homepage-only tags there would leak onto those pages.

  // Homepage copy for nginx's `location = /` (Screaming Frog 15 Dec 2026:
  // homepage had no canonical and 0 words, because "/" is served the shared
  // SPA shell). dist/home.html = the shell's homepage head + a canonical, with
  // the noscript intro moved into #root so crawlers read it as page text.
  // React's createRoot replaces #root on mount. Until nginx points "/" at this
  // file it is unused; its canonical keeps /home.html itself out of search.
  {
    const ns = template.match(/<noscript>([\s\S]*?)<\/noscript>/)
    if (!ns) throw new Error("index.html has no noscript homepage intro")
    // The first slide (src/content/heroSlides.json) is the page's largest image,
    // so it is in the HTML instead of waiting for the script and the ERP.
    const [hero] = JSON.parse(readFileSync(path.join(ROOT, "src", "content", "heroSlides.json"), "utf8"))
    for (const f of [hero.phone, hero.wide]) if (!existsSync(path.join(DIST, f))) throw new Error(`homepage slide ${f} is missing`)
    const heroImg =
      `<picture><source media="(max-width: 639px)" srcset="${hero.phone}" type="image/webp" />` +
      `<img src="${hero.wide}" alt="" width="1600" height="425" fetchpriority="high" ` +
      `style="display:block;width:100%;height:auto;aspect-ratio:2/1;object-fit:cover;object-position:left;max-height:480px;border-radius:12px" /></picture>`
    let home = template
      .replace(/\s*<!--[^>]*crawlers that do not run JavaScript[\s\S]*?<\/noscript>/, "")
      .replace(
        "</head>",
        `    <link rel="canonical" href="${r.SITE_URL}/" data-rh="true" />\n` +
          `    <link rel="preload" as="image" type="image/webp" href="${hero.phone}" media="(max-width: 639px)" fetchpriority="high" />\n` +
          `    <link rel="preload" as="image" type="image/webp" href="${hero.wide}" media="(min-width: 640px)" fetchpriority="high" />\n  </head>`,
      )
      .replace('<div id="root"></div>', `<div id="root"><main style="${FALLBACK_STYLE}">${heroImg}${ns[1].trim()}</main>${SITE_FOOTER}</div>`)
    writeFileSync(path.join(DIST, "home.html"), home)
  }

  const simple = [
    ["get-quote", r.pages.quote(), "Request a Quote"],
    ["terms-and-conditions", r.pages.terms(), "Terms and Conditions"],
    ["privacy-policy", r.pages.privacy(), "Privacy Policy"],
    ["returns-and-refund-policy", r.pages.returns(), "Returns and Refund Policy"],
  ]
  for (const [route, head, h1] of simple) {
    // Policy pages are static text: render the whole page, not just the H1.
    const body = route === "get-quote" ? `<main style="${FALLBACK_STYLE}"><h1>${esc(h1)}</h1>${QUOTE_INTRO}</main>` : `<main>${r.policyBody(route)}</main>`
    write(route, page(template, head, body))
  }

  // All products. nginx also answers /products?category=N, ?brand=N and
  // ?search=... with this file. Every one of those is noindex, follow in the
  // browser (AllProductsPage.tsx), so the first HTML says the same instead of
  // repeating the homepage title and H1 with no canonical (1 Jan 2027).
  write("products", page(template, r.pages.allProducts(), `<main style="${FALLBACK_STYLE}"><h1>All products</h1>${PRODUCTS_INTRO}</main>`))

  // Test products (SKIP_IDS) still answer 200 with the homepage shell and one
  // of them gets search impressions. Until the ERP switches them off (ticket
  // P0-05) they get a noindex page, so search engines drop them.
  for (const p of cat.products) {
    if (!p || !p.name || !SKIP_IDS.has(String(p.id))) continue
    const route = `product/${r.createSlug(p.name)}`
    // Products in REMOVED_IDS are gone from the storefront, so their old URL
    // does not name them any more.
    const label = REMOVED_IDS.has(String(p.id)) ? "Product not found" : p.name
    write(route, page(template, r.pages.noindex(`/${route}`, label), `<main style="${FALLBACK_STYLE}"><h1>${esc(label)}</h1></main>`))
  }

  // Products. Where two records share a name slug the API answers the slug
  // with the lower id, so that one is rendered (see ticket P0-06).
  const bySlug = new Map()
  const products = [...cat.products]
    .filter((p) => p && p.name && !p.FAILED && !SKIP_IDS.has(String(p.id)))
    .sort((a, b) => Number(a.id) - Number(b.id))
  // Slugs that will get a product page, worked out first so the "Related
  // products" lists below only ever link to pages that exist.
  const renderedSlugs = new Set(products.map((p) => r.createSlug(p.name)).filter(Boolean))
  let nProducts = 0
  for (const p of products) {
    const slug = r.createSlug(p.name)
    if (!slug || bySlug.has(slug)) continue
    bySlug.set(slug, p)
    const price = p.promo ? Number(p.promo) : Number(p.price)
    const out = r.pages.product({
      id: p.id, name: p.name, code: p.code, image: p.img || "/placeholder.svg?height=300&width=200", photos: p.photos,
      brandName: p.brand?.name || "Hamtos", price, inStock: Number(p.qty || 0) > 0,
      categoryName: p.cat?.name || "", categoryId: p.cat?.id || "", meta: p.desc,
    })
    const crumbs = [`<a href="/">Home</a>`]
    // Same trail as the BreadcrumbList: the prerendered /category/ hub pages.
    for (const c of r.categoryTrailFor(p.id)) crumbs.push(`<a href="${esc(c.path)}">${esc(c.name)}</a>`)
    // Phase 2 copy (src/content/productContent.ts) is rendered in full so the
    // first response carries the same H1, specs and FAQ the page shows.
    const copy = r.productBody(p.id, p.name)
    const h1 = r.productH1(p.name, copy?.h1)
    const body =
      `<main style="${FALLBACK_STYLE}">` +
      `<nav aria-label="Breadcrumb">${crumbs.join(" &rsaquo; ")}</nav>` +
      photoHtml(p, h1) +
      `<h1>${esc(h1)}</h1>` +
      `<p><a href="${esc(r.quoteHref("ask-for-product", p.name))}">Ask for Quotation</a></p>` +
      (copy
        ? copy.html
        : `<h2>About the ${esc(r.productH1(p.name))}</h2>` +
          // A cut-off excerpt ("…") is replaced by whole sentences from the same
          // text, after the line that names the product. The excerpt and the
          // snippet are the same text when it fits.
          (out.seo.excerpt.endsWith("…") && p.lead
            ? [out.seo.description, r.fixBrandSpelling(p.lead)]
            : [...new Set([out.seo.excerpt, out.seo.description])]).filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join("") +
          specsHtml(r.hardwareSpecs(p.specs), h1)) +
      (p.brand?.id && p.brand?.name ? `<p>Brand: <a href="/brand/${esc(brandSlug(p.brand.id, p.brand.name))}">${esc(brandDisplayName(p.brand.name))}</a></p>` : "") +
      relatedHtml(r.relatedProductsFor(p.id).filter((q) => q.slug !== slug && renderedSlugs.has(q.slug)), r.categoryTrailFor(p.id).at(-1), `Similar to ${r.productH1(p.name, copy?.h1)}`) +
      `</main>`
    write(out.path, page(template, out.head, body))
    nProducts++
  }

  // Brands with at least one rendered product, at /brand/<brand-name-slug>.
  // The old /brand/<id>/products URLs get a redirect page (canonical + instant
  // refresh) so they keep working until nginx answers them with a 301.
  let nBrands = 0
  const storePages = new Map(r.brandPages().map((p) => [String(p.brandId), p]))
  for (const b of cat.brands ?? []) {
    const items = [...bySlug.entries()].filter(([, p]) => String(p.brand?.id) === String(b.id))
    if (!items.length) continue
    const slug = brandSlug(b.id, b.name)
    const name = brandDisplayName(b.name)
    const target = `/brand/${slug}`
    const links = items.map(([pslug, p]) => `<li><a href="/product/${pslug}">${esc(p.name)}</a></li>`).join("")
    const body =
      `<main style="${FALLBACK_STYLE}"><h1>${esc(name)} Products</h1>` +
      `<p>Showing ${items.length} products from ${esc(name)}</p><ul>${links}</ul></main>`
    // Brands with a store page (src/content/brandPages.ts) get the full body;
    // same dead-link check as the country and category pages below.
    const store = storePages.get(String(b.id))
    if (store) {
      const missing = store.productSlugs.filter((s) => !bySlug.has(s))
      if (missing.length) throw new Error(`/${store.route} links to unknown product slugs: ${missing.join(", ")}`)
      write(store.route, page(template, store.head, `<main>${store.body}</main>`))
    } else {
      write(`brand/${slug}`, page(template, r.pages.brand(target, name), body))
    }
    write(`brand/${b.id}/products`, redirectPage(`${r.SITE_URL}${target}`, name))
    nBrands++
  }

  // Brand pages with no ERP brand behind them (Ruijie Reyee), and every
  // brand's product list at /brand/<slug>/products.
  const brandLists = r.brandShopPages()
  for (const c of [...storePages.values()].filter((p) => p.brandId === null).concat(brandLists)) {
    const missing = c.productSlugs.filter((s) => !bySlug.has(s))
    if (missing.length) throw new Error(`/${c.route} links to unknown product slugs: ${missing.join(", ")}`)
    write(c.route, page(template, c.head, `<main>${c.body}</main>`))
  }

  // Country landing pages (src/content/countryPages.ts): full body, so the
  // first response carries all the copy. Fails the build if a page links to a
  // product slug that was not rendered, so a renamed product can't leave a
  // dead link.
  const countries = r.countryPages()
  for (const c of countries) {
    const missing = c.productSlugs.filter((s) => !bySlug.has(s))
    if (missing.length) throw new Error(`/${c.route} links to unknown product slugs: ${missing.join(", ")}`)
    write(c.route, page(template, c.head, `<main>${c.body}</main>`))
  }

  // Category hubs and subcategories (src/content/categories.ts), with every
  // product linked; and the Partners page. Same dead-link check as above.
  const categories = r.categoryPages()
  for (const c of categories) {
    const missing = c.productSlugs.filter((s) => !bySlug.has(s))
    if (missing.length) throw new Error(`/${c.route} links to unknown product slugs: ${missing.join(", ")}`)
    write(c.route, page(template, c.head, `<main>${c.body}</main>`))
  }
  const contact = r.contactPage()
  write(contact.route, page(template, contact.head, `<main>${contact.body}</main>`))
  const about = r.aboutPage()
  write(about.route, page(template, about.head, `<main>${about.body}</main>`))
  for (const alias of ABOUT_ALIASES) write(alias, redirectPage(`${r.SITE_URL}/about`, "About", "About HamtoS"))
  const partners = r.partnersPage()
  write(partners.route, page(template, partners.head, `<main>${partners.body}</main>`))

  // Ruijie Reyee model pages (src/content/ruijieReyee.ts).
  const ruijie = r.ruijiePages()
  for (const c of ruijie) write(c.route, page(template, c.head, `<main>${c.body}</main>`))

  // Static model pages /brand/<brand>/<model> (src/content/models). The brand
  // page itself is the ERP brand store page written above.
  const models = r.modelPages()
  for (const c of models) write(c.route, page(template, c.head, `<main>${c.body}</main>`))

  // Blog list and articles (content/blog, scripts/build-blog.mjs). An article
  // that links to a page we do not have stops the build.
  const blog = await r.blogPages()
  for (const c of blog) write(c.route, page(template, c.head, `<main>${c.body}</main>`))
  for (const c of blog)
    for (const href of c.links)
      if (!existsSync(path.join(DIST, href.slice(1), "index.html"))) throw new Error(`/${c.route} links to ${href}, which was not rendered`)

  const deadFooter = SITE_FOOTER_LINKS.map(([href]) => href).filter((href) => !existsSync(path.join(DIST, href.slice(1), "index.html")))
  if (deadFooter.length) throw new Error(`site footer links to pages that were not rendered: ${deadFooter.join(", ")}`)

  console.log(
    `prerender: ${nProducts} products, ${nBrands} ERP brands, ${brandLists.length} brand product lists, 4 pages, ${countries.length} country pages, ${categories.length} category pages, about, contact, partners, ${blog.length - 1} blog articles, ${ruijie.length} Ruijie Reyee pages, ${models.length} model pages (data: ${cat.source}, ${cat.taken})`,
  )
}

main().catch((err) => {
  console.error(`prerender: FAILED (${err.message}). dist/ keeps the plain SPA shell.`)
  process.exitCode = 1
})
