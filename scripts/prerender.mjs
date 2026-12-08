// Ticket P0-01: write route-specific HTML so titles, descriptions, canonicals,
// one H1 and Product/Breadcrumb JSON-LD are in the first response, before any
// JavaScript runs. Runs after `vite build` and the SSR build of
// src/prerender/entry.tsx (see package.json).
//
// Catalogue data: the live API when it is reachable, otherwise the committed
// snapshot scripts/catalogue-snapshot.json (taken in a browser right before
// the build, because the build workspace cannot reach portal.hamtos.com).
//
// The VPS serves dist/ with nginx. A prerendered route is written as
// dist/<path>/index.html, which nginx serves for /<path> when its try_files
// includes $uri/ . Routes with a query string (category listings) are not
// prerendered: nginx cannot choose a file by query string.
//
// Deliberately NOT prerendered (they keep today's shell):
//   /                    dist/index.html is also the SPA fallback for every route
//   /products            its file would also answer /products?category=N
//   test products and retired duplicates   ids in src/lib/seo-exclusions.json (P0-05, P0-06)
//   products with no name, and brands with no products.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const DIST = path.join(ROOT, "dist")
const SNAPSHOT = path.join(ROOT, "scripts", "catalogue-snapshot.json")
const API = process.env.SITEMAP_API_URL || "https://portal.hamtos.com/api/v1"
const KEY = process.env.VITE_API_KEY || "s40cs8wg4cwwo8cgsko0o4g88www8g4co8w4k004"
const EXCL = JSON.parse(readFileSync(path.join(ROOT, "src", "lib", "seo-exclusions.json"), "utf8"))
const SKIP_IDS = new Set([...EXCL.testProductIds, ...EXCL.retiredDuplicateIds].map(String))
const SKIP_BRANDS = new Set(EXCL.noindexBrandIds.map(String))

const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

async function fromApi() {
  const get = async (endpoint, params = {}) => {
    const url = new URL(`${API}/${endpoint}`)
    for (const [k, v] of Object.entries({ ...params, "api-key": KEY })) url.searchParams.set(k, String(v))
    const res = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(15000) })
    if (!res.ok) throw new Error(`${endpoint}: HTTP ${res.status}`)
    return res.json()
  }
  const norm = (h) =>
    !h ? "" : String(h).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim()
  const list = []
  for (let start = 1; ; start += 200) {
    const page = await get("products", { limit: 200, start })
    list.push(...(page.data ?? []))
    if ((page.data ?? []).length < 200) break
  }
  const products = []
  for (const row of list) {
    const j = await get(`products/slug/${row.id}`, { include: "brand,category,photos" })
    const d = j.data ?? j
    products.push({
      id: d.id, name: d.name, code: d.code || "", price: d.unit_price || d.net_price || d.price,
      promo: d.promo_price || null, qty: d.quantity, img: d.image_url || "", imgf: d.image || "",
      photos: Array.isArray(d.photos) ? d.photos.map((p) => p.photo_url || p.photo).filter(Boolean) : [],
      brand: d.brand && typeof d.brand === "object" ? { id: d.brand.id, name: d.brand.name } : null,
      cat: d.category && typeof d.category === "object" ? { id: d.category.id, name: d.category.name } : null,
      desc: [d.metadata, d.overview, d.details, d.product_details].map(norm).find(Boolean) || "",
    })
  }
  const brands = (await get("brands", { limit: 500 })).data ?? []
  return { taken: new Date().toISOString(), source: "api", products, brands }
}

