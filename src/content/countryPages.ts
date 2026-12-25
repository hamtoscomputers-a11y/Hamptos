/**
 * Country landing pages for the six African markets HamtoS sells to (brief
 * Phase 3.1–3.4). One entry per country, served at /<slug>.
 *
 * Keyword choices come from Ahrefs Keywords Explorer (country databases,
 * pulled 9 Dec 2026; raw data in the project folder
 * 08_International_SEO/country_landing_pages/). The country-name phrases the
 * brief suggests ("networking equipment supplier Kenya" …) show 0–10 searches a
 * month, so each page leads with the product and brand terms people in that
 * country actually search (UniFi, PoE switch, access point, router price …)
 * and keeps the supplier phrasing in the title and H1.
 *
 * Facts used, and only these (confirmed by Ikshama, 8–9 Dec 2026):
 *  - HamtoS Computers is based in Dubai and delivers to the UAE and Africa.
 *  - Delivery to Africa takes 2–6 business days.
 *  - HamtoS is an authorized partner for the brands it sells. No
 *    country-specific authorization is claimed.
 *  - Quotation-only store (14 Dec 2026): no prices, cart or online ordering;
 *    every product is supplied on quotation ("Ask for Quotation").
 *  - Bulk and project orders are priced by quotation.
 * Payment methods, customs and duties, warehouses and local offices are NOT
 * stated: they are unverified and are left to the quotation.
 *
 * Each page is written separately around that country's own search demand; no
 * paragraph is shared with another country except the delivery facts.
 */

import type { PriceNote } from "@/content/priceNote"
import { brandPath } from "@/lib/brands"
import { quoteHref as buildQuoteHref } from "@/lib/quote"

export interface CountryLink {
  label: string
  href: string
  text: string
}

export interface CountryBrand {
  name: string
  /** Brand listing on hamtos.com, or null when the brand has no listed products yet. */
  href: string | null
  text: string
}

export interface CountryFaq {
  q: string
  a: string
}

/** One product type, shown as a full-width section with its own details. */
export interface CountrySection {
  title: string
  /** Short label for the product filter. */
  tab: string
  /** "hub/sub" categories whose products belong here. */
  cats: string[]
  text: string[]
  /** What to compare before asking for a price. */
  checks: [string, string][]
  /** Links to the category pages; the first is the button. */
  links: [string, string][]
  /** Paths of the three products pictured, the large one first. */
  picks: [string, string, string]
}

export interface CountryPage {
  slug: string
  country: string
  /** ISO 3166-1 alpha-2, for schema areaServed. */
  code: string
  metaTitle: string
  metaDescription: string
  h1: string
  primaryKeyword: string
  secondaryKeywords: string[]
  /** Hero lead paragraph. */
  lead: string
  /** Introduction to HamtoS, written for this market. */
  intro: string[]
  /** What buyers in this country look for, and how HamtoS answers it. */
  demandTitle: string
  demand: string[]
  categories: CountryLink[]
  brands: CountryBrand[]
  /** Listed HamtoS products: label, product slug. */
  products: [string, string][]
  applications: { title: string; text: string }[]
  /** Supply notes beyond the shared delivery facts. */
  supply: string[]
  faq: CountryFaq[]
  /** Block for "router price in <country>" searches: what changes the price, no figures. */
  priceNote: PriceNote
  /** Short Ruijie Reyee note for this market, linking the Ruijie Reyee page. */
  ruijie: { title: string; text: string }
  /** Full-width product sections. With them the page uses CountryShopBody; without, the older layout. */
  sections?: CountrySection[]
}

/** Ruijie Reyee brand page (static content, see src/content/ruijieReyee.ts). */
export const RUIJIE_REYEE_PATH = "/brand/ruijie-reyee"

const BRAND = {
  tplink: brandPath(26),
  dlink: brandPath(21),
  ubiquiti: brandPath(27),
  mikrotik: brandPath(28),
  grandstream: brandPath(29),
}

export const quoteHref = (country: string) =>
  buildQuoteHref("country-page", `Networking equipment for ${country}`)

/** Shared, verified supply facts. Shown on every page under the country's own notes. */
export const deliveryFacts = (country: string): string[] => [
  `HamtoS Computers is based in Dubai, United Arab Emirates, and delivers to ${country} and the rest of our African markets.`,
  `Delivery to ${country} takes 2–6 business days.`,
  "Every product is supplied on quotation: ask for a quotation with the models and quantities, and we reply with price, availability and lead time.",
  "Bulk and project orders are priced by quotation, with volume pricing for larger quantities.",
  "Ask about payment terms and import paperwork when you request your quotation; we confirm them per order.",
]

