// Turns the published articles in content/blog/*.md into the data the blog
// pages read: src/content/blog/index.json (cards, SEO fields) and one file per
// article in src/content/blog/posts/. Runs first in `npm run build`.
//
// Only published articles live in content/blog. Each needs `date: YYYY-MM-DD`
// (publish date) in its front matter, and may have `updated:`.
// A link to a /blog/ article that is not published yet is printed as plain
// text, and becomes a link in the build that publishes it.

import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"
import { Marked } from "marked"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const SRC = path.join(ROOT, "content", "blog")
const OUT = path.join(ROOT, "src", "content", "blog")
const REQUIRED = ["slug", "title", "metaTitle", "description", "excerpt", "topic", "date"]

function read(file) {
  const text = readFileSync(path.join(SRC, file), "utf8")
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) throw new Error(`${file}: no front matter`)
  const meta = {}
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":")
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1")
  }
  for (const k of REQUIRED) if (!meta[k]) throw new Error(`${file}: "${k}" is missing`)
  for (const k of ["date", "updated"]) if (meta[k] && !/^\d{4}-\d{2}-\d{2}$/.test(meta[k])) throw new Error(`${file}: bad ${k}`)
  if (!existsSync(path.join(ROOT, "public", "images", "blog", `${meta.slug}.jpg`))) throw new Error(`${file}: no cover public/images/blog/${meta.slug}.jpg`)
  return { meta, body: m[2] }
}

const idFor = (text) => text.toLowerCase().replace(/<[^>]+>|&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

function render(body, published) {
  const toc = []
  const marked = new Marked({ gfm: true })
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens)
        const id = idFor(html)
        if (depth === 2) toc.push({ id, text: html.replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&") })
        return `<h${depth} id="${id}">${html}</h${depth}>\n`
      },
      link({ href, tokens }) {
        const text = this.parser.parseInline(tokens)
        const post = href.match(/^\/blog\/([a-z0-9-]+)$/)
        if (post && !published.has(post[1])) return text
        return href.startsWith("/") ? `<a href="${href}">${text}</a>` : `<a href="${href.replace(/&/g, "&amp;")}" target="_blank" rel="noopener">${text}</a>`
      },
    },
  })
  const html = marked.parse(body).replace(/<table>/g, '<div class="table-wrap" tabindex="0"><table>').replace(/<\/table>/g, "</table></div>")
  return { html, toc }
}

const posts = readdirSync(SRC).filter((f) => f.endsWith(".md")).map(read)
const published = new Set(posts.map((p) => p.meta.slug))
if (published.size !== posts.length) throw new Error("two articles share a slug")

rmSync(path.join(OUT, "posts"), { recursive: true, force: true })
mkdirSync(path.join(OUT, "posts"), { recursive: true })
const index = []
for (const { meta, body } of posts) {
  const words = body.split(/\s+/).length
  const entry = {
    slug: meta.slug, title: meta.title, metaTitle: meta.metaTitle, description: meta.description, excerpt: meta.excerpt,
    topic: meta.topic, hubs: (meta.hubs ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    date: meta.date, updated: meta.updated || meta.date, minutes: Math.max(1, Math.round(words / 220)),
  }
  index.push(entry)
  writeFileSync(path.join(OUT, "posts", `${meta.slug}.json`), JSON.stringify({ ...render(body, published), words }) + "\n")
}
index.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
writeFileSync(path.join(OUT, "index.json"), JSON.stringify(index, null, 1) + "\n")
console.log(`blog: ${index.length} published article(s), newest ${index[0]?.slug ?? "none"}`)
