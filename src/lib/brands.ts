import { createSlug } from "@/lib/utils"

/**
 * Brand URLs use the brand name (/brand/tp-link), not the ERP id
 * (/brand/26/products). The ERP ids are stable, so known brands are mapped
 * here; any brand added later falls back to a slug of its display name.
 *
 * Keep in step with BRAND_SLUGS in scripts/brands.mjs (sitemap + prerender).
 */
export const BRAND_SLUGS: Record<string, string> = {
  "21": "d-link",
  "26": "tp-link",
  "27": "ubiquiti",
  "28": "mikrotik",
  "29": "grandstream",
  "30": "dahua",
  "31": "hikvision",
  "32": "fanvil",
  "33": "huawei",
}

/** Correct spelling for brand names the ERP stores differently. */
const DISPLAY_NAMES: Record<string, string> = {
  tplink: "TP-Link",
  "tp-link": "TP-Link",
  dlink: "D-Link",
  "d-link": "D-Link",
  ubiquiti: "Ubiquiti",
  mikrotik: "MikroTik",
  grandstream: "Grandstream",
  hikvision: "Hikvision",
  dahua: "Dahua",
  huawei: "Huawei",
  fanvil: "Fanvil",
}

export function brandDisplayName(name: string | undefined | null): string {
  const raw = String(name ?? "").trim()
  return DISPLAY_NAMES[raw.toLowerCase()] ?? raw
}

export function brandSlug(id: string | number | undefined | null, name?: string | null): string {
  const known = id != null ? BRAND_SLUGS[String(id)] : undefined
  if (known) return known
  return name ? createSlug(brandDisplayName(name)) : ""
}

/** Storefront path of a brand page. Falls back to the id URL only when no name is known. */
export function brandPath(id: string | number | undefined | null, name?: string | null): string {
  const slug = brandSlug(id, name)
  if (slug) return `/brand/${slug}`
  return `/brand/${id}/products`
}

/** Find a brand row from its URL segment: a slug, or a legacy numeric id. */
export function findBrand<T extends { id: string | number; name?: string }>(
  brands: T[],
  segment: string | undefined,
): T | undefined {
  if (!segment) return undefined
  const s = segment.toLowerCase()
  return brands.find((b) => String(b.id) === s || brandSlug(b.id, b.name) === s)
}

/**
 * The product name as shown to people and search engines (title, H1,
 * JSON-LD, breadcrumb, product lists). ERP names spell some brands differently from the
 * manufacturers ("TPLink", "Tplink", "Mikrotik"); this only corrects the
 * brand spelling to the official one. URLs keep using the raw ERP name
 * (createSlug(p.name)), so no slug or canonical changes.
 */
export function displayProductName(name: string): string {
  return String(name ?? "")
    .replace(/\bTP ?Link\b/gi, "TP-Link")
    .replace(/\bMikrotik\b/g, "MikroTik")
}

/**
 * Brand spelling inside ERP prose (meta description, Product JSON-LD
 * description, overview text). Only capitalised forms are corrected
 * ("TPLink", "TpLink", "Tplink", "TP Link", "Mikrotik"); lowercase "tplink"
 * and domain names such as "tplink.com" are left alone, so URLs and slugs in
 * the text never change.
 */
export function fixBrandSpelling(text: string): string {
  return String(text ?? "")
    .replace(/\bT[Pp] ?[Ll]ink\b(?![.\-]\w)/g, "TP-Link")
    .replace(/\bMikrotik\b(?![.\-]\w)/g, "MikroTik")
}