export const COUNTRY_PAGES: CountryPage[] = [
  {
    slug: "kenya",
    country: "Kenya",
    code: "KE",
    metaTitle: "Network Equipment Supplier in Kenya | UniFi, PoE Switches",
    metaDescription:
      "Router, access point and PoE switch prices in Kenya by quotation. UniFi, TP-Link Omada and MikroTik, delivered in 2–6 business days.",
    h1: "Networking Equipment Supplier for Kenya",
    primaryKeyword: "networking equipment supplier kenya",
    secondaryKeywords: ["unifi kenya", "poe switch price in kenya", "access point price in kenya", "ubiquiti kenya", "mikrotik kenya"],
    lead:
      "UniFi switches and gateways, TP-Link Omada, MikroTik routing and Grandstream switching for installers, ISPs and IT teams in Kenya, with delivery in 2–6 business days.",
    intro: [
      "HamtoS Computers supplies business networking hardware from Dubai to Kenya. We work with system integrators, wireless ISPs, CCTV installers and in-house IT teams who need the right switch, gateway or access point for a specific job rather than a box of consumer gear.",
      "We are an authorized partner for the brands we sell, and supply every unit with its original packaging and manufacturer documentation.",
    ],
    demandTitle: "What Kenyan buyers ask us for",
    demand: [
      "Ubiquiti UniFi is the platform Kenyan buyers ask about most, and UniFi access point prices are a regular question. Most UniFi projects start with a PoE switch that powers the access points and cameras, then a UniFi gateway to run the network. We list the UniFi Switch Lite, Standard and Pro ranges, the Dream Machine Pro Max and Gateway Pro, and Wi-Fi 6 and Wi-Fi 7 access points from the U6 and U7 series.",
      "PoE switches are the other big search in Kenya, together with PoE injectors for single cameras and radios. When you compare prices, compare the power budget as well as the port count.",
    ],
    categories: [
      { label: "PoE switches", href: "/category/network-switches/poe-switches", text: "Desktop and rack PoE and PoE+ switches for access points, IP cameras and phones." },
      { label: "Managed switches", href: "/category/network-switches/managed-switches", text: "Smart and Layer 2+/Layer 3 managed switches with VLANs for multi-tenant buildings." },
      { label: "Routers and gateways", href: "/category/routers-firewalls/routers", text: "MikroTik, EdgeRouter and UniFi gateways for offices and ISP edge sites." },
      { label: "SFP and fibre", href: "/category/network-switches/core-aggregation-switches", text: "Switches with SFP and SFP+ uplinks for fibre runs between buildings." },
    ],
    brands: [
      { name: "Ubiquiti UniFi", href: BRAND.ubiquiti, text: "UniFi switches and cloud gateways, plus EdgeRouter and UISP for operators." },
      { name: "MikroTik", href: BRAND.mikrotik, text: "Cloud Core Routers, Cloud Router Switches and RouterBOARD units." },
      { name: "TP-Link Omada", href: BRAND.tplink, text: "Omada and JetStream switches and the OC400 hardware controller." },
      { name: "Grandstream", href: BRAND.grandstream, text: "GWN managed PoE switches and GCC all-in-one IP PBX devices." },
      { name: "Ruijie / Reyee", href: RUIJIE_REYEE_PATH, text: "Reyee access points, smart PoE switches and cloud routers, supplied on quotation." },
    ],
    products: [
      ["Ubiquiti UniFi Switch Lite 8 PoE", "ubiquiti-usw-lite-8-poe-unifi-switch-lite-8-poe"],
      ["Ubiquiti UniFi Switch Lite 16 PoE", "ubiquiti-usw-lite-16-poe-switch-lite-16-poe"],
      ["Ubiquiti UniFi Standard 24 PoE", "ubiquiti-usw-24-poe-unifi-switch-24-poe"],
      ["Ubiquiti UniFi Dream Machine Pro Max", "ubiquiti-udm-pro-max-cloud-gateway-dream-machine-pro-max-2-performance"],
      ["Ubiquiti UISP Router (UISP-R)", "ubiquiti-uisp-router-uisp-r"],
      ["TP-Link Omada POE170S PoE++ Injector", "tplink-tl-poe170s-poe-injector"],
    ],
    applications: [
      { title: "Offices and co-working spaces", text: "A UniFi or Omada stack with one controller, VLANs for staff and guests, and PoE for ceiling access points." },
      { title: "Apartments and estates", text: "Fibre uplinks to each block, PoE switches per floor and CCTV on its own network." },
      { title: "Wireless ISPs", text: "MikroTik or EdgeRouter at the edge, passive-PoE radios and PoE injectors at the tower." },
      { title: "Hotels and lodges", text: "Wi-Fi coverage across rooms and outdoor areas, managed from one dashboard." },
    ],
    supply: [
      "Mixed orders are welcome: a UniFi gateway, PoE switches and MikroTik routers can go on one quotation.",
    ],
    faq: [
      {
        q: "Do you supply Ubiquiti UniFi equipment to Kenya?",
        a: "Yes. UniFi switches, gateways and access points are on our site, and all of them are priced by quotation. If the model you want is not listed, send it through the enquiry form on this page. Delivery to Kenya takes 2–6 business days.",
      },
      {
        q: "How do I compare PoE switch prices?",
        a: "Check three things besides the price: how many ports are PoE, the PoE standard (802.3af, at or bt) and the total power budget. Our product pages list all three from the manufacturer's specifications.",
      },
      {
        q: "Can I get a single quotation for a whole project?",
        a: "Yes. Send the device list or a drawing through the quotation form and we will price everything together, with volume pricing for larger quantities.",
      },
      {
        q: "Which currency are quotations in?",
        a: "Every product on hamtos.com is priced by quotation. Ask for a quotation and say which currency you need the figure in.",
      },
    ],
    sections: [
      {
        title: "PoE switches",
        tab: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "One cable to each camera, phone or access point carries both data and power, so there is no socket to find in the ceiling. Sizes run from 5-port desktop units to 48-port rack switches.",
          "For a CCTV or Wi-Fi job, send the device list and we will size the switch for you.",
        ],
        checks: [
          ["Power budget", "Add up the watts of every device. An 8-port switch with a 52 W budget will not run eight Wi-Fi 6 access points."],
          ["PoE standard", "802.3af gives up to 15.4 W per port, 802.3at up to 30 W and 802.3bt 60 W or more."],
          ["Uplink", "Copper is fine inside one building. Pick SFP ports if the link to the next block is fibre."],
        ],
        links: [["See all PoE switches", "/category/network-switches/poe-switches"]],
        picks: [
          "/product/ubiquiti-usw-24-poe-unifi-switch-24-poe",
          "/product/ubiquiti-usw-lite-8-poe-unifi-switch-lite-8-poe",
          "/product/grandstream-gwn7802p-16-port-gigabit-managed-poe-network-switch",
        ],
      },
      {
        title: "Managed switches",
        tab: "Managed switches",
        cats: ["network-switches/managed-switches"],
        text: [
          "A managed switch lets you split one physical network into several. In an apartment block that keeps each tenant apart; in an office it keeps guests and cameras off the staff network.",
          "We supply Layer 2+ and Layer 3 models from UniFi, TP-Link Omada, Grandstream and Huawei.",
        ],
        checks: [
          ["Layer 2 or Layer 3", "Layer 3 models route between VLANs themselves. Most small sites leave that to the router."],
          ["Controller", "Stay with one family if you want switches, access points and gateway on the same dashboard."],
        ],
        links: [
          ["See all managed switches", "/category/network-switches/managed-switches"],
          ["Smart switches", "/category/network-switches/smart-switches"],
          ["Unmanaged switches", "/category/network-switches/unmanaged-switches"],
        ],
        picks: [
          "/product/ubiquiti-usw-pro-48-unifi-switch-pro-48",
          "/product/grandstream-gwn7803-24-port-gigabit-managed-network-switch",
          "/product/ubiquiti-usw-pro-24-unifi-switch-pro-24",
        ],
      },
      {
        title: "Routers and gateways",
        tab: "Routers and gateways",
        cats: ["routers-firewalls/routers", "routers-firewalls/gateways"],
        text: [
          "For ISP and wireless backhaul work, MikroTik and Ubiquiti EdgeRouter and UISP models handle routing and PPPoE. Offices usually want a gateway with a dashboard, such as a UniFi Dream Machine or an Omada VPN router.",
        ],
        checks: [
          ["Internet lines", "Two providers need two WAN ports, with failover between them."],
          ["Real throughput", "Firewall rules, VPN and traffic shaping slow a router down. Compare the speed with those switched on."],
          ["Port type", "Check whether your provider hands over copper or fibre (SFP or SFP+)."],
        ],
        links: [
          ["See all routers", "/category/routers-firewalls/routers"],
          ["Gateways", "/category/routers-firewalls/gateways"],
          ["Firewalls", "/category/routers-firewalls/firewalls"],
        ],
        picks: [
          "/product/ubiquiti-udm-pro-max-cloud-gateway-dream-machine-pro-max-2-performance",
          "/product/mikrotik-ccr2004-16g-2s-cloud-core-router",
          "/product/ubiquiti-er-x-edgerouter-x",
        ],
      },
      {
        title: "Wi-Fi access points",
        tab: "Access points",
        cats: ["wireless/access-points"],
        text: [
          "Ceiling, wall and outdoor access points for offices, hotels, schools and estates. The range covers UniFi, TP-Link Omada, Grandstream, D-Link and Ruijie Reyee, from Wi-Fi 5 up to Wi-Fi 7.",
          "Not sure how many you need? Send a floor plan with your request.",
        ],
        checks: [
          ["Indoor or outdoor", "Outdoor units are weatherproof and use a different mounting kit."],
          ["Power", "Most take PoE. Check the standard against your switch or add an injector."],
          ["Number of users", "Busy rooms such as halls and restaurants may need more than one."],
        ],
        links: [
          ["See all access points", "/category/wireless/access-points"],
          ["Controllers", "/category/wireless/controllers"],
        ],
        picks: ["/brand/ubiquiti/u7-pro", "/brand/tp-link/eap670", "/brand/grandstream/gwn7660lr"],
      },
      {
        title: "Fibre and SFP",
        tab: "Fibre and SFP",
        cats: ["network-switches/core-aggregation-switches", "networking-accessories/fiber-media-converters"],
        text: [
          "Copper Ethernet stops at 100 metres. Past that, between apartment blocks, warehouses or a gate house and the main office, you need fibre: a switch with SFP or SFP+ ports, and a matching module at each end.",
        ],
        checks: [
          ["Single-mode or multi-mode", "The modules have to match the cable already in the ground, so check it first."],
          ["Speed and distance", "Modules are sold by both. Tell us the length of the run and we will match them."],
        ],
        links: [
          ["See core and 10G switches", "/category/network-switches/core-aggregation-switches"],
          ["SFP modules and converters", "/category/networking-accessories/fiber-media-converters"],
        ],
        picks: ["/product/ubiquiti-usw-aggregation-unifi-switch-aggregation", "/brand/tp-link/sm311ls", "/brand/ubiquiti/uacc-dac-sfp10"],
      },
      {
        title: "PoE injectors and power",
        tab: "PoE injectors",
        cats: ["networking-accessories/poe-injectors-power"],
        text: [
          "Adding a single camera, access point or radio? An injector powers it without replacing the switch. We have 802.3af, PoE+ and PoE++ models, plus 24 V passive units for radios that need them.",
        ],
        checks: [
          ["Voltage", "Passive 24 V and standard PoE are not interchangeable. Check the label on the device before you order."],
          ["Watts", "Match the injector to the highest draw on the device's datasheet."],
        ],
        links: [["See all injectors and power supplies", "/category/networking-accessories/poe-injectors-power"]],
        picks: ["/product/tplink-tl-poe170s-poe-injector", "/brand/ubiquiti/u-poe-plus", "/brand/d-link/dpe-301gi"],
      },
    ],
    priceNote: {
      title: "Router and access point prices in Kenya",
      text: [
        "A business router is not priced like a home Wi-Fi box. The figure depends on how much traffic it passes with a firewall running, how many internet lines it takes, and whether it has SFP ports for fibre.",
        "Access point prices follow the Wi-Fi generation and whether the unit goes indoors or outside. Budget for the PoE switch as well, because the access points draw their power from it. We price orders for Kenya by quotation, and the router, switch and access points can all go on the same one.",
      ],
      links: [
        ["Business routers", "/category/routers-firewalls/routers"],
        ["Access points", "/category/wireless/access-points"],
        ["PoE switches", "/category/network-switches/poe-switches"],
        ["Firewalls", "/category/routers-firewalls/firewalls"],
      ],
    },
    ruijie: {
      title: "Ruijie Reyee in Kenya",
      text: "We supply the full Reyee range to installers and offices in Kenya, from the RG-ES209GC-P switch with 8 PoE+ ports for camera and AP installs to the RAP2260 series ceiling access points. Switches, APs and routers all sit in one free Ruijie Cloud account, so you can check a site without driving to it. Send us your list for a quotation.",
    },
  },
  {
    slug: "nigeria",
    country: "Nigeria",
    code: "NG",
    metaTitle: "Network Equipment Supplier in Nigeria | Grandstream, Omada",
    metaDescription:
      "Router, network switch and IP phone prices in Nigeria by quotation. Grandstream, TP-Link Omada, D-Link and UniFi, delivered in 2–6 business days.",
    h1: "Network Equipment Supplier for Nigeria",
    primaryKeyword: "network equipment supplier nigeria",
    secondaryKeywords: ["network switch nigeria", "grandstream nigeria", "omada nigeria", "poe switch price in nigeria", "ip phone nigeria"],
    lead:
      "Network switches, Grandstream voice and switching, TP-Link Omada and D-Link for Nigerian businesses, banks, schools and integrators. Delivery in 2–6 business days.",
    intro: [
      "HamtoS Computers is a Dubai-based supplier of networking and communication hardware, delivering to Nigeria. Our customers are integrators and companies building or upgrading office networks, often with voice and data on the same cabling.",
      "As an authorized partner for the brands we carry, we supply genuine manufacturer stock with original documentation, and we price bulk and project orders by quotation.",
    ],
    demandTitle: "Voice and data on one network",
    demand: [
      "Enquiries from Nigeria mix data and voice more than in any of our other markets. Network switches, PoE switches and access points are the most common requests, and Grandstream, IP phones and IP PBX systems come up regularly. That points to one design: PoE switches that power both the desk phones and the access points, with an IP PBX on the same network.",
      "Grandstream covers both halves. The GCC6010 and GCC6011 combine an IP PBX, router and firewall in one unit, and the GWN7800 series switches add PoE, voice VLANs and cloud management through GWN.Cloud. TP-Link Omada is the other platform Nigerian buyers ask about most.",
      "SFP modules and PoE injectors are frequent add-ons. Tell us the fibre type and distance and we will match the uplink to the switch.",
    ],
    categories: [
      { label: "Network switches", href: "/category/network-switches", text: "Unmanaged, smart and managed switches from 5 to 52 ports." },
      { label: "PoE switches", href: "/category/network-switches/poe-switches", text: "Power IP phones, access points and cameras from the switch." },
      { label: "IP PBX and voice", href: "/category/ip-telephony", text: "Grandstream GCC convergence devices and D-Link IP PBX and VoIP gateways." },
      { label: "SFP and fibre uplinks", href: "/category/network-switches/core-aggregation-switches", text: "Switches with SFP and SFP+ ports for links between floors and buildings." },
    ],
    brands: [
      { name: "Grandstream", href: BRAND.grandstream, text: "GCC IP PBX devices, GWN managed PoE switches and Wi-Fi access points." },
      { name: "TP-Link Omada", href: BRAND.tplink, text: "Omada smart and L2+ switches, PoE injectors and the OC400 controller." },
      { name: "D-Link", href: BRAND.dlink, text: "Smart managed PoE switches, VoIP gateways and fibre media converters." },
      { name: "Ubiquiti UniFi", href: BRAND.ubiquiti, text: "UniFi switches and gateways for single-dashboard networks." },
    ],
    products: [
      ["Grandstream GCC6010 IP PBX", "grandstream-gcc6010-built-in-ippbx"],
      ["Grandstream GCC6011 IP PBX", "grandstream-gcc6011-built-in-ippbx"],
      ["Grandstream GWN7802P 16-Port PoE Switch", "grandstream-gwn7802p-16-port-gigabit-managed-poe-network-switch"],
      ["TP-Link Omada SG3428MP 24-Port PoE+ Switch", "tplink-tl-sg3428mp-jetstream-28-port-gigabit-l2-managed-switch-with-24-port-poe"],
      ["D-Link DGS-1210-28P PoE Switch", "d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch"],
      ["D-Link DVG-6008S VoIP Gateway", "d-link-dvg-6008s-8-port-voip-trunk-gateway-high-performance-voice-connectivity"],
    ],
    applications: [
      { title: "Corporate offices", text: "IP PBX, PoE switches and voice VLANs so desk phones and computers share cabling." },
      { title: "Bank branches", text: "Managed switches with access control and fibre uplinks back to the head office link." },
      { title: "Schools and campuses", text: "Omada or UniFi switching with central management across several buildings." },
      { title: "Hospitality", text: "Wi-Fi for guests and staff and room phones on one managed network." },
    ],
    supply: [
      "Voice projects can be quoted with the switches, phones-side PoE and SFP uplinks together.",
    ],
    faq: [
      {
        q: "Do you supply Grandstream products to Nigeria?",
        a: "Yes. Grandstream GCC IP PBX devices and GWN switches are listed on our site, and other Grandstream models are supplied on quotation. Delivery to Nigeria takes 2–6 business days.",
      },
      {
        q: "Which switch should I use for IP phones?",
        a: "A PoE switch with enough PoE ports for every phone, a power budget that covers them all, and voice VLAN support. The Grandstream GWN7800P series and Omada PoE switches are common choices.",
      },
      {
        q: "Can you quote a full office network?",
        a: "Yes. Send the number of users, phones and access points, or your bill of materials, and we will quote the whole order with volume pricing.",
      },
      {
        q: "Can I get network switch prices in naira?",
        a: "Every product on hamtos.com is priced by quotation. Ask for a quotation and say if you need the figure in naira.",
      },
    ],
    priceNote: {
      title: "Asking for router and switch prices in Nigeria",
      text: [
        "A useful price request names three things: the model, the quantity and the delivery city. With those we can quote routers, network switches, access points and IP phones for Nigeria in one go.",
        "Comparing router prices from several suppliers? Check that each one quoted the same part number and included the power supply. A cheaper line is sometimes a different version of the same router.",
      ],
      links: [
        ["Business routers", "/category/routers-firewalls/routers"],
        ["Access points", "/category/wireless/access-points"],
        ["IP phones and PBX", "/category/ip-telephony"],
        ["MikroTik", "/brand/mikrotik"],
      ],
    },
    ruijie: {
      title: "Ruijie Reyee for CCTV and office projects in Nigeria",
      text: "Nigerian installers often pair cameras with a PoE switch that powers and watches them. Reyee's smart switches (RG-ES206GS-P up to RG-ES228GS-P) flag a camera that goes offline and reboot its port from the app. HamtoS is an authorized Ruijie partner and quotes Reyee switches, APs and routers for Nigerian projects.",
    },
  },
  {
    slug: "ghana",
    country: "Ghana",
    code: "GH",
    metaTitle: "Network Equipment Supplier in Ghana | PoE Switches, UniFi",
    metaDescription:
      "Router, PoE switch and access point prices in Ghana by quotation. UniFi, TP-Link, MikroTik and D-Link, delivered in 2–6 business days.",
    h1: "Networking Equipment Supplier for Ghana",
    primaryKeyword: "networking equipment supplier ghana",
    secondaryKeywords: ["poe switch ghana", "network switch price in ghana", "unifi ghana", "ubiquiti ghana", "router price in ghana"],
    lead:
      "PoE switches, network switches, routers and Wi-Fi infrastructure for offices, shops and installers in Ghana, from Ubiquiti, TP-Link, MikroTik and Grandstream.",
    intro: [
      "HamtoS Computers is a networking hardware supplier based in Dubai that delivers to Ghana in 2–6 business days. Most of our Ghanaian enquiries come from installers and small and mid-sized businesses fitting out a new site or replacing unmanaged switches.",
      "We are an authorized partner for the brands we sell and supply them with original packaging and manufacturer documentation.",
    ],
    demandTitle: "Choosing a PoE switch",
    demand: [
      "In Ghana the most requested networking items are access points, PoE switches and network switches, followed by UniFi, MikroTik and Ubiquiti gear. Because PoE switch questions are so common, here is how we size one:",
      "Count the devices that need power and add 20 to 30 percent for growth. Add up their power draw: a Wi-Fi 6 access point can use 15–25 W, an IP camera 5–13 W and a desk phone 3–7 W. Check that the switch's PoE budget covers the total, and that its PoE standard (802.3af, at or bt) matches the most demanding device. Then decide whether you need management: unmanaged is fine for a single small network, but VLANs for CCTV, guests and staff need a smart or managed switch.",
      "Router prices are also a common question in Ghana. For a business, the router is usually a gateway such as a MikroTik RouterBOARD, an EdgeRouter or a UniFi gateway, not a home Wi-Fi router.",
    ],
    categories: [
      { label: "PoE switches", href: "/category/network-switches/poe-switches", text: "From 5-port desktop units to 48-port rack switches with large PoE budgets." },
      { label: "Network switches", href: "/category/network-switches", text: "Unmanaged and managed Gigabit and multi-gigabit switches." },
      { label: "Routers", href: "/category/routers-firewalls/routers", text: "MikroTik and Ubiquiti EdgeRouter models for business internet links." },
      { label: "Gateways", href: "/category/routers-firewalls/gateways", text: "UniFi cloud gateways and security gateways." },
    ],
    brands: [
      { name: "Ubiquiti UniFi", href: BRAND.ubiquiti, text: "UniFi PoE switches, gateways and EdgeRouter routers." },
      { name: "TP-Link Omada", href: BRAND.tplink, text: "Unmanaged, Easy Smart and Omada managed PoE switches." },
      { name: "MikroTik", href: BRAND.mikrotik, text: "RouterBOARD and Cloud Core Routers and Cloud Router Switches." },
      { name: "Grandstream", href: BRAND.grandstream, text: "GWN PoE switches and the GWN7604 Wi-Fi 6 access point." },
      { name: "Ruijie / Reyee", href: RUIJIE_REYEE_PATH, text: "Reyee access points, smart PoE switches and cloud routers, supplied on quotation." },
    ],
    products: [
      ["TP-Link Omada SG2428P 24-Port PoE+ Switch", "tplink-tl-sg2428p-jetstream-28-port-gigabit-smart-switch-with-24-port-poe"],
      ["TP-Link Omada ES205G 5-Port Switch", "tplink-es205g-omada-5-port-gigabit-easy-managed-switch"],
      ["Ubiquiti UniFi Switch Lite 16 PoE", "ubiquiti-usw-lite-16-poe-switch-lite-16-poe"],
      ["Ubiquiti EdgeRouter X", "ubiquiti-er-x-edgerouter-x"],
      ["Grandstream GWN7801P 8-Port PoE Switch", "grandstream-gwn7801p-8-port-gigabit-managed-poe-network-switch"],
      ["Grandstream GWN7604 Wi-Fi 6 Access Point", "grandstream-gwn7604-wi-fi-6-access-point-with-integrated-poe-switch"],
    ],
    applications: [
      { title: "Shops and small offices", text: "One router, one PoE switch and two or three access points, managed from a phone app." },
      { title: "CCTV installations", text: "PoE switches sized for the camera count, with the cameras on their own VLAN." },
      { title: "Clinics and pharmacies", text: "Reliable wired links for point-of-sale and records systems, Wi-Fi for staff." },
      { title: "Guest houses", text: "Room-by-room Wi-Fi with wall-plate access points such as the GWN7604." },
    ],
    supply: [
      "Not sure which switch you need? Send the device list with your quotation request and we will size the PoE budget for you.",
    ],
    faq: [
      {
        q: "Do you deliver networking equipment to Ghana?",
        a: "Yes. HamtoS delivers to Ghana from our base in Dubai, and delivery takes 2–6 business days.",
      },
      {
        q: "What is the difference between PoE and PoE+?",
        a: "PoE (802.3af) gives up to 15.4 W per port at the switch, PoE+ (802.3at) up to 30 W and PoE++ (802.3bt) up to 60 or 90 W. Most current access points need PoE+.",
      },
      {
        q: "Do you sell UniFi and Ubiquiti products?",
        a: "Yes. UniFi switches and gateways and Ubiquiti EdgeRouter models are listed on our site; UniFi access points are supplied on quotation.",
      },
      {
        q: "Can I order in bulk?",
        a: "Yes. Bulk and project orders are priced by quotation, with volume pricing for larger quantities.",
      },
    ],
    priceNote: {
      title: "What a router or switch costs in Ghana",
      text: [
        "We price by quotation, so there is no list to download. What you can do is cut the cost before you ask. Buy PoE ports only for devices that need power, and use 10G uplinks only where several switches meet.",
        "For routers, tell us your internet speed. A router sized for a 100 Mbps office line costs a good deal less than one built for an ISP.",
      ],
      links: [
        ["Business routers", "/category/routers-firewalls/routers"],
        ["Network switches", "/category/network-switches"],
        ["Access points", "/category/wireless/access-points"],
        ["Ubiquiti", "/brand/ubiquiti"],
      ],
    },
    ruijie: {
      title: "Ruijie Reyee access points for Ghana",
      text: "Reyee's Wi-Fi 6 range runs from the RG-RAP2260(G) for offices to the IP68 RG-RAP6262(G) for outdoor areas, all managed from one Ruijie Cloud account. Ask us for a quotation on Reyee APs and the PoE switches to power them.",
    },
  },
  {
    slug: "ethiopia",
    country: "Ethiopia",
    code: "ET",
    metaTitle: "Networking Equipment Supplier in Ethiopia | TP-Link, D-Link",
    metaDescription:
      "TP-Link and D-Link network switches, PoE switches, SFP fibre uplinks and routers for businesses in Ethiopia. Delivery in 2–6 business days. Get a quote.",
    h1: "Networking Equipment Supplier for Ethiopia",
    primaryKeyword: "networking equipment supplier ethiopia",
    secondaryKeywords: ["switch price in ethiopia", "tp-link ethiopia", "d-link ethiopia", "sfp module ethiopia", "router price in ethiopia"],
    lead:
      "TP-Link and D-Link switching, SFP fibre uplinks and routers for offices, institutions and integrators in Ethiopia, with delivery in 2–6 business days.",
    intro: [
      "HamtoS Computers is a Dubai-based supplier of switching, routing and wireless hardware that delivers to Ethiopia. We supply integrators, institutions and businesses that need dependable, well-documented equipment from established manufacturers.",
      "We are an authorized partner for the brands we sell, and every order ships with the manufacturer's original documentation.",
    ],
    demandTitle: "TP-Link and D-Link, from desktop to core",
    demand: [
      "Buyers in Ethiopia tend to focus on the big established brands: TP-Link leads, D-Link is more popular here than in most of our markets, and switch prices, PoE switches and SFP modules follow. That suggests buyers who standardise on a known brand and build out from there.",
      "We list around 100 TP-Link products, from 5-port desktop switches to Omada L3 stackable switches, and more than 60 D-Link models, including the DGS-1210 smart managed range and DGS-3130 stackable switches. Both brands have clear upgrade paths, so a site can start unmanaged and move to managed switching without changing vendor.",
      "SFP modules are a frequent question. Fibre is the standard choice for links between buildings and floors, so tell us whether the run is single-mode or multimode and how long it is, and we will match the uplink ports and modules.",
    ],
    categories: [
      { label: "Network switches", href: "/category/network-switches", text: "TP-Link and D-Link unmanaged, smart and managed switches." },
      { label: "Managed switches", href: "/category/network-switches/managed-switches", text: "VLANs, QoS and monitoring for larger and multi-building networks." },
      { label: "SFP and fibre", href: "/category/network-switches/core-aggregation-switches", text: "Switches with SFP and SFP+ slots, plus D-Link fibre media converters." },
      { label: "PoE switches", href: "/category/network-switches/poe-switches", text: "Power cameras, phones and access points from the switch." },
    ],
    brands: [
      { name: "TP-Link and Omada", href: BRAND.tplink, text: "Around 100 listed products, from desktop switches to Omada L3 stackable models." },
      { name: "D-Link", href: BRAND.dlink, text: "DGS-1210 smart managed, DGS-3130 stackable and surveillance PoE switches." },
      { name: "Ubiquiti UniFi", href: BRAND.ubiquiti, text: "UniFi switches, gateways and EdgeRouter routers." },
      { name: "Grandstream", href: BRAND.grandstream, text: "GWN managed switches and GCC IP PBX devices." },
    ],
    products: [
      ["D-Link DGS-1210-28MP PoE Switch", "d-link-dgs-1210-28mp-28-port-gigabit-smart-managed-poe-switch"],
      ["D-Link DGS-1210-28P PoE Switch", "d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch"],
      ["D-Link DMC-820SSC Fibre Media Converter", "d-link-dmc-820ssc-twisted-pair-to-single-mode-fiber-smart-media-converter"],
      ["TP-Link Omada SG3428XMP PoE+ Switch with 10G SFP+", "tplink-tl-sg3428xmp-jetstream-24-port-gigabit-l2-poe-switch-with-4x-10ge-sfp"],
      ["TP-Link Omada SG3452XP 48-Port PoE+ Switch", "tplink-tl-sg3452xp-48-port-poe-managed-switch"],
      ["TP-Link Omada SG3428X-M2 2.5G Switch", "tplink-sg3428x-m2-jetstream-24-port-25g-l2-managed-switch-with-4-10ge-sfp-slots"],
    ],
    applications: [
      { title: "Government and institutions", text: "Managed core and access switching with fibre between buildings." },
      { title: "Universities and colleges", text: "Stackable switches in wiring closets and PoE for campus Wi-Fi." },
      { title: "Factories and warehouses", text: "Fibre uplinks over long distances and PoE for cameras on site." },
      { title: "Offices", text: "Smart managed PoE switches for phones, access points and printers." },
    ],
    supply: [
      "For multi-building projects, include the fibre type and link lengths in your quotation request.",
    ],
    faq: [
      {
        q: "Do you supply TP-Link and D-Link equipment to Ethiopia?",
        a: "Yes. Both brands are listed on our site and delivery to Ethiopia takes 2–6 business days. Models we do not list can be supplied on quotation.",
      },
      {
        q: "Which SFP module do I need?",
        a: "It depends on the fibre (single-mode or multimode), the distance and the speed (1G or 10G). The module must also match the switch's SFP or SFP+ slot. Send us these details and we will match them.",
      },
      {
        q: "Should I buy a smart or a fully managed switch?",
        a: "Smart switches such as the D-Link DGS-1210 cover VLANs and basic QoS for most offices. Fully managed L2+ or L3 switches add routing between VLANs, stacking and finer control for larger networks.",
      },
      {
        q: "How are prices shown?",
        a: "Every product on hamtos.com is priced by quotation, with discounted pricing for bulk and project orders.",
      },
    ],
    priceNote: {
      title: "Switch, router and SFP module prices in Ethiopia",
      text: [
        "An SFP module costs little next to a switch, but the wrong type will not link. When you ask for an SFP price, give the switch model, single-mode or multimode fibre, and the distance.",
        "Switch and router prices for Ethiopia are quoted per order. If your organisation needs a pro forma for approval, say so in the request.",
      ],
      links: [
        ["Fibre and media converters", "/category/networking-accessories/fiber-media-converters"],
        ["Network switches", "/category/network-switches"],
        ["Business routers", "/category/routers-firewalls/routers"],
        ["TP-Link", "/brand/tp-link"],
      ],
    },
    ruijie: {
      title: "Ruijie Reyee Wi-Fi for Ethiopia",
      text: "For offices, hotels and campuses in Ethiopia, Reyee APs and cloud routers can be set up and then monitored remotely from the Ruijie Cloud app, which helps when sites are spread across regions. HamtoS supplies Ruijie Reyee as an authorized partner.",
    },
  },
  {
    slug: "tanzania",
    country: "Tanzania",
    code: "TZ",
    metaTitle: "Network Equipment Supplier in Tanzania | Omada and UniFi",
    metaDescription:
      "TP-Link Omada and Ubiquiti UniFi switches, gateways, PoE switches and access points for businesses in Tanzania. Delivery in 2–6 business days.",
    h1: "Networking Equipment Supplier for Tanzania",
    primaryKeyword: "networking equipment supplier tanzania",
    secondaryKeywords: ["omada tanzania", "unifi tanzania", "access point tanzania", "poe switch tanzania", "tp link tanzania"],
    lead:
      "TP-Link Omada and Ubiquiti UniFi networks for hotels, offices and installers in Tanzania: switches, gateways, controllers and access points, delivered in 2–6 business days.",
    intro: [
      "HamtoS Computers supplies business networking equipment from Dubai to Tanzania. We help installers and IT managers choose a platform, then supply the whole stack for it on one quotation.",
      "We are an authorized partner for the brands we sell, and supply them with original packaging and documentation.",
    ],
    demandTitle: "Omada or UniFi?",
    demand: [
      "Access points are the most common request from Tanzania, and buyers there ask about both leading managed Wi-Fi platforms, UniFi and Omada. Here is the short comparison we give customers who are choosing between them.",
      "TP-Link Omada runs its controller as free software, on the OC400 hardware controller or in the cloud, and its switches and access points are usually the lower-cost option per port. Ubiquiti UniFi puts the controller in a UniFi gateway such as the Dream Machine Pro Max, so routing, Wi-Fi and switching are managed together, and its Pro and Enterprise switches add Layer 3 features. Both support VLANs, guest portals and remote management. Don't mix platforms on one site: each controller only manages its own brand.",
      "Whichever you choose, the PoE switch is the part to size carefully, because it powers every access point. PoE injectors cover single devices such as an outdoor access point at a gate.",
    ],
    categories: [
      { label: "PoE switches", href: "/category/network-switches/poe-switches", text: "Omada and UniFi PoE switches that power access points and cameras." },
      { label: "Controllers and gateways", href: "/category/routers-firewalls/gateways", text: "UniFi cloud gateways; the Omada OC400 controller is listed under TP-Link." },
      { label: "Managed switches", href: "/category/network-switches/managed-switches", text: "L2+ and L3 switches for larger sites and multi-VLAN designs." },
      { label: "Network switches", href: "/category/network-switches", text: "All listed switches, from 5 ports upwards." },
    ],
    brands: [
      { name: "TP-Link Omada", href: BRAND.tplink, text: "Omada switches, the OC400 controller and PoE injectors; Omada access points on quotation." },
      { name: "Ubiquiti UniFi", href: BRAND.ubiquiti, text: "UniFi gateways and switches; UniFi access points on quotation." },
      { name: "Grandstream", href: BRAND.grandstream, text: "GWN switches and access points with GWN.Cloud management." },
      { name: "MikroTik", href: BRAND.mikrotik, text: "Routers and switches for ISP and advanced routing work." },
    ],
    products: [
      ["TP-Link Omada OC400 Hardware Controller", "tplink-oc400-omada-hardware-controller"],
      ["TP-Link Omada SG3218XP-M2 2.5G PoE Switch", "tplink-sg3218xpm2-omada-16port-25g-210ge-sfp-l2-managed-switch-with-8port-poe"],
      ["TP-Link Omada SG2005P-PD PoE Switch", "tplink-sg2005p-pd-omada-5-port-gigabit-smart-switch-with-1-port-poe-in-and-4-port-poe-out"],
      ["Ubiquiti UniFi Dream Machine Pro Max", "ubiquiti-udm-pro-max-cloud-gateway-dream-machine-pro-max-2-performance"],
      ["Ubiquiti UniFi Pro 8 PoE Switch", "ubiquiti-usw-pro-8-poe-port-managed-layer-3-gigabit-poe-switch"],
      ["Ubiquiti UniFi Standard 48 PoE", "ubiquiti-usw-48-poe-unifi-switch-48-poe"],
    ],
    applications: [
      { title: "Hotels, lodges and resorts", text: "Wide-area Wi-Fi with guest portals, managed remotely from one controller." },
      { title: "Offices", text: "Staff and guest networks separated by VLAN, with PoE access points on the ceiling." },
      { title: "Schools", text: "Classroom Wi-Fi with central management and content filtering at the gateway." },
      { title: "Remote sites", text: "PoE-powered switches such as the SG2005P-PD where mains power is limited." },
    ],
    supply: [
      "Tell us which platform you have chosen, or ask us to quote both, and we will price the full stack on one quotation.",
    ],
    faq: [
      {
        q: "Do you deliver Omada and UniFi equipment to Tanzania?",
        a: "Yes. Both are available, and delivery to Tanzania takes 2–6 business days.",
      },
      {
        q: "Do I need a hardware controller for Omada?",
        a: "No. Omada can be managed with the free software controller or in the cloud. A hardware controller such as the OC400 keeps the controller on site without needing a PC.",
      },
      {
        q: "Can I mix Omada and UniFi on one network?",
        a: "The data will pass between them, but each controller only manages its own brand. For one dashboard, use one platform per site.",
      },
      {
        q: "Are access points available?",
        a: "Yes. UniFi and Omada access points are supplied on quotation, and the Grandstream GWN7604 is listed on our site.",
      },
    ],
    priceNote: {
      title: "Getting network equipment prices in Tanzania",
      text: [
        "Start with a rough count: rooms or desks, cameras, and buildings to link. From that we can price a router, the switches and the access points for a site in Tanzania without you choosing a single model first.",
        "Already have a design? Send the bill of materials and we will quote it line by line. MikroTik, Omada and UniFi can all go on the same request.",
      ],
      links: [
        ["Access points", "/category/wireless/access-points"],
        ["PoE switches", "/category/network-switches/poe-switches"],
        ["MikroTik", "/brand/mikrotik"],
        ["Business routers", "/category/routers-firewalls/routers"],
      ],
    },
    ruijie: {
      title: "Ruijie Reyee for hotels in Tanzania",
      text: "Hotels and resorts often need Wi-Fi by the pool, on terraces and in gardens as well as in rooms. Reyee's outdoor APs (RG-RAP62-OD, RG-RAP6262(G)) cover the outside, and the RG-RAP1200(F) wall-plate AP covers each room. Send us your room count for a Reyee quotation.",
    },
  },
  {
    slug: "uganda",
    country: "Uganda",
    code: "UG",
    metaTitle: "Networking Equipment Supplier in Uganda | UniFi, Routers",
    metaDescription:
      "UniFi, router and network switch prices in Uganda by quotation. Ubiquiti, MikroTik and TP-Link Omada, delivered in 2–6 business days.",
    h1: "Networking Equipment Supplier for Uganda",
    primaryKeyword: "networking equipment supplier uganda",
    secondaryKeywords: ["unifi uganda", "router price in uganda", "network switch price in uganda", "mikrotik uganda", "poe switch uganda"],
    lead:
      "UniFi gateways and switches, MikroTik and EdgeRouter routing, and Omada switching for businesses and internet providers in Uganda, delivered in 2–6 business days.",
    intro: [
      "HamtoS Computers is a Dubai-based supplier of routing, switching and wireless equipment that delivers to Uganda. We work with ISPs, integrators and companies running their own networks across one or several sites.",
      "As an authorized partner for the brands we sell, we supply genuine manufacturer stock with original documentation.",
    ],
    demandTitle: "Routing first: gateways and routers",
    demand: [
      "UniFi is the networking brand Ugandan buyers ask about most, and routers come next. For a business the router is the gateway that every other device depends on, so it is worth choosing by role rather than price alone.",
      "For a UniFi network, the Dream Machine Pro Max runs routing, firewall and the UniFi controller in one device, while the Gateway Pro handles routing and firewall alongside a separate UniFi controller. For ISPs and multi-site operators, MikroTik Cloud Core Routers and Ubiquiti EdgeRouter and UISP routers handle PPPoE, OSPF and BGP, and the UISP-R adds passive PoE for radios. For core switching, 10G aggregation switches such as the UniFi Switch Aggregation tie the access switches together.",
      "Below the gateway, the other common requests from Uganda are PoE switches, network switch prices and Omada. We list switches from 5 to 52 ports across UniFi, Omada and MikroTik.",
    ],
    categories: [
      { label: "Routers", href: "/category/routers-firewalls/routers", text: "MikroTik Cloud Core Routers, RouterBOARD and EdgeRouter models." },
      { label: "Gateways", href: "/category/routers-firewalls/gateways", text: "UniFi cloud and next-generation gateways." },
      { label: "PoE switches", href: "/category/network-switches/poe-switches", text: "Power access points, radios and cameras from the switch." },
      { label: "10G and fibre", href: "/category/network-switches/core-aggregation-switches", text: "Aggregation and SFP+ switches for core and backhaul links." },
    ],
    brands: [
      { name: "Ubiquiti UniFi", href: BRAND.ubiquiti, text: "UniFi gateways and switches, EdgeRouter and UISP routers." },
      { name: "MikroTik", href: BRAND.mikrotik, text: "Cloud Core Routers, Cloud Router Switches and RouterBOARD units." },
      { name: "TP-Link Omada", href: BRAND.tplink, text: "Omada switches, controller and PoE injectors." },
      { name: "Grandstream", href: BRAND.grandstream, text: "GWN switches and GCC IP PBX devices." },
      { name: "Ruijie / Reyee", href: RUIJIE_REYEE_PATH, text: "Reyee access points, smart PoE switches and cloud routers, supplied on quotation." },
    ],
    products: [
      ["Ubiquiti UniFi Gateway Pro (UXG-Pro)", "ubiquiti-uxg-pro-next-generation-gateway-pro"],
      ["Ubiquiti EdgeRouter 12", "ubiquiti-er-12-edgerouter-12-switch"],
      ["Ubiquiti EdgeRouter X SFP", "ubiquiti-er-x-sfp-edgerouter-x-sfp"],
      ["Ubiquiti UniFi Switch Aggregation", "ubiquiti-usw-aggregation-unifi-switch-aggregation"],
      ["Ubiquiti UniFi Pro 48 PoE Switch", "ubiquiti-usw-pro-48-poe-unifi-switch-pro-48-poe"],
      ["TP-Link Omada SG3452P 48-Port PoE+ Switch", "tplink-tl-sg3452p-jetstream-52-port-gigabit-l2-managed-switch-with-48-port-poe"],
    ],
    applications: [
      { title: "Internet service providers", text: "Edge routing with MikroTik or EdgeRouter and PoE for radio links." },
      { title: "Multi-site businesses", text: "UniFi gateways at each branch, managed from one console." },
      { title: "NGOs and field offices", text: "Compact routers and PoE switches that are simple to deploy and manage remotely." },
      { title: "Hotels and campuses", text: "10G aggregation at the core with PoE access switches per building." },
    ],
    supply: [
      "Routers and switches for several sites can go on one quotation, with volume pricing for larger quantities.",
    ],
    faq: [
      {
        q: "Do you supply UniFi equipment to Uganda?",
        a: "Yes. UniFi gateways and switches are listed on our site and UniFi access points are supplied on quotation. Delivery to Uganda takes 2–6 business days.",
      },
      {
        q: "Which router should an ISP use?",
        a: "MikroTik Cloud Core Routers and Ubiquiti EdgeRouter models are the common choices for PPPoE, OSPF and BGP. Tell us your subscriber count and uplink speed and we will suggest a model.",
      },
      {
        q: "What does a UniFi gateway do?",
        a: "It routes and firewalls your internet connection. Cloud gateways such as the Dream Machine Pro Max also run the UniFi controller, so switches and access points are managed from the same device.",
      },
      {
        q: "Which currency are quotations in?",
        a: "Every product on hamtos.com is priced by quotation. Ask for a quotation and say which currency you need the figure in.",
      },
    ],
    priceNote: {
      title: "UniFi, router and switch prices in Uganda",
      text: [
        "A UniFi price in Uganda depends on which parts you already own. A first site needs a gateway, a PoE switch and access points. A site that already has a UniFi gateway may only need the last two, so tell us what is installed.",
        "Router prices range from small MikroTik units for one office to rackmount models for providers. Give us the number of users and we will quote the size that fits, not the largest in the range.",
      ],
      links: [
        ["Ubiquiti UniFi", "/brand/ubiquiti"],
        ["Business routers", "/category/routers-firewalls/routers"],
        ["Network switches", "/category/network-switches"],
        ["Access points", "/category/wireless/access-points"],
      ],
    },
    ruijie: {
      title: "Ruijie Reyee in Uganda",
      text: "If you are comparing cloud-managed Wi-Fi brands for a Ugandan office or school, Reyee is worth adding to the list: APs, PoE switches and routers in one free Ruijie Cloud account. HamtoS is an authorized Ruijie partner and quotes Reyee equipment for projects in Uganda.",
    },
  },
]

export const getCountryPage = (slug: string) => COUNTRY_PAGES.find((c) => c.slug === slug)
