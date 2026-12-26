// Reads the ERP API for the build scripts (prerender.mjs, generate-sitemap.mjs).
//
// Call it one request at a time: with four at once the ERP database answers
// 503 "temporarily unavailable" for almost half of them (26 Dec 2026).
//
// An error reply is retried, then thrown. It is never returned as data: an
// error body has no products or descriptions, and pages built from it would
// silently lose theirs. The callers fall back to the committed files instead.

const API = process.env.SITEMAP_API_URL || "https://portal.hamtos.com/api/v1"
const KEY = process.env.VITE_API_KEY || "s40cs8wg4cwwo8cgsko0o4g88www8g4co8w4k004"
const TRIES = 4

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function erpGet(endpoint, params = {}) {
  const url = new URL(`${API}/${endpoint}`)
  for (const [k, v] of Object.entries({ ...params, "api-key": KEY })) url.searchParams.set(k, String(v))
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(15000) })
    const body = await res.json().catch(() => null)
    if (res.ok && body && body.status !== false && body.data) return body
    const busy = res.status === 429 || res.status >= 500
    if (!busy || attempt === TRIES) {
      throw new Error(`${endpoint}: HTTP ${res.status}${body?.message ? ` ${body.message}` : ""}`)
    }
    const wait = Number(res.headers.get("retry-after"))
    await sleep(Math.min(wait > 0 ? wait * 1000 : attempt * 1000, 10000))
  }
}
