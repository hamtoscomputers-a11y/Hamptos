// Adds <lastmod> to the sitemap files. Runs after scripts/prerender.mjs, so it
// can look at the HTML each URL will actually serve.
//
// A URL's lastmod only moves when something a visitor or search engine reads
// has changed: title, description, robots, canonical, JSON-LD, text, headings,
// links, photos and alt text. Class names, styles, image sizes, loading hints,
// hashed file names, the phone quote bar and the shared footer are left out (since 1 Jan 2027). Before
// that, a CSS change dated 779 untouched model pages as new, and Google
// ignores lastmod on sites where it is not accurate.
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

/** Marks hashes made from signature(), so an older manifest is never mixed in. */
const HASH_VERSION = "v2:"

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1] ?? ""

/** The parts of a page that count as content, one per line. */
export function signature(html) {
  const cut = html.search(/<\/head>/i)
  const head = html.slice(0, cut)
  const out = [head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ""]
  for (const [tag] of head.matchAll(/<meta [^>]*>/gi))
    if (/\sname="(description|robots)"/i.test(tag)) out.push(`${attr(tag, "name")}=${attr(tag, "content")}`)
  for (const [tag] of head.matchAll(/<link [^>]*>/gi)) if (/\srel="canonical"/i.test(tag)) out.push(`canonical=${attr(tag, "href")}`)
  for (const [, json] of html.matchAll(/<script [^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) out.push(json.trim())
  const body = html
    .slice(cut)
    // The site footer is the same on every page: a new footer link is not a change to them all.
    .replace(/<footer [^>]*><nav aria-label="Site">[\s\S]*?<\/footer>/gi, "")
    // So is the fixed quote bar phones show (MobileQuoteBar.tsx).
    .replace(/<div class="fixed inset-x-0 bottom-0[\s\S]*?<\/a><\/div>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/gi, (tag, close, name) => {
      const n = name.toLowerCase()
      if (/^h[1-6]$/.test(n)) return `\n<${close}${n}>`
      if (close) return " "
      if (n === "a") return `\n[${attr(tag, "href")}] `
      if (n === "img") return `\n(${attr(tag, "src").replace(/\/assets\/[^"'\s)]+/, "/assets/x")}|${attr(tag, "alt")}) `
      return " "
    })
  out.push(body.replace(/\s+/g, " ").trim())
  return out.join("\n")
}
export const pageHash = (html) => HASH_VERSION + createHash("sha256").update(signature(html), "utf8").digest("hex").slice(0, 40)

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

  // Comparing against hashes from the old method would date every page as new.
  const old = Object.values(manifest).filter((m) => !String(m.hash).startsWith(HASH_VERSION)).length
  if (old) throw new Error(`sitemap-lastmod: ${old} hashes in scripts/sitemap-lastmod.json use the old method. Take that file from main and rerun.`)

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
