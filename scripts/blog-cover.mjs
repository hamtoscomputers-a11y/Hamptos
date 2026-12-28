// Draws the 1200x630 cover of an article: public/images/blog/<slug>.jpg.
// Usage: node scripts/blog-cover.mjs path/to/article.md [more.md ...]
// Front matter: `photos:` (paths under public/, comma separated) or `icon:`
// (battery, cctv, laptop, monitor, phone, router, server, wifi).
import { readFileSync, mkdirSync } from "node:fs"
import { fileURLToPath } from "node:url"
import path from "node:path"
import { chromium } from "playwright"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { BatteryCharging, Cctv, Laptop, Monitor, PhoneCall, Router, Server, Wifi } from "lucide-react"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const ICONS = { battery: BatteryCharging, cctv: Cctv, laptop: Laptop, monitor: Monitor, phone: PhoneCall, router: Router, server: Server, wifi: Wifi }
const dataUri = (file, type) => `data:${type};base64,${readFileSync(path.join(ROOT, file)).toString("base64")}`
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
const font = dataUri("node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2", "font/woff2")
const logo = dataUri("src/assets/mainLogo-light.png", "image/png")

mkdirSync(path.join(ROOT, "public/images/blog"), { recursive: true })
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const file of process.argv.slice(2)) {
  const text = readFileSync(file, "utf8")
  const get = (k) => text.match(new RegExp(`^${k}: *"?(.*?)"?$`, "m"))?.[1] ?? ""
  const photos = get("photos").split(",").map((s) => s.trim()).filter(Boolean)
  const art = photos.length
    ? `<div class="photos n${photos.length}">${photos.map((p) => `<span><img src="${dataUri(`public${p}`, "image/webp")}"></span>`).join("")}</div>`
    : `<div class="icon">${renderToStaticMarkup(createElement(ICONS[get("icon")], { size: 330, strokeWidth: 0.9 }))}</div>`
  await tab.setContent(`<style>
    @font-face{font-family:I;src:url(${font});font-weight:400 700}
    *{box-sizing:border-box;margin:0}
    body{width:1200px;height:630px;font-family:I;color:#fff;background:radial-gradient(60% 90% at 100% 0,rgb(28 138 207/.6),transparent 65%),linear-gradient(135deg,#004672,#00304f);display:flex;align-items:center;gap:56px;padding:64px}
    .t{flex:1;height:100%;display:flex;flex-direction:column}
    h1{font-size:54px;line-height:1.14;font-weight:650;margin:auto 0;text-wrap:balance}
    .t img{height:38px;align-self:flex-start}
    .icon{width:400px;display:flex;justify-content:center;color:#a9d8f7}
    .photos{width:400px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
    .photos span{background:#fff;border-radius:18px;height:200px;display:flex;align-items:center;justify-content:center;padding:16px}
    .photos.n3 span:first-child{grid-column:1/3;height:260px}
    .photos img{max-width:100%;max-height:100%;object-fit:contain}
  </style><div class="t"><img src="${logo}"><h1>${esc(get("title"))}</h1></div>${art}`)
  await tab.evaluate(() => document.fonts.ready)
  const out = `public/images/blog/${get("slug")}.jpg`
  await tab.screenshot({ path: path.join(ROOT, out), type: "jpeg", quality: 82 })
  console.log(out)
}
await browser.close()
