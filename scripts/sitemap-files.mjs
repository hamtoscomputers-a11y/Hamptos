// The sitemap on disk: dist/sitemap.xml is an index, and each kind of page has
// its own file, so Search Console reports indexing per kind.
//
// The build scripts still work on one flat list. readSitemap() joins the files
// (or reads an old flat sitemap.xml) and writeSitemap() splits the list again.

import { readFileSync, writeFileSync, existsSync } from "node:fs"
import path from "node:path"

const SITE = "https://hamtos.com"
const NS = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
const HEAD = '<?xml version="1.0" encoding="UTF-8"?>'

/** File name, and the paths that go in it. The first match wins; the rest are "pages". */
const KINDS = [
  ["sitemap-products.xml", /^\/product\//],
  ["sitemap-models.xml", /^\/brand\/[^/]+\/(?!products$)[^/]+$/],
  ["sitemap-blog.xml", /^\/blog(\/|$)/],
  ["sitemap-pages.xml", /./],
]
export const SITEMAP_FILES = ["sitemap.xml", ...KINDS.map(([file]) => file)]

const flat = (lines) => `${HEAD}\n<urlset ${NS}>\n${lines.join("\n")}\n</urlset>\n`
const urlLines = (xml) => xml.match(/ *<url>[\s\S]*?<\/url>/g) ?? []

/** Every URL as one <urlset>, or null when a file is missing. */
export function readSitemap(dist) {
  const index = path.join(dist, "sitemap.xml")
  if (!existsSync(index)) return null
  const xml = readFileSync(index, "utf8")
  if (!xml.includes("<sitemapindex")) return xml
  const files = KINDS.map(([file]) => path.join(dist, file))
  if (!files.every((f) => existsSync(f))) return null
  // Pages first, as the flat list had it.
  return flat([...files].reverse().flatMap((f) => urlLines(readFileSync(f, "utf8"))))
}

/** Writes the index and the per-kind files from one flat <urlset>. */
export function writeSitemap(dist, xml) {
  const lists = new Map(KINDS.map(([file]) => [file, []]))
  for (const line of urlLines(xml)) {
    const { pathname } = new URL(line.match(/<loc>([^<]+)<\/loc>/)[1].replace(/&amp;/g, "&"))
    lists.get(KINDS.find(([, test]) => test.test(pathname))[0]).push(line)
  }
  const entries = []
  for (const [file, lines] of [...lists].reverse()) {
    writeFileSync(path.join(dist, file), flat(lines))
    const newest = lines.flatMap((l) => l.match(/<lastmod>([^<]+)/)?.[1] ?? []).sort().at(-1)
    entries.push(`  <sitemap><loc>${SITE}/${file}</loc>${newest ? `<lastmod>${newest}</lastmod>` : ""}</sitemap>`)
  }
  writeFileSync(path.join(dist, "sitemap.xml"), `${HEAD}\n<sitemapindex ${NS}>\n${entries.join("\n")}\n</sitemapindex>\n`)
}
