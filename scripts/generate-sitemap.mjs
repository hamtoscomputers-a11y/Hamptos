// Writes the sitemap files (scripts/sitemap-files.mjs) from the live catalogue. Runs after `vite build`
// (see package.json), so the committed dist/ the VPS serves carries a sitemap
// that is as fresh as the last build.
//
// URLs match what the storefront links to and what src/components/Seo.tsx
// declares as canonical:
//   products   /product/<createSlug(name)>
//   brands     /brand/<brand-name-slug>   (scripts/brands.mjs)
//   categories /category/<hub>[/<sub>]   (prerendered hubs, CATEGORY_URLS)
//
// If the API cannot be reached the build still succeeds, but the existing
// files are kept rather than replaced with a partial one.

import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"
import { brandSlug } from "./brands.mjs"
import { erpGet } from "./erp-api.mjs"
import { readSitemap, writeSitemap } from "./sitemap-files.mjs"

const SITE = "https://hamtos.com"
// ERP test records (ticket P0-05): never listed. Same ids as SKIP_IDS in prerender.mjs.
const TEST_IDS = new Set(["70", "71", "494"])
const TEST_SLUGS = ["test", "test-products-new-testing", "asfdafsdf"]
// Same public storefront key the browser bundle sends (src/api/axios.ts).
const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist")

// Keep in step with createSlug in src/lib/utils.ts.
const createSlug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")

// Country landing pages. Keep in step with COUNTRY_PAGES in src/content/countryPages.ts.
const COUNTRY_URLS = ["kenya", "nigeria", "ghana", "ethiopia", "tanzania", "uganda"].map((c) => `${SITE}/${c}`)

// Category hubs and subcategories, plus the Partners page. Keep in step with
// CATEGORY_HUBS in src/content/categories.ts.
const CATEGORY_URLS = [
  "network-switches", "network-switches/poe-switches", "network-switches/managed-switches",
  "network-switches/smart-switches", "network-switches/unmanaged-switches",
  "network-switches/core-aggregation-switches", "network-switches/cloud-router-switches",
  "routers-firewalls", "routers-firewalls/routers", "routers-firewalls/gateways", "routers-firewalls/firewalls",
  "routers-firewalls/wifi-routers", "routers-firewalls/mobile-routers",
  "wireless", "wireless/access-points", "wireless/controllers",
  "wireless/mesh-wifi", "wireless/range-extenders", "wireless/wifi-adapters", "wireless/wireless-bridges",
  "ip-telephony", "ip-telephony/ip-phones", "ip-telephony/ip-pbx-voip-gateways",
  "networking-accessories", "networking-accessories/poe-injectors-power",
  "networking-accessories/sfp-modules", "networking-accessories/fiber-media-converters", "networking-accessories/other-accessories",
  "networking-accessories/usb-hubs-adapters",
  "smart-home-security", "smart-home-security/security-cameras", "smart-home-security/video-recorders",
  "smart-home-security/smart-home-devices", "smart-home-security/robot-vacuums", "smart-home-security/camera-accessories",
].map((c) => `${SITE}/category/${c}`)
// Ruijie Reyee brand page and model pages. Keep in step with REYEE_PRODUCTS
// in src/content/ruijieReyee.ts (slug = model number).
const RUIJIE_URLS = [
  "",
  ...[
    "rg-rap2260g", "rg-rap2266", "rg-rap2260h", "rg-rap2200e", "rg-rap2200f", "rg-rap1200f",
    "rg-rap6262g", "rg-rap6260h", "rg-rap62-od", "rg-rap72pro", "rg-rap72pro-od",
    "rg-eg105g-p-v3", "rg-eg105g-v3", "rg-eg210g-p-v3", "rg-eg305gh-p-e", "rg-eg406xs",
    "rg-es206gs-p", "rg-es209gc-p", "rg-es210gs-p", "rg-es205gc-p", "rg-es110gs-p-l", "rg-es118gs-p-l",
    "rg-es220gs-p", "rg-es228gs-lp", "rg-es228gs-p", "rg-es05g-l",
    "rg-airmetro460g", "rg-airmetro550g-b", "rg-est310-v2", "rg-poe-af15",
  ].map((m) => `/${m}`),
].map((m) => `${SITE}/brand/ruijie-reyee${m}`)
// Static model pages /brand/<brand>/<model>, read from src/content/modelIndex.ts
// (generated, one `"brand": "...", "slug": "..."` pair per model).
const MODEL_URLS = [
  ...readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "content", "modelIndex.ts"), "utf8").matchAll(
    /"brand": "([a-z0-9-]+)",\s*"slug": "([a-z0-9-]+)"/g,
  ),
].map((m) => `${SITE}/brand/${m[1]}/${m[2]}`)
// Every brand's product list. Keep in step with BRAND_PAGES in src/content/brandPages.ts.
const BRAND_LIST_URLS = ["tp-link", "ubiquiti", "mikrotik", "huawei", "d-link", "grandstream", "hikvision", "dahua", "ruijie-reyee"].map(
  (b) => `${SITE}/brand/${b}/products`,
)
// The blog list and every published article (scripts/build-blog.mjs).
const BLOG_URLS = [
  `${SITE}/blog`,
  ...JSON.parse(readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src", "content", "blog", "index.json"), "utf8")).map(
    (p) => `${SITE}/blog/${p.slug}`,
  ),
]
const STATIC_URLS = [...COUNTRY_URLS, ...CATEGORY_URLS, `${SITE}/about`, `${SITE}/contact`, `${SITE}/partners`, ...BLOG_URLS, ...RUIJIE_URLS, ...BRAND_LIST_URLS, ...MODEL_URLS]

