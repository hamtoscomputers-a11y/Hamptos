/**
 * Brand store pages (/brand/<slug>): the brand and its product lines, one
 * section per product category (brandSections.ts), calls to action, and one
 * buying note per African market linking that country's page. The product list
 * itself is on /brand/<slug>/products.
 *
 * Facts used, and only these (confirmed by Ikshama, 8–9 Dec 2026):
 *  - HamtoS Computers is based in Dubai and is an authorized partner and
 *    seller of every brand it lists. No country-specific authorization.
 *  - Delivery to the UAE and Africa; Africa takes 2–6 business days.
 *  - Quotation-only store (14 Dec 2026): every product, including bulk
 *    orders, is priced by quotation. No online ordering.
 * Brand descriptions state only well-known public facts about each maker
 * (home country, best-known product lines).
 *
 * Product rows come from categoryProducts.json (same data as the category
 * hubs). "Newest" = highest ERP id, i.e. most recently added to the catalogue.
 */
import { CATEGORY_HUBS, CATEGORY_PRODUCTS, subPath, type CategoryHub, type CategoryProduct, type SubCategory } from "@/content/categories"
import type { PriceNote } from "@/content/priceNote"
import { COUNTRY_BRAND_NOTES, countryRangePath } from "@/content/countryBrandNotes"
import { COUNTRY_INDEX } from "@/content/countryIndex"
import { MODEL_LINKS } from "@/content/modelIndex"
import { BRAND_DETAILS, type BrandDetails } from "@/content/brandSections"
import { REYEE_LINKS } from "@/content/ruijieReyeeIndex"
import { BRAND_SLUGS } from "@/lib/brands"

export interface BrandPage {
  slug: string
  /** ERP brand id; null for a brand whose products are all on static pages. */
  brandId: number | null
  name: string
  /** Product lines HamtoS lists, for the hero. */
  lines: string
  /** What the page sells, for title and H1 ("Switches & Omada Networking"). */
  noun: string
  metaTitle: string
  metaDescription: string
  intro: string[]
  /** Optional block for price and supplier searches. */
  priceNote?: PriceNote
  /** Logo under public/, cropped to the mark. */
  logo?: { src: string; width: number; height: number }
  /** Questions that replace the standard ones. */
  faqs?: BrandFaq[]
  details: BrandDetails
}

interface BrandSeed {
  brandId: number
  name: string
  lines: string
  noun: string
  /** Short meta-description middle: what HamtoS lists. */
  range: string
  intro: string[]
  /** Title and description written for a buying search; the templates below are used when absent. */
  metaTitle?: string
  metaDescription?: string
  priceNote?: PriceNote
}

