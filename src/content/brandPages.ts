/**
 * Brand store pages (/brand/<slug>): a short brand introduction, the
 * authorized-seller line, the brand's products grouped by category (newest
 * first), and one buying note per African market linking that country's page.
 *
 * Facts used, and only these (confirmed by Ikshama, 8–9 Dec 2026):
 *  - HamtoS Computers is based in Dubai and is an authorized partner and
 *    seller of every brand it lists. No country-specific authorization.
 *  - Delivery to the UAE and Africa; Africa takes 2–6 business days.
 *  - Listed products show AED prices and can be ordered online; other models
 *    and bulk orders are priced by quotation.
 * Brand descriptions state only well-known public facts about each maker
 * (home country, best-known product lines).
 *
 * Product rows come from categoryProducts.json (same data as the category
 * hubs). "Newest" = highest ERP id, i.e. most recently added to the catalogue.
 */
import { CATEGORY_HUBS, CATEGORY_PRODUCTS, subPath, type CategoryHub, type CategoryProduct, type SubCategory } from "@/content/categories"
import { COUNTRY_PAGES } from "@/content/countryPages"
import { BRAND_SLUGS } from "@/lib/brands"

export interface BrandPage {
  slug: string
  brandId: number
  name: string
  /** Product lines HamtoS lists, for the hero. */
  lines: string
  /** What the page sells, for title and H1 ("Switches & Omada Networking"). */
  noun: string
  metaTitle: string
  metaDescription: string
  intro: string[]
}

interface BrandSeed {
  brandId: number
  name: string
  lines: string
  noun: string
  /** Short meta-description middle: what HamtoS lists. */
  range: string
  intro: string[]
}

const SEEDS: BrandSeed[] = [
  {
    brandId: 26,
    name: "TP-Link",
    lines: "Omada, JetStream, Easy Smart",
    noun: "Switches & Omada Networking",
    range: "PoE, smart and Omada managed switches",
    intro: [
      "TP-Link is one of the world's best-known networking brands, and its Omada range is built for business networks: managed and PoE switches, gateways and controllers that are set up and monitored from one Omada dashboard.",
      "HamtoS lists TP-Link unmanaged desktop switches, Easy Smart and JetStream switches, Omada PoE+ switches for cameras and access points, the Omada OC400 hardware controller and PoE injectors.",
    ],
  },
  {
    brandId: 27,
    name: "Ubiquiti",
    lines: "UniFi, UISP, EdgeMAX",
    noun: "UniFi Switches & Gateways",
    range: "UniFi switches, cloud gateways and EdgeRouters",
    intro: [
      "Ubiquiti is a US networking company known for UniFi, its self-hosted or cloud-managed platform for switching, Wi-Fi, gateways and cameras, and for UISP and EdgeMAX gear used by internet service providers.",
      "HamtoS lists UniFi Pro, Enterprise and Ultra switches, UniFi cloud gateways such as the Dream Machine Pro Max, EdgeRouter and UISP routers, EdgeSwitch models and PoE adapters.",
    ],
  },
  {
    brandId: 28,
    name: "MikroTik",
    lines: "Cloud Core Router, Cloud Router Switch, RouterBOARD",
    noun: "Routers & Switches",
    range: "Cloud Core Routers and Cloud Router Switches",
    intro: [
      "MikroTik is a Latvian maker of routers and switches that run RouterOS, its own operating system. ISPs, campuses and network engineers use it for routing, bandwidth management and VPNs at a low cost per port.",
      "HamtoS lists MikroTik Cloud Core Routers, Cloud Router Switches with SFP+ and 10G uplinks, and RouterBOARD units for offices and service-provider networks.",
    ],
  },
  {
    brandId: 33,
    name: "Huawei",
    lines: "CloudEngine, eKitEngine, HiSecEngine USG",
    noun: "Switches & Firewalls",
    range: "CloudEngine switches and USG6000E firewalls",
    intro: [
      "Huawei is a global ICT company whose enterprise networking range covers campus and data-centre switching, Wi-Fi and network security.",
      "HamtoS lists Huawei CloudEngine managed and PoE switches, eKitEngine switches for small business, USG6000E next-generation firewalls, multi-service gateways and the AC650 wireless controller.",
    ],
  },
  {
    brandId: 21,
    name: "D-Link",
    lines: "Nuclias, DGS and DES switches",
    noun: "Switches & Networking",
    range: "unmanaged, smart, managed and PoE switches",
    intro: [
      "D-Link is a Taiwan-based networking company with a long record in office and home networking, and a business range of smart and managed switches and Nuclias cloud-managed networking.",
      "HamtoS lists D-Link unmanaged and smart switches, managed and surveillance PoE switches, Nuclias gateways, IP PBX systems and VoIP gateways.",
    ],
  },
  {
    brandId: 29,
    name: "Grandstream",
    lines: "GWN, GCC, UCM",
    noun: "Switches & Networking",
    range: "GWN switches, access points and GCC convergence devices",
    intro: [
      "Grandstream is a US company known for IP voice and video communications, and its GWN line of switches, Wi-Fi access points and routers managed from GWN.Cloud.",
      "HamtoS lists Grandstream GWN managed and unmanaged switches, the GWN7604 Wi-Fi 6 access point and GCC convergence devices. IP phones and UCM IP PBXs are supplied on quotation.",
    ],
  },
  {
    brandId: 31,
    name: "Hikvision",
    lines: "Hikvision network switches",
    noun: "PoE Switches",
    range: "PoE, smart and unmanaged switches for IP cameras",
    intro: [
      "Hikvision is one of the largest makers of video surveillance equipment, and its network switches are designed for IP camera systems, with long-range PoE and port priority for video.",
      "HamtoS lists Hikvision PoE switches, smart and unmanaged switches for surveillance installations of every size.",
    ],
  },
  {
    brandId: 30,
    name: "Dahua",
    lines: "Dahua network switches",
    noun: "PoE Switches",
    range: "PoE switches for IP camera systems",
    intro: [
      "Dahua is a major video surveillance manufacturer, and its network switches are made to power and connect IP cameras and recorders.",
      "HamtoS lists Dahua PoE switches and managed switches for CCTV and IP camera installations.",
    ],
  },
]

