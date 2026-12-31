// Adds <lastmod> to the sitemap files. Runs after scripts/prerender.mjs, so it
// can look at the HTML each URL will actually serve.
//
// A URL's lastmod only moves when the page's own HTML changes. Every build
// renames the hashed files under /assets/, so those names are blanked out
// before hashing, and so is the shared footer; a rebuild with no content change keeps the old date.
//
// scripts/sitemap-lastmod.json keeps { url: { hash, lastmod } } and is
// committed with dist/. It was first filled from git history (the date the
// page's current HTML first reached main), see seo-management notes.
//
// Usage: node scripts/sitemap-lastmod.mjs [YYYY-MM-DD]
// The optional date replaces "today" (UTC) for pages that changed.

import { readFileSync, writeFileSync, existsSync } from "node:fs"
import { createHash } from "node:crypto"
import { fileURLToPath } from "node:url"
import path from "node:path"
import { readSitemap, writeSitemap } from "./sitemap-files.mjs"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const DIST = path.join(ROOT, "dist")
const MANIFEST = path.join(ROOT, "scripts", "sitemap-lastmod.json")
const SITE = "https://hamtos.com"

// The prerendered site footer is the same on every page, so a new footer link
// is left out too: it would otherwise date the whole site as changed.
// The site-wide twitter:site handle is pinned to the value the stored hashes
// were made with, for the same reason (corrected 28 Dec 2026).
export const normalize = (html) =>
  html.replace(/(<meta name="twitter:site" content=")[^"]*"/, '$1@hamtos"').replace(/\/assets\/[^"'\s)]+/g, "/assets/x").replace(/<footer [^>]*><nav aria-label="Site">[\s\S]*?<\/footer>/g, "")
export const pageHash = (html) => createHash("sha256").update(normalize(html), "utf8").digest("hex")

export function fileFor(url) {
  const u = new URL(url)
  if (u.origin !== SITE || u.search) return null
  const p = decodeURIComponent(u.pathname).replace(/\/+$/, "")
  return p ? path.join(DIST, p, "index.html") : path.join(DIST, "index.html")
}

function main() {
  const existing = readSitemap(DIST)
  if (!existing) {
    console.warn("sitemap-lastmod: dist/sitemap*.xml missing, skipped (restore the backups, then rerun).")
    return
  }
  const arg = process.argv[2]
  if (arg && !/^\d{4}-\d{2}-\d{2}$/.test(arg)) throw new Error(`sitemap-lastmod: bad date ${arg}`)
  const today = arg || new Date().toISOString().slice(0, 10)
  const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {}

  let xml = existing.replace(/<lastmod>[^<]*<\/lastmod>/g, "")
  // A brand whose only products are hidden test records (Fanvil) counts as
  // having products in the ERP but gets no page, so it is not listed either.
  let dropped = 0
  xml = xml.replace(/ *<url><loc>([^<]+\/brand\/[a-z0-9-]+)<\/loc><\/url>\n/g, (whole, loc) => {
    if (existsSync(fileFor(loc))) return whole
    dropped++
    return ""
  })
  let changed = 0
  let dated = 0
  const seen = new Set()
  xml = xml.replace(/<url><loc>([^<]+)<\/loc><\/url>/g, (whole, locEsc) => {
    const loc = locEsc.replace(/&amp;/g, "&")
    const file = fileFor(loc)
    if (!file || !existsSync(file)) return whole
    seen.add(loc)
    const hash = pageHash(readFileSync(file, "utf8"))
    const prev = manifest[loc]
    if (!prev || prev.hash !== hash) {
      manifest[loc] = { hash, lastmod: today }
      changed++
    }
    dated++
    return `<url><loc>${locEsc}</loc><lastmod>${manifest[loc].lastmod}</lastmod></url>`
  })
  // URLs that left the sitemap leave the manifest too.
  for (const k of Object.keys(manifest)) if (!seen.has(k)) delete manifest[k]

  writeSitemap(DIST, xml)
  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]))
  writeFileSync(MANIFEST, JSON.stringify(sorted, null, 1) + "\n")
  console.log(`sitemap-lastmod: ${dated} URLs dated, ${changed} changed (lastmod ${today})${dropped ? `, ${dropped} brand without a page left out` : ""}.`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