const SEEDS: BrandSeed[] = [
  {
    brandId: 26,
    name: "TP-Link",
    lines: "Omada, Archer, Deco, Festa, Tapo, VIGI",
    noun: "Switches, Wi-Fi & Cameras",
    range: "Omada switches, Archer routers, Tapo and VIGI cameras",
    intro: [
      "TP-Link makes network gear for offices and homes. Omada is the business range, where switches, access points and gateways are run from one controller. Archer routers and Deco mesh kits cover the house, and Tapo and VIGI are the camera lines.",
      "HamtoS lists the TP-Link range by type: unmanaged, Easy Smart and managed switches, PoE switches and injectors, Omada access points and controllers, 4G and 5G routers, fibre modules and media converters, plus Tapo smart home devices.",
      "The model number on the box is the safest thing to send us. TP-Link sells close names for different hardware, such as the Archer AX55 and the AX55 Pro, and we quote the exact one you ask for.",
    ],
    priceNote: {
      title: "TP-Link switch prices",
      text: [
        "TP-Link makes a small desktop switch and a 48-port managed PoE switch under the same name, so there is no single TP-Link switch price. Port count comes first, then PoE, then whether the switch can be managed from an Omada controller.",
        "If you plan to run Omada access points later, ask for an Omada-managed switch now. An unmanaged switch cannot be added to the controller afterwards.",
      ],
      links: [
        ["TP-Link TL-SG105, 5-port Gigabit", "/product/tplink-tl-sg105-5-port-gigabit-desktop-switch"],
        ["TP-Link TL-SG108, 8-port Gigabit", "/product/tplink-tl-sg108-8-port-gigabit-desktop-switch"],
        ["TP-Link TL-SG2210MP, 8 PoE+ ports", "/product/tplink-tl-sg2210mp-jetstream-10-port-gigabit-smart-switch-with-8-port-poe"],
        ["TP-Link TL-SG3428MP, 24 PoE+ ports", "/product/tplink-tl-sg3428mp-jetstream-28-port-gigabit-l2-managed-switch-with-24-port-poe"],
      ],
    },
  },
  {
    brandId: 27,
    name: "Ubiquiti",
    lines: "UniFi, UISP, EdgeMAX",
    noun: "UniFi Switches & Gateways",
    range: "UniFi switches, cloud gateways and EdgeRouters",
    metaTitle: "Ubiquiti UniFi Supplier for Africa & UAE | HamtoS",
    metaDescription:
      "Authorized Ubiquiti partner in Dubai: UniFi switches, gateways and EdgeRouters for Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda.",
    priceNote: {
      title: "Looking for a Ubiquiti distributor in Africa?",
      text: [
        "HamtoS is an authorized Ubiquiti partner in Dubai. We supply UniFi, UISP and EdgeMAX equipment to installers, resellers and IT teams in Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda, with delivery in 2-6 business days.",
        "Resellers can send a mixed list. UniFi switches, a gateway and access points go on one quotation, and access points that are not listed on the site can be quoted too.",
      ],
      links: [
        ["UniFi and business gateways", "/category/routers-firewalls/gateways"],
        ["Access points", "/category/wireless/access-points"],
      ],
    },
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
    metaTitle: "Buy MikroTik Routers & Switches | UAE & Africa | HamtoS",
    metaDescription:
      "MikroTik routers for sale by quotation: Cloud Core Router, RouterBOARD and CRS switches from a Dubai supplier. Delivery to the UAE and Africa.",
    priceNote: {
      title: "MikroTik routers for sale",
      text: [
        "Start with the traffic, not the model name. A RouterBOARD such as the RB750r2 suits a small branch. For an ISP edge or a busy head office, look at the Cloud Core Router range instead.",
        "Every MikroTik router and switch here is sold by quotation from Dubai, to the UAE and to Africa. ISPs buying the same router for many towers should send the full quantity, since bulk orders are priced lower.",
      ],
      links: [
        ["MikroTik RB750r2, 5 ports", "/product/mikrotik-rb750r2-5-port-router"],
        ["MikroTik RB1100AHx4, rackmount", "/product/mikrotik-1u-rackmount-router-rb1100ahx4-rb1100x4"],
        ["MikroTik CCR2004-16G-2S+", "/product/mikrotik-ccr2004-16g-2s-cloud-core-router"],
        ["MikroTik CCR2004-1G-12S+2XS", "/product/mikrotik-ccr2004-1g-12s2xs-ethernet-router"],
      ],
    },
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
    metaTitle: "Huawei Switch Price & Quotes | Authorized Seller | HamtoS",
    metaDescription:
      "Ask for a Huawei switch price: S110, S220, S310 and S5735 models with 8 to 48 ports, plus USG6000E firewalls. Delivery to the UAE and Africa.",
    priceNote: {
      title: "Huawei switch prices",
      text: [
        "Huawei switch names tell you most of what you are paying for. In S310-24P4X, 24 is the number of access ports, P means they supply PoE+, and 4X means four 10G SFP+ uplinks. The same switch without PoE is the S310-24T4X.",
        "Looking for a 24-port switch with 10G uplinks? The models below all fit. Send us the one you want, or the whole bill of materials with Huawei part numbers, and we will price it.",
      ],
      links: [
        ["Huawei S220-24T4X, 24 ports, no PoE", "/product/huawei-s220-24t4x-gigabit-ethernet-switch"],
        ["Huawei S310-24T4X, 24 ports, no PoE", "/product/huawei-s310-24t4x-gigabit-ethernet-switch-98012381"],
        ["Huawei S310-24P4X, 24 PoE+ ports", "/product/huawei-s310-24p4x-cloudengine-series-24-port-poe-gigabit-switch-98012382"],
        ["Huawei S220S-24P4JX, 24 PoE+ ports", "/product/huawei-s220s-24p4jx-24-port-gigabit-poe-switch-with-10ge-and-25ge-uplinks"],
      ],
    },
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
    priceNote: {
      title: "D-Link switch prices by port count",
      text: [
        "For a 24-port D-Link PoE switch, the first question is whether you need management. The DGS-F1024P is unmanaged. The DGS-1210-28P adds VLANs and a web interface, and the DGS-1210-28MP is its higher-power version.",
        "HamtoS supplies D-Link from Dubai to the UAE and Africa. Tell us the model and how many, or the devices you need to power, and we will send a price.",
      ],
      links: [
        ["D-Link DGS-F1024P, 24 PoE ports", "/product/d-link-dgs-f1024p-24-port-gigabit-unmanaged-poe-switch-with-2-sfp-ports-250w"],
        ["D-Link DGS-1210-28P, smart managed", "/product/d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch"],
        ["D-Link DGS-1210-28MP, smart managed", "/product/d-link-dgs-1210-28mp-28-port-gigabit-smart-managed-poe-switch"],
        ["D-Link DGS-F1016P, 16 PoE ports", "/product/d-link-dgs-f1016p-16-port-gigabit-unmanaged-poe-switch-2-sfp"],
      ],
    },
    intro: [
      "D-Link is a Taiwan-based networking company with a long record in office and home networking, and a business range of smart and managed switches and Nuclias cloud-managed networking.",
      "HamtoS lists D-Link unmanaged and smart switches, managed and surveillance PoE switches, Nuclias gateways, IP PBX systems and VoIP gateways.",
    ],
  },
  {
    brandId: 29,
    name: "Grandstream",
    lines: "GWN, GCC, UCM",
    noun: "IP Phones, IP PBX & Switches",
    range: "GRP IP phones, UCM IP PBX, GWN switches and access points",
    metaTitle: "Grandstream IP Phones, IP PBX & Switches | HamtoS",
    metaDescription:
      "Buy Grandstream by quotation: GRP IP phones, UCM IP PBX, GWN PoE switches and Wi-Fi 6 access points. Authorized partner, delivery to Africa.",
    priceNote: {
      title: "Grandstream IP phone and IP PBX prices",
      text: [
        "A phone system has three parts to price: the PBX, the phones, and the PoE switch that powers them. The PBX is chosen by users and by calls at the same moment. The UCM6302A takes up to 500 users and 75 calls, and the UCM6304A takes 1,000 users and 150 calls.",
        "For phones, send us how many people need a basic two-line model and how many need a screen and speed-dial keys. A mixed order is normal and goes on one quotation.",
      ],
      links: [
        ["UCM6302A IP PBX, 500 users", "/brand/grandstream/ucm6302a"],
        ["GRP2602P, 2-line IP phone", "/brand/grandstream/grp2602p"],
        ["GRP2615, 10-line IP phone", "/brand/grandstream/grp2615"],
        ["GWN7803P, 24-port PoE switch", "/product/grandstream-gwn7803p-enterprise-layer-2-managed-network-switch"],
      ],
    },
    intro: [
      "Grandstream is a US company known for IP voice and video communications, and its GWN line of switches, Wi-Fi access points and routers managed from GWN.Cloud.",
      "HamtoS lists GRP desk phones, DP cordless phones, UCM IP PBX systems, GWN switches, indoor and outdoor Wi-Fi 6 access points, and the GCC units that combine a router, firewall and PBX. All of it is priced by quotation.",
    ],
  },
  {
    brandId: 31,
    name: "Hikvision",
    lines: "Hikvision network switches",
    noun: "PoE Switches",
    range: "PoE, smart and unmanaged switches for IP cameras",
    metaTitle: "Hikvision PoE Switch Price: 4, 8, 16, 24 Port | HamtoS",
    metaDescription:
      "Get a price on Hikvision PoE switches with 4, 8, 16 or 24 ports, Gigabit or Fast Ethernet. Authorized seller, delivery to the UAE and Africa.",
    priceNote: {
      title: "Hikvision PoE switch prices by port count",
      text: [
        "One port per camera is the starting point, plus a spare or two. After that, the choice is Gigabit or Fast Ethernet and unmanaged or smart. Fast Ethernet is enough for most single cameras, while the uplink to the recorder is where Gigabit matters.",
        "The list below has a Gigabit model at each size. Send the number of cameras and their wattage if you would rather have us pick.",
      ],
      links: [
        ["4 ports: DS-3E0505P-E", "/product/hikvision-ds-3e0505p-e-4-port-gigabit-unmanaged-poe-switch"],
        ["4 ports with 60 W Hi-PoE: DS-3E0505HP-E", "/product/hikvision-ds-3e0505hp-e-4-port-gigabit-unmanaged-poe-switch"],
        ["8 ports: DS-3E0510P-E/M", "/product/hikvision-ds-3e0510p-em-8-port-gigabit-unmanaged-poe-switch"],
        ["8 ports, smart: DS-3E1510P-EI", "/product/hikvision-ds-3e1510p-ei-8-port-gigabit-smart-poe-switch"],
        ["16 ports: DS-3E0518P-E/M", "/product/hikvision-ds-3e0518p-em-16-port-gigabit-unmanaged-poe-switch"],
        ["24 ports: DS-3E0526P-E/M", "/product/hikvision-ds-3e0526p-em-24-port-gigabit-unmanaged-poe-switch-301801428"],
      ],
    },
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

/** Width and height of public/images/brands/<slug>.webp. */
const LOGOS: Record<string, [number, number]> = {
  "tp-link": [364, 138],
  ubiquiti: [134, 165],
  mikrotik: [290, 50],
  huawei: [315, 320],
  "d-link": [278, 85],
  grandstream: [145, 66],
  hikvision: [195, 25],
  dahua: [480, 143],
}

const ERP_BRAND_PAGES: BrandPage[] = SEEDS.map((s) => ({
  slug: BRAND_SLUGS[String(s.brandId)],
  brandId: s.brandId,
  name: s.name,
  lines: s.lines,
  noun: s.noun,
  metaTitle: s.metaTitle ?? brandMetaTitle(s.name, s.noun),
  metaDescription: s.metaDescription ?? brandMetaDescription(s.name, s.range),
  intro: s.intro,
  priceNote: s.priceNote,
  details: BRAND_DETAILS[BRAND_SLUGS[String(s.brandId)]],
})).map((b) => {
  const [width, height] = LOGOS[b.slug]
  return { ...b, logo: { src: `/images/brands/${b.slug}.webp`, width, height } }
})

/** Ruijie has no products in the ERP; its model pages are static (ruijieReyee.ts). */
const RUIJIE_PAGE: BrandPage = {
  slug: "ruijie-reyee",
  brandId: null,
  name: "Ruijie Reyee",
  lines: "Reyee access points, PoE switches, cloud routers and wireless bridges",
  noun: "networking equipment",
  metaTitle: "Ruijie Reyee Access Points, PoE Switches & Routers | HamtoS",
  metaDescription:
    "Ruijie Reyee Wi-Fi 6 and Wi-Fi 7 access points, cloud PoE switches, routers and wireless bridges. Ask HamtoS for a quotation for your project.",
  intro: [
    "Reyee is Ruijie Networks' range for small and mid-sized networks: ceiling and outdoor access points, PoE switches built for CCTV, cloud-managed routers and point-to-point wireless links. Everything in the range is set up and monitored from the Ruijie Cloud app, and Ruijie does not charge for that cloud management.",
    "HamtoS is an authorized Ruijie partner. We supply Reyee equipment to installers, IT teams and resellers in Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda. Send us your list of models and quantities and we'll come back with a quotation. Bulk and project orders get project pricing.",
  ],
  faqs: [
    {
      q: "Is Ruijie the same as Reyee?",
      a: "Reyee is a product line made by Ruijie Networks, aimed at small and mid-sized networks. Model numbers for both start with RG-. Reyee gear is set up through the Ruijie Cloud app.",
    },
    {
      q: "Does Ruijie Cloud cost anything?",
      a: "Ruijie lists cloud management for Reyee products as free. You create an account in the Ruijie Cloud or Reyee app and add devices to it.",
    },
    {
      q: "Can I mix Reyee access points with a switch from another brand?",
      a: "Yes. Reyee APs run on any standard PoE/PoE+ switch or their own power adapter. The CCTV tools such as camera detection and port reboot only work on Reyee switches.",
    },
    {
      q: "Which Reyee access point should I pick for an office?",
      a: "For 20 to 60 users per room, the RG-RAP2260(G) covers most offices. Rooms that fill with more devices suit the RG-RAP2266, and halls or lecture theatres suit the RG-RAP2260(H). Send us the floor plan and user count and we will suggest models.",
    },
    {
      q: "Do you sell in bulk?",
      a: "Yes. HamtoS quotes per project, and larger quantities get project pricing. Send your model list with quantities through the quotation form.",
    },
    {
      q: "What warranty comes with Reyee products?",
      a: "Ruijie states a 3-year warranty on its Reyee switches and on the EG105G-V3, EG105G-P-V3 and EG210G-P-V3 routers. For other models, we confirm the warranty on your quotation.",
    },
  ],
  details: BRAND_DETAILS["ruijie-reyee"],
}

export const BRAND_PAGES: BrandPage[] = [...ERP_BRAND_PAGES, RUIJIE_PAGE]

export const brandShopPath = (brand: Pick<BrandPage, "slug">) => `/brand/${brand.slug}/products`

/** Title and description of /brand/<slug>/products, kept apart from the brand page's buying terms. */
export function brandShopMeta(brand: BrandPage) {
  const names = brand.details.sections.map((s) => s.short)
  let list = names[0]
  for (const n of names.slice(1)) {
    const longer = `${list}, ${n}`
    if (longer.length > 70) break
    list = longer
  }
  return {
    h1: `All ${brand.name} products`,
    title: `All ${brand.name} Products and Models | HamtoS`,
    description: `Every ${brand.name} model HamtoS lists: ${list}. Filter by type or ports and ask for a quotation.`,
  }
}

export const findBrandPage = (slug: string | undefined) => BRAND_PAGES.find((b) => b.slug === slug)

export const brandProducts = (brand: BrandPage): CategoryProduct[] =>
  brand.brandId === null ? [] : CATEGORY_PRODUCTS.filter((p) => p.brandId === brand.brandId).sort((a, b) => b.id - a.id)

export interface BrandCategory {
  hub: CategoryHub
  sub: SubCategory
  href: string
  products: CategoryProduct[]
  /** Listed products of the brand here, models on static pages included. */
  count: number
}

/** The brand's categories, most products first, each with its products newest first. */
export function brandCategories(brand: BrandPage): BrandCategory[] {
  const items = brandProducts(brand)
  const models: { hub: string; subs?: string[] }[] = brand.slug === "ruijie-reyee" ? REYEE_LINKS : MODEL_LINKS.filter((m) => m.brand === brand.slug)
  const out: BrandCategory[] = []
  for (const hub of CATEGORY_HUBS) {
    for (const sub of hub.subs) {
      const key = `${hub.slug}/${sub.slug}`
      const products = items.filter((p) => p.cats.includes(key))
      const count = products.length + models.filter((m) => (m.hub === hub.name || m.hub === hub.h1) && m.subs?.includes(sub.slug)).length
      if (count) out.push({ hub, sub, href: subPath(hub, sub), products, count })
    }
  }
  return out.sort((a, b) => b.count - a.count)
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
  link: string
}

/** One buying note per country. A brand promoted there links to its own section on the country page. */
export function brandCountryNotes(brand: BrandPage): BrandCountryNote[] {
  const cats = brandCategories(brand).map((c) => lowerName(c.sub.name))
  const a = cats[0] ?? "networking products"
  const b = cats[1] ?? "related accessories"
  const n = brand.name
  const text: Record<string, string> = {
    kenya: `Buy ${n} ${a} and ${b} in Kenya, for offices, schools and installers in Nairobi, Mombasa and beyond, delivered to Kenya in 2–6 business days.`,
    nigeria: `Looking for ${n} in Nigeria? Order ${a} for projects in Lagos, Abuja or Port Harcourt, and send the full list for one quotation with bulk pricing.`,
    ghana: `${n} ${a} for Accra, Kumasi and the rest of Ghana, from an authorized ${n} partner. Ask for a quotation on any model.`,
    ethiopia: `Buy ${n} in Ethiopia: ${a} and ${b} for Addis Ababa offices, campuses and integrators, supplied on quotation.`,
    tanzania: `${n} ${b} and ${a} for Dar es Salaam, Arusha and Dodoma, with delivery to Tanzania in 2–6 business days.`,
    uganda: `Order ${n} in Uganda for Kampala and Entebbe projects: ${a}, ${b} and models on request, with bulk pricing for larger orders.`,
  }
  return COUNTRY_INDEX.map((c) => ({
    country: c.country,
    href: countryRangePath(brand.slug, c.slug) ?? `/${c.slug}`,
    link: countryRangePath(brand.slug, c.slug) ? `${n} models for ${c.country}` : `Networking equipment in ${c.country}`,
    heading: `${n} in ${c.country}`,
    text: (COUNTRY_BRAND_NOTES as Record<string, Record<string, string>>)[brand.slug]?.[c.slug] ?? text[c.slug] ?? `Buy ${n} ${a} in ${c.country}, delivered in 2–6 business days.`,
  }))
}

export interface BrandFaq {
  q: string
  a: string
}

export const brandFaqs = (brand: BrandPage): BrandFaq[] => brand.faqs ?? [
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
    a: `Yes. Send your list of ${brand.name} models and quantities and we will quote the whole order, with volume pricing for larger quantities. Orders are paid in full before we process them, and import duty and taxes are paid by the buyer.`,
  },
  {
    q: `Can you supply ${brand.name} models that are not listed?`,
    a: `Yes. If the ${brand.name} model you need is not on the site, request a quotation and we will confirm price and availability.`,
  },
]

export { COUNTRIES as BRAND_COUNTRIES }