const COUNTRIES = "Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda"

/** At most 60 characters (Ahrefs "Title too long"): drops "Buy " first, then "Authorized Seller". */
function brandMetaTitle(name: string, noun: string): string {
  for (const t of [`Buy ${name} ${noun} | Authorized Seller | HamtoS`, `${name} ${noun} | Authorized Seller | HamtoS`, `Buy ${name} ${noun} | HamtoS`]) {
    if (t.length <= 60) return t
  }
  return `${name} ${noun} | HamtoS`
}

/**
 * At most 160 characters (Ahrefs "Meta description too long"): the six
 * countries are named when they fit, otherwise "the UAE and Africa".
 */
function brandMetaDescription(name: string, range: string): string {
  const long = `Authorized ${name} seller: ${range}. Delivery to Kenya, Nigeria, Ghana, Ethiopia, Tanzania, Uganda and the UAE. Bulk pricing on quotation.`
  if (long.length <= 160) return long
  const short = `Authorized ${name} seller: ${range}. Delivery to the UAE and Africa. Bulk pricing on quotation.`
  if (short.length <= 160) return short
  return `Authorized ${name} seller: ${range}. Delivery to the UAE and Africa.`
}

export const BRAND_PAGES: BrandPage[] = SEEDS.map((s) => ({
  slug: BRAND_SLUGS[String(s.brandId)],
  brandId: s.brandId,
  name: s.name,
  lines: s.lines,
  noun: s.noun,
  metaTitle: brandMetaTitle(s.name, s.noun),
  metaDescription: brandMetaDescription(s.name, s.range),
  intro: s.intro,
}))

export const findBrandPage = (slug: string | undefined) => BRAND_PAGES.find((b) => b.slug === slug)