const xmlEscape = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")

async function allProducts() {
  const limit = 200
  const out = []
  // `start` is a 1-based offset on this API.
  for (let start = 1; ; start += limit) {
    const page = await erpGet("products", { limit, start })
    const rows = page.data ?? []
    out.push(...rows)
    if (rows.length < limit || out.length >= Number(page.total ?? 0)) break
  }
  return out
}

async function main() {
  const products = await allProducts()
  const brands = (await erpGet("brands", { limit: 500 })).data

  const urls = new Set([
    `${SITE}/`,
    `${SITE}/get-quote`,
    `${SITE}/terms-and-conditions`,
    `${SITE}/privacy-policy`,
    `${SITE}/returns-and-refund-policy`,
    ...STATIC_URLS,
  ])

  // Category listings (/products?category=N) are not listed: they are the SPA
  // shell with the homepage head and no canonical in the first response. The
  // prerendered /category/ hubs in CATEGORY_URLS replace them.
  for (const b of brands) {
    if (b.product_count !== undefined && !(Number(b.product_count) > 0)) continue
    const slug = brandSlug(b.id, b.name)
    if (slug) urls.add(`${SITE}/brand/${slug}`)
  }
  for (const p of products) {
    if (TEST_IDS.has(String(p.id))) continue
    const slug = createSlug(String(p.name ?? ""))
    if (slug) urls.add(`${SITE}/product/${slug}`)
  }

  const body = [...urls].map((u) => `  <url><loc>${xmlEscape(u)}</loc></url>`).join("\n")
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
  writeSitemap(DIST, xml)
  console.log(`sitemap: ${urls.size} URLs (${products.length} products, ${brands.length} brands) -> dist/sitemap.xml`)
}

// When the API is unreachable the existing sitemap is kept, but static pages
// added since it was written (the country pages) are still added to it.
function addStaticToExisting(existing) {
  // <lastmod> is added again afterwards by scripts/sitemap-lastmod.mjs.
  let xml = existing.replace(/<lastmod>[^<]*<\/lastmod>/g, "")
  // Drop the ERP test products (noindex pages, see scripts/prerender.mjs).
  for (const slug of TEST_SLUGS) xml = xml.replace(`  <url><loc>${SITE}/product/${slug}</loc></url>\n`, "")
  // /products and /products?category=N answer with the homepage shell (homepage
  // title, no canonical), so they are not listed as indexable pages.
  xml = xml.replace(/  <url><loc>https:\/\/hamtos\.com\/products(\?[^<]*)?<\/loc><\/url>\n/g, "")
  writeSitemap(DIST, xml)
  const missing = STATIC_URLS.filter((u) => !xml.includes(`<loc>${xmlEscape(u)}</loc>`))
  if (!missing.length) return 0
  const add = missing.map((u) => `  <url><loc>${xmlEscape(u)}</loc></url>`).join("\n")
  writeSitemap(DIST, xml.replace("</urlset>", `${add}\n</urlset>`))
  return missing.length
}

main().catch((err) => {
  const existing = readSitemap(DIST)
  if (!existing) {
    console.warn(`sitemap: skipped (${err.message}).`)
    return
  }
  const added = addStaticToExisting(existing)
  console.warn(`sitemap: skipped (${err.message}). Kept the existing sitemap${added ? `, added ${added} new pages` : ""}.`)
})