async function loadCatalogue() {
  try {
    return await fromApi()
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
  html = html.replace("</head>", `    ${headHtml}\n  </head>`)
  if (!keepNoscript) html = html.replace(/\s*<!--[^>]*crawlers that do not run JavaScript[\s\S]*?<\/noscript>/, "")
  if (bodyHtml) html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`)
  return html
}

const FALLBACK_STYLE = "max-width:72rem;margin:0 auto;padding:1.5rem 1rem;font-family:system-ui,sans-serif;line-height:1.5"

function write(route, html) {
  const dir = path.join(DIST, route)
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, "index.html"), html)
}

async function main() {
  const entryPath = path.join(ROOT, ".prerender", "entry.js")
  const r = await import(pathToFileURL(entryPath).href)
  const template = readFileSync(path.join(DIST, "index.html"), "utf8")
  const cat = await loadCatalogue()

  // dist/index.html is left untouched on purpose: nginx also serves it as the
  // fallback for every route without a file (cart, /products?category=N,
  // unknown URLs), so homepage-only tags there would leak onto those pages.

  const simple = [
    ["get-quote", r.pages.quote(), "Request a Quote"],
    ["terms-and-conditions", r.pages.terms(), "Terms and Conditions"],
    ["privacy-policy", r.pages.privacy(), "Privacy Policy"],
    ["returns-and-refund-policy", r.pages.returns(), "Returns and Refund Policy"],
  ]
  for (const [route, head, h1] of simple) {
    write(route, page(template, head, `<main style="${FALLBACK_STYLE}"><h1>${esc(h1)}</h1></main>`))
  }

  // Products. Where two records share a name slug the API answers the slug
  // with the lower id, so that one is rendered (see ticket P0-06).
  const bySlug = new Map()
  const products = [...cat.products]
    .filter((p) => p && p.name && !p.FAILED && !SKIP_IDS.has(String(p.id)))
    .sort((a, b) => Number(a.id) - Number(b.id))
  let nProducts = 0
  for (const p of products) {
    const slug = r.createSlug(p.name)
    if (!slug || bySlug.has(slug)) continue
    bySlug.set(slug, p)
    const price = p.promo ? Number(p.promo) : Number(p.price)
    const out = r.pages.product({
      name: p.name, code: p.code, image: p.img || "/placeholder.svg?height=300&width=200", photos: p.photos,
      brandName: p.brand?.name || "Hamtos", price, inStock: Number(p.qty || 0) > 0,
      categoryName: p.cat?.name || "", categoryId: p.cat?.id || "", meta: p.desc,
    })
    const crumbs = [`<a href="/">Home</a>`]
    if (p.cat?.id && p.cat?.name) crumbs.push(`<a href="/products?category=${esc(p.cat.id)}">${esc(p.cat.name)}</a>`)
    const body =
      `<main style="${FALLBACK_STYLE}">` +
      `<nav aria-label="Breadcrumb">${crumbs.join(" &rsaquo; ")}</nav>` +
      `<h1>${esc(p.name)}</h1>` +
      (price > 0 ? `<p>AED ${esc(price.toFixed(2))}</p>` : "") +
      (out.seo.description ? `<p>${esc(out.seo.description)}</p>` : "") +
      (p.brand?.id && p.brand?.name ? `<p>Brand: <a href="/brand/${esc(p.brand.id)}/products">${esc(p.brand.name)}</a></p>` : "") +
      `</main>`
    write(out.path, page(template, out.head, body))
    nProducts++
  }

  // Brands with at least one rendered product.
  let nBrands = 0
  for (const b of cat.brands ?? []) {
    const items = [...bySlug.entries()].filter(([, p]) => String(p.brand?.id) === String(b.id))
    if (!items.length || SKIP_BRANDS.has(String(b.id))) continue
    const links = items.map(([slug, p]) => `<li><a href="/product/${slug}">${esc(p.name)}</a></li>`).join("")
    const body =
      `<main style="${FALLBACK_STYLE}"><h1>${esc(b.name)} Products</h1>` +
      `<p>Showing ${items.length} products from ${esc(b.name)}</p><ul>${links}</ul></main>`
    write(`brand/${b.id}/products`, page(template, r.pages.brand(String(b.id), b.name), body))
    nBrands++
  }

  console.log(`prerender: ${nProducts} products, ${nBrands} brands, 4 pages (data: ${cat.source}, ${cat.taken})`)
}

main().catch((err) => {
  console.error(`prerender: FAILED (${err.message}). dist/ keeps the plain SPA shell.`)
  process.exitCode = 1
})