export const brandProducts = (brand: BrandPage): CategoryProduct[] =>
  CATEGORY_PRODUCTS.filter((p) => p.brandId === brand.brandId).sort((a, b) => b.id - a.id)

export interface BrandCategory {
  hub: CategoryHub
  sub: SubCategory
  href: string
  products: CategoryProduct[]
}

/** The brand's categories, most products first, each with its products newest first. */
export function brandCategories(brand: BrandPage): BrandCategory[] {
  const items = brandProducts(brand)
  const out: BrandCategory[] = []
  for (const hub of CATEGORY_HUBS) {
    for (const sub of hub.subs) {
      const key = `${hub.slug}/${sub.slug}`
      const products = items.filter((p) => p.cats.includes(key))
      if (products.length) out.push({ hub, sub, href: subPath(hub, sub), products })
    }
  }
  return out.sort((a, b) => b.products.length - a.products.length)
}

/** "PoE Switches" -> "PoE switches": lowercase ordinary words, keep PoE, 10G, IP. */
export const lowerName = (name: string) =>
  name
    .split(" ")
    .map((w) => (/[A-Z0-9]/.test(w.slice(1)) ? w : w.toLowerCase()))
    .join(" ")

export interface BrandCountryNote {
  country: string
  href: string
  heading: string
  text: string
}

/** One buying note per country, phrased differently for each market. */
export function brandCountryNotes(brand: BrandPage): BrandCountryNote[] {
  const cats = brandCategories(brand).map((c) => lowerName(c.sub.name))
  const a = cats[0] ?? "networking products"
  const b = cats[1] ?? "related accessories"
  const n = brand.name
  const text: Record<string, string> = {
    kenya: `Buy ${n} ${a} and ${b} in Kenya, for offices, schools and installers in Nairobi, Mombasa and beyond, delivered to Kenya in 2–6 business days.`,
    nigeria: `Looking for ${n} in Nigeria? Order ${a} for projects in Lagos, Abuja or Port Harcourt, and send the full list for one quotation with bulk pricing.`,
    ghana: `${n} ${a} for Accra, Kumasi and the rest of Ghana, from an authorized ${n} partner. Order listed models online or ask for a quotation.`,
    ethiopia: `Buy ${n} in Ethiopia: ${a} and ${b} for Addis Ababa offices, campuses and integrators, ordered online or supplied on quotation.`,
    tanzania: `${n} ${b} and ${a} for Dar es Salaam, Arusha and Dodoma, with delivery to Tanzania in 2–6 business days.`,
    uganda: `Order ${n} in Uganda for Kampala and Entebbe projects: ${a}, ${b} and models on request, with bulk pricing for larger orders.`,
  }
  return COUNTRY_PAGES.map((c) => ({
    country: c.country,
    href: `/${c.slug}`,
    heading: `${n} in ${c.country}`,
    text: text[c.slug] ?? `Buy ${n} ${a} in ${c.country}, delivered in 2–6 business days.`,
  }))
}

export interface BrandFaq {
  q: string
  a: string
}

export const brandFaqs = (brand: BrandPage): BrandFaq[] => [
  {
    q: `Is HamtoS an authorized ${brand.name} seller?`,
    a: `Yes. HamtoS Computers is an authorized ${brand.name} partner and sells genuine ${brand.name} products from Dubai to customers in the UAE and Africa.`,
  },
  {
    q: `Do you deliver ${brand.name} products to ${COUNTRIES}?`,
    a: `Yes. We deliver ${brand.name} orders from Dubai to all six countries, and delivery to Africa takes 2–6 business days. We also deliver across the UAE.`,
  },
  {
    q: `Can I get bulk pricing on ${brand.name}?`,
    a: `Yes. Send your list of ${brand.name} models and quantities and we will quote the whole order, with volume pricing for larger quantities. Payment terms and import paperwork are confirmed per order.`,
  },
  {
    q: `Can you supply ${brand.name} models that are not listed?`,
    a: `Yes. If the ${brand.name} model you need is not on the site, request a quotation and we will confirm price and availability.`,
  },
]

export { COUNTRIES as BRAND_COUNTRIES }
