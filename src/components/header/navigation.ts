/**
 * Static header content, kept out of the components so copy and links can be
 * edited without touching markup.
 */

export interface NavCategory {
  label: string
  /** Resolved against the live catalogue via the products search param. */
  href: string
}

/**
 * Resolves a curated label against the live catalogue.
 *
 * These labels are design-defined groupings rather than ERP categories — the
 * ERP's own category tree names things differently and holds almost every
 * product under `Networking` — so they route through the product search
 * instead of a category id, which would land on an empty listing. Exported so
 * the homepage mosaic can route the same labels to the same places as the nav.
 */
export const toSearchHref = (label: string) => `/products?search=${encodeURIComponent(label)}`

/**
 * Primary category rail. Each main category opens its hub page
 * (src/content/categories.ts): subcategory tiles first, then the products.
 */
export const NAV_CATEGORIES: NavCategory[] = [
  { label: "Switches", href: "/category/network-switches" },
  { label: "PoE Switches", href: "/category/network-switches/poe-switches" },
  { label: "Routers & Firewalls", href: "/category/routers-firewalls" },
  { label: "Wireless", href: "/category/wireless" },
  { label: "Cameras", href: "/category/smart-home-security" },
  { label: "IP Telephony", href: "/category/ip-telephony" },
  { label: "Accessories", href: "/category/networking-accessories" },
  { label: "Partners", href: "/partners" },
]

export const CONTACT = {
  phone: "+97142528481",
  phoneHref: "tel:+97142528481",
  email: "info@hamtos.com",
  emailHref: "mailto:info@hamtos.com",
} as const

export const SHIPPING_NOTICE = "Express shipping to United Arab Emirates"

export const SEARCH_PLACEHOLDER = "I'm looking For....."
