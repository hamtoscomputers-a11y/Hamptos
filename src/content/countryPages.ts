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

export interface CountryBrand {
  name: string
  href: string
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
  /** "hub/sub" categories (or a whole "hub") whose products belong here. */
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
  /** Brands beyond the four promoted ones in countryBrands.ts. */
  otherBrands: CountryBrand[]
  /** Listed HamtoS products: label, product slug. */
  products: [string, string][]
  applications: { title: string; text: string }[]
  /** Supply notes beyond the shared delivery facts. */
  supply: string[]
  faq: CountryFaq[]
  /** Block for "router price in <country>" searches: what changes the price, no figures. */
  priceNote: PriceNote
  /** Full-width product sections, in the order buyers in this country ask for them. */
  sections: CountrySection[]
}

/** Ruijie Reyee brand page (static content, see src/content/ruijieReyee.ts). */
export const RUIJIE_REYEE_PATH = "/brand/ruijie-reyee"

const BRAND = {
  tplink: brandPath(26),
  dlink: brandPath(21),
  ubiquiti: brandPath(27),
  mikrotik: brandPath(28),
  grandstream: brandPath(29),
  hikvision: brandPath(31),
  huawei: brandPath(33),
}

export const quoteHref = (country: string) =>
  buildQuoteHref("country-page", `Networking equipment for ${country}`)

/** Shared, verified supply facts. Shown on every page under the country's own notes. */
export const deliveryFacts = (country: string): string[] => [
  `HamtoS Computers is based in Dubai, United Arab Emirates, and delivers to ${country} and the rest of our African markets.`,
  `Delivery to ${country} takes 2–6 business days.`,
  "Every product is supplied on quotation: ask for a quotation with the models and quantities, and we reply with price, availability and lead time.",
  "Bulk and project orders are priced by quotation, with volume pricing for larger quantities.",
  "We start on an order once it is paid in full.",
  `Import duty, taxes and clearance fees in ${country} are paid by the buyer, so check the rate before you order. Tell us which documents your clearing agent needs and we will confirm them with the quotation.`,
]

export const COUNTRY_PAGES: CountryPage[] = [
  {
    slug: "kenya",
    country: "Kenya",
    code: "KE",
    metaTitle: "Network Equipment Supplier in Kenya | UniFi, PoE Switches",
    metaDescription:
      "Buy UniFi, TP-Link Omada, Ruijie Reyee and Grandstream in Kenya. Router and PoE switch prices by quotation, delivery in 2–6 business days.",
    h1: "Networking Equipment Supplier for Kenya",
    primaryKeyword: "networking equipment supplier kenya",
    secondaryKeywords: ["unifi kenya", "poe switch price in kenya", "access point price in kenya", "ubiquiti kenya", "mikrotik kenya"],
    lead:
      "UniFi, TP-Link Omada, Ruijie Reyee and Grandstream for installers, ISPs and IT teams in Kenya: Wi-Fi, PoE switches, routers and IP phones, with delivery in 2–6 business days.",
    intro: [
      "HamtoS Computers supplies business networking hardware from Dubai to Kenya. We work with system integrators, wireless ISPs, CCTV installers and in-house IT teams who need the right switch, gateway or access point for a specific job rather than a box of consumer gear.",
      "We are an authorized partner for the brands we sell, and supply every unit with its original packaging and manufacturer documentation.",
    ],
    demandTitle: "What Kenyan buyers ask us for",
    demand: [
      "Ubiquiti UniFi is the platform Kenyan buyers ask about most, and UniFi access point prices are a regular question. Most UniFi projects start with a PoE switch that powers the access points and cameras, then a UniFi gateway to run the network. We list the UniFi Switch Lite, Standard and Pro ranges, the Dream Machine Pro Max and Gateway Pro, and Wi-Fi 6 and Wi-Fi 7 access points from the U6 and U7 series.",
      "PoE switches are the other big search in Kenya, together with PoE injectors for single cameras and radios. When you compare prices, compare the power budget as well as the port count.",
    ],
    otherBrands: [
      { name: "MikroTik", href: BRAND.mikrotik, text: "Cloud Core Routers, Cloud Router Switches and RouterBOARD units for ISPs and wireless operators." },
      { name: "D-Link", href: BRAND.dlink, text: "Unmanaged and smart switches, PoE for cameras, and fibre modules." },
      { name: "Huawei", href: BRAND.huawei, text: "CloudEngine switches and USG6000E firewalls for larger offices." },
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
        q: "Where can I buy TP-Link Omada or Ruijie Reyee in Kenya?",
        a: "From HamtoS, by quotation. Add the models on this page to your quote list, or send your own list with quantities, and we reply with price, availability and lead time.",
      },
      {
        q: "Can you quote Grandstream phones and the PoE switch together?",
        a: "Yes. Tell us how many phones you need and whether you are keeping your existing analogue lines, and we will size the IP PBX and the switch with them.",
      },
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
        cats: ["network-switches/core-aggregation-switches", "networking-accessories/sfp-modules"],
        text: [
          "Copper Ethernet stops at 100 metres. Past that, between apartment blocks, warehouses or a gate house and the main office, you need fibre: a switch with SFP or SFP+ ports, and a matching module at each end.",
        ],
        checks: [
          ["Single-mode or multi-mode", "The modules have to match the cable already in the ground, so check it first."],
          ["Speed and distance", "Modules are sold by both. Tell us the length of the run and we will match them."],
        ],
        links: [
          ["See core and 10G switches", "/category/network-switches/core-aggregation-switches"],
          ["SFP modules and cables", "/category/networking-accessories/sfp-modules"],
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
  },
  {
    slug: "nigeria",
    country: "Nigeria",
    code: "NG",
    metaTitle: "Buy Network Equipment in Nigeria | Omada, Grandstream",
    metaDescription:
      "Buy TP-Link Omada switches, Grandstream IP phones, D-Link and UniFi in Nigeria. Prices by quotation, delivery in 2–6 business days.",
    h1: "Network Equipment Supplier for Nigeria",
    primaryKeyword: "network equipment supplier nigeria",
    secondaryKeywords: ["network switch nigeria", "grandstream nigeria", "omada nigeria", "poe switch price in nigeria", "ip phone nigeria"],
    lead:
      "TP-Link Omada switches, Grandstream phones and IP PBX, D-Link fibre and PoE, and UniFi Wi-Fi for Nigerian businesses, banks, schools and integrators. Delivery in 2–6 business days.",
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
    otherBrands: [
      { name: "Ruijie Reyee", href: RUIJIE_REYEE_PATH, text: "Smart PoE switches that flag a camera when it goes offline, with access points and routers in the same Ruijie Cloud account." },
      { name: "MikroTik", href: BRAND.mikrotik, text: "Routers for ISPs and offices that want RouterOS." },
      { name: "Huawei", href: BRAND.huawei, text: "Managed switches with 10G uplinks, and firewalls for branches." },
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
        q: "How do I buy TP-Link Omada switches in Nigeria?",
        a: "Pick the models on this page, add them to your quote list and send it with quantities and your delivery city. If you only know the number of cameras, phones and access points, send that instead.",
      },
      {
        q: "Do you supply D-Link SFP modules for fibre links?",
        a: "Yes. Tell us the fibre type (single-mode or multi-mode), the distance and the switch at each end, and we will quote matching modules.",
      },
      {
        q: "Do you supply Grandstream products to Nigeria?",
        a: "Yes. Grandstream IP phones, IP PBX units, GWN switches and access points are listed on our site. If you need a model that is not there, send it through the enquiry form on this page. Delivery to Nigeria takes 2–6 business days.",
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
    sections: [
      {
        title: "IP phones and PBX",
        tab: "IP phones and PBX",
        cats: ["ip-telephony"],
        text: [
          "Desk phones, cordless DECT phones, IP PBX units and the gateways that connect them to older phone lines. Most of this range is Grandstream, with VoIP gateways from D-Link.",
          "Tell us how many extensions you need and which lines come into the building. We will put the phones, the PBX and the switch on one quotation.",
        ],
        checks: [
          ["Extensions", "Count today's phones, then leave room for the next hires. PBX models are sold by number of users."],
          ["Phone lines", "Analogue lines need FXO ports or a gateway. SIP lines need only the internet connection."],
          ["Power", "Phones can run from a PoE switch, so each desk needs one cable."],
        ],
        links: [
          ["See IP phones", "/category/ip-telephony/ip-phones"],
          ["PBX and VoIP gateways", "/category/ip-telephony/ip-pbx-voip-gateways"],
        ],
        picks: [
          "/brand/grandstream/ucm6302a",
          "/brand/grandstream/grp2615",
          "/product/d-link-dvg-6008s-8-port-voip-trunk-gateway-high-performance-voice-connectivity",
        ],
      },
      {
        title: "PoE switches",
        tab: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "A PoE switch is what turns a phone project into a one-cable job. It powers the handsets, and the same unit can feed access points and cameras.",
          "Connect it to a UPS and the phones and Wi-Fi stay up when the mains goes off, for as long as the batteries last.",
        ],
        checks: [
          ["Ports with PoE", "On some models only half the ports carry power. Check the PoE port count, not just the total."],
          ["Total watts", "Desk phones draw little. Access points and moving cameras draw most of the budget."],
          ["Voice VLAN", "Smart and managed models can keep calls apart from office traffic."],
        ],
        links: [
          ["See all PoE switches", "/category/network-switches/poe-switches"],
        ],
        picks: [
          "/product/tplink-tl-sg3428mp-jetstream-28-port-gigabit-l2-managed-switch-with-24-port-poe",
          "/product/d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch",
          "/product/grandstream-gwn7802p-16-port-gigabit-managed-poe-network-switch",
        ],
      },
      {
        title: "Network switches",
        tab: "Network switches",
        cats: ["network-switches/managed-switches", "network-switches/smart-switches", "network-switches/unmanaged-switches"],
        text: [
          "From a 5-port desktop switch behind a reception desk to 48-port managed units for a head office. TP-Link, D-Link and Grandstream cover most office jobs, and Huawei is there for larger networks.",
        ],
        checks: [
          ["Unmanaged", "Plug in and go. Fine for one small office with nothing to separate."],
          ["Smart", "Adds VLANs and basic priority for voice, set up from a web page."],
          ["Managed", "Adds monitoring, link aggregation and, on Layer 3 models, routing. Suits banks and multi-floor offices."],
        ],
        links: [
          ["See all network switches", "/category/network-switches"],
          ["Managed switches", "/category/network-switches/managed-switches"],
          ["Smart switches", "/category/network-switches/smart-switches"],
        ],
        picks: [
          "/product/tplink-tl-sg3452x-jetstream-48-port-gigabit-l2-managed-switch",
          "/product/grandstream-gwn7803-24-port-gigabit-managed-network-switch",
          "/product/tplink-tl-sg1016de-16-port-gigabit-easy-smart-switch",
        ],
      },
      {
        title: "Routers and firewalls",
        tab: "Routers and firewalls",
        cats: ["routers-firewalls/routers", "routers-firewalls/gateways", "routers-firewalls/firewalls"],
        text: [
          "If your office has two internet providers, a multi-WAN router can switch over when one of them fails. We supply MikroTik, TP-Link Omada and Ubiquiti routers, plus Huawei USG6000E firewalls for sites that need traffic inspection.",
          "The Grandstream GCC6010 and GCC6011 have an IP PBX built in, which saves a separate box in a small office.",
        ],
        checks: [
          ["Number of internet lines", "Each provider takes one WAN port."],
          ["Speed with security on", "Firewall figures drop once inspection runs. Ask for that number, not the headline one."],
          ["Part number", "For Huawei firewalls, send the full part number from your bill of materials."],
        ],
        links: [
          ["See all routers", "/category/routers-firewalls/routers"],
          ["Firewalls", "/category/routers-firewalls/firewalls"],
          ["Gateways", "/category/routers-firewalls/gateways"],
        ],
        picks: [
          "/product/grandstream-gcc6010-built-in-ippbx",
          "/brand/tp-link/er7206",
          "/product/mikrotik-1u-rackmount-router-rb1100ahx4-rb1100x4",
        ],
      },
      {
        title: "Access points",
        tab: "Access points",
        cats: ["wireless/access-points"],
        text: [
          "Wi-Fi for offices, banking halls, classrooms and hotel floors. Pick from TP-Link Omada, Grandstream, UniFi, D-Link and Ruijie Reyee, with outdoor models for car parks and compounds.",
        ],
        checks: [
          ["One family per site", "Access points from one brand can share a controller. Mixed brands cannot."],
          ["Walls", "Concrete blocks signal. A long corridor of rooms needs more units than an open hall of the same size."],
        ],
        links: [
          ["See all access points", "/category/wireless/access-points"],
        ],
        picks: [
          "/brand/tp-link/eap670",
          "/brand/grandstream/gwn7664",
          "/brand/tp-link/eap650-outdoor",
        ],
      },
      {
        title: "SFP modules and fibre",
        tab: "SFP and fibre",
        cats: ["network-switches/core-aggregation-switches", "networking-accessories/sfp-modules"],
        text: [
          "SFP modules, media converters and switches with fibre ports, for links between floors, branches on one compound or a server room and its access switches.",
        ],
        checks: [
          ["Module type", "Single-mode for long runs, multi-mode for short ones. It must match the cable."],
          ["Slot", "An SFP+ slot is for 10G. Check the switch datasheet before you put a 1G module in one."],
        ],
        links: [
          ["See SFP modules and cables", "/category/networking-accessories/sfp-modules"],
          ["Core and 10G switches", "/category/network-switches/core-aggregation-switches"],
        ],
        picks: [
          "/product/d-link-dgs-3130-30s-30-port-lite-layer-3-stackable-managed-switch",
          "/brand/d-link/dem-310gt",
          "/brand/tp-link/sm311lm",
        ],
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
  },
  {
    slug: "ghana",
    country: "Ghana",
    code: "GH",
    metaTitle: "Network Equipment Supplier in Ghana | PoE Switches, UniFi",
    metaDescription:
      "Buy TP-Link, UniFi, Grandstream and Ruijie Reyee in Ghana. PoE switch, router and access point prices by quotation, delivery in 2–6 business days.",
    h1: "Networking Equipment Supplier for Ghana",
    primaryKeyword: "networking equipment supplier ghana",
    secondaryKeywords: ["poe switch ghana", "network switch price in ghana", "unifi ghana", "ubiquiti ghana", "router price in ghana"],
    lead:
      "PoE switches, network switches, routers and Wi-Fi infrastructure for offices, shops and installers in Ghana, from TP-Link Omada, UniFi, Grandstream and Ruijie Reyee.",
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
    otherBrands: [
      { name: "MikroTik", href: BRAND.mikrotik, text: "RouterBOARD, Cloud Core Routers and Cloud Router Switches." },
      { name: "D-Link", href: BRAND.dlink, text: "Desktop and rack switches, with and without PoE." },
      { name: "Hikvision", href: BRAND.hikvision, text: "PoE switches sized for 4, 8, 16 or 24 cameras." },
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
        q: "Where can I buy Ruijie Reyee access points in Ghana?",
        a: "From HamtoS, by quotation. The models we suggest for Ghana are on this page, and the full Reyee range is on our Ruijie Reyee page.",
      },
      {
        q: "Which TP-Link switch do I need for eight cameras?",
        a: "Look at the Omada ES210GMP or SG2210MP. Both have eight PoE+ ports. The first has 123 W for the cameras and the second 150 W.",
      },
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
        a: "Yes. UniFi switches, gateways and access points and Ubiquiti EdgeRouter models are listed on our site. Everything is priced by quotation.",
      },
      {
        q: "Can I order in bulk?",
        a: "Yes. Bulk and project orders are priced by quotation, with volume pricing for larger quantities.",
      },
    ],
    sections: [
      {
        title: "PoE switches",
        tab: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "Start here if you are fitting cameras or ceiling access points. For a shop with four cameras a small desktop unit will do, while a hotel or office block usually needs 24 ports or more in a rack.",
          "Give us the number of devices and we will do the sizing shown further down this page for you.",
        ],
        checks: [
          ["Unmanaged or managed", "A managed PoE switch can restart a frozen camera by switching its port off and on."],
          ["Budget for the biggest device", "A moving PTZ camera can take several times the power of a fixed one."],
          ["Noise", "Large PoE switches have fans. Look for a fanless model if it sits in a shop or office."],
        ],
        links: [
          ["See all PoE switches", "/category/network-switches/poe-switches"],
        ],
        picks: [
          "/product/tplink-tl-sg2428p-jetstream-28-port-gigabit-smart-switch-with-24-port-poe",
          "/product/grandstream-gwn7801p-8-port-gigabit-managed-poe-network-switch",
          "/product/ubiquiti-usw-lite-16-poe-switch-lite-16-poe",
        ],
      },
      {
        title: "Access points",
        tab: "Access points",
        cats: ["wireless/access-points"],
        text: [
          "Access points are the item buyers in Ghana search for most. The range has ceiling units for offices, wall-plate units for guest rooms and weatherproof ones for yards and terraces.",
          "Two or three well-placed access points beat one strong router in the corner.",
        ],
        checks: [
          ["Wi-Fi 6 or Wi-Fi 7", "Wi-Fi 6 is plenty for most offices. Wi-Fi 7 helps when your devices support it too."],
          ["Power", "Most need PoE+. The Grandstream GWN7604 also has PoE ports of its own for a phone or camera."],
        ],
        links: [
          ["See all access points", "/category/wireless/access-points"],
        ],
        picks: [
          "/product/grandstream-gwn7604-wi-fi-6-access-point-with-integrated-poe-switch",
          "/brand/ubiquiti/u6-pro",
          "/brand/tp-link/eap610",
        ],
      },
      {
        title: "Business routers",
        tab: "Routers",
        cats: ["routers-firewalls/routers"],
        text: [
          "Compact routers for a shop or branch, and rack models for a busy office. MikroTik gives you the most control, the Ubiquiti EdgeRouter X suits small sites, and the TP-Link Omada routers join the same dashboard as Omada switches.",
        ],
        checks: [
          ["Internet speed", "Tell us the speed on your contract. It decides the size of router."],
          ["Backup line", "Ask for a model with two WAN ports if you keep a second provider."],
          ["VPN", "Say so if branches need to reach a server at head office."],
        ],
        links: [
          ["See all routers", "/category/routers-firewalls/routers"],
        ],
        picks: [
          "/product/mikrotik-rb2011uias-rm-routerboard",
          "/product/ubiquiti-er-x-edgerouter-x",
          "/brand/tp-link/er605",
        ],
      },
      {
        title: "Network switches",
        tab: "Network switches",
        cats: ["network-switches/unmanaged-switches", "network-switches/smart-switches", "network-switches/managed-switches"],
        text: [
          "When you run out of ports, or an old switch keeps freezing, this is the simplest fix on the network. TP-Link and D-Link desktop switches handle small jobs, and smart models add VLANs when you want tills, cameras and guests kept apart.",
        ],
        checks: [
          ["Gigabit", "Older 10/100 models are still sold. Choose Gigabit unless the device list is very basic."],
          ["Spare ports", "Buy a size up. Adding a second switch later costs more than eight extra ports now."],
        ],
        links: [
          ["See all network switches", "/category/network-switches"],
          ["Unmanaged switches", "/category/network-switches/unmanaged-switches"],
          ["Managed switches", "/category/network-switches/managed-switches"],
        ],
        picks: [
          "/product/tplink-tl-sg1016d-16-port-gigabit-desktoprackmount-switch",
          "/product/tplink-ls1008g-8-port-gigabit-desktop-network-switch",
          "/product/d-link-dgs-f1016-16-port-101001000-mbps-unmanaged-switch",
        ],
      },
      {
        title: "Gateways",
        tab: "Gateways",
        cats: ["routers-firewalls/gateways"],
        text: [
          "A UniFi gateway routes your internet, runs the firewall and manages UniFi switches and access points from the same screen. It is the tidy choice for a new office or guest house that will use UniFi throughout.",
        ],
        checks: [
          ["Built-in controller", "Dream Machine and Cloud Gateway models include it. The UXG models need a separate controller."],
          ["PoE ports", "The Dream Machine SE has some, which can save a small switch."],
        ],
        links: [
          ["See all gateways", "/category/routers-firewalls/gateways"],
          ["Firewalls", "/category/routers-firewalls/firewalls"],
        ],
        picks: [
          "/brand/ubiquiti/udm-pro",
          "/brand/ubiquiti/ucg-ultra",
          "/brand/ubiquiti/udm-se",
        ],
      },
      {
        title: "PoE injectors",
        tab: "PoE injectors",
        cats: ["networking-accessories/poe-injectors-power"],
        text: [
          "For one camera at the gate or a single access point upstairs, an injector does the job of a PoE switch at a fraction of the size. It sits between the switch you have and the device you want to power.",
        ],
        checks: [
          ["Standard", "PoE, PoE+ and PoE++ injectors look alike. Match the label on the device."],
          ["Distance", "The 100-metre limit for copper cable still applies from the switch to the device."],
        ],
        links: [
          ["See all injectors", "/category/networking-accessories/poe-injectors-power"],
        ],
        picks: [
          "/brand/tp-link/poe160s",
          "/product/ubiquiti-ins-3af-o-g-instant-8023af-poe-adapter-outdoor",
          "/brand/ruijie-reyee/rg-poe-af15",
        ],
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
      "We list about 800 TP-Link products, from 5-port desktop switches to Omada L3 stackable switches, and more than 60 D-Link models, including the DGS-1210 smart managed range and DGS-3130 stackable switches. Both brands have clear upgrade paths, so a site can start unmanaged and move to managed switching without changing vendor.",
      "SFP modules are a frequent question. Fibre is the standard choice for links between buildings and floors, so tell us whether the run is single-mode or multimode and how long it is, and we will match the uplink ports and modules.",
    ],
    otherBrands: [
      { name: "Ruijie Reyee", href: RUIJIE_REYEE_PATH, text: "Access points and cloud routers you can watch from the Ruijie Cloud app when sites are spread across regions." },
      { name: "Huawei", href: BRAND.huawei, text: "CloudEngine campus switches and USG6000E firewalls." },
      { name: "MikroTik", href: BRAND.mikrotik, text: "Routers and switches that run RouterOS." },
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
        q: "Can I import IP phones and an IP PBX into Ethiopia?",
        a: "INSA, the Information Network Security Administration, lists IP phones, VoIP and PBX as restricted technology, and restricted products need its security clearance permit. Check with INSA before you place an order.",
      },
      {
        q: "Can you replace an older D-Link or TP-Link switch?",
        a: "Yes. Send the model number on the label and how the switch is used, and we will quote the same model or the closest current one.",
      },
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
    sections: [
      {
        title: "Network switches",
        tab: "Network switches",
        cats: ["network-switches/unmanaged-switches", "network-switches/smart-switches"],
        text: [
          "TP-Link and D-Link make up most of this section, from 5-port desktop switches to 48-port rack models. Start with an unmanaged switch for a single office, or a smart one if you already know you will need VLANs.",
        ],
        checks: [
          ["Port count", "Count the wall sockets, not the people. Printers, phones and cameras all take a port."],
          ["Rack or desktop", "Rack models are 1U high and need a cabinet. Desktop ones can sit on a shelf or wall."],
          ["Room to grow", "A smart switch lets you separate departments later without buying again."],
        ],
        links: [
          ["See all network switches", "/category/network-switches"],
          ["Smart switches", "/category/network-switches/smart-switches"],
          ["Unmanaged switches", "/category/network-switches/unmanaged-switches"],
        ],
        picks: [
          "/product/tplink-tl-sg1048-48-port-gigabit-rackmount-network-switch",
          "/product/tplink-tl-sg1016de-16-port-gigabit-easy-smart-switch",
          "/product/d-link-dgs-1005a-5-port-gigabit-unmanaged-desktop-switch",
        ],
      },
      {
        title: "Managed and stackable switches",
        tab: "Managed switches",
        cats: ["network-switches/managed-switches"],
        text: [
          "For universities, institutions and head offices with a cabinet on every floor. Stackable models such as the Omada SG6654X work as one switch, so you manage a cabinet and not each box in it.",
        ],
        checks: [
          ["Layer 3", "Needed when the switch itself has to route between departments."],
          ["Uplinks", "Look for SFP+ ports if several access switches feed one core."],
          ["Documentation", "Tell us if your tender asks for datasheets, so the quotation can include the right ones."],
        ],
        links: [
          ["See all managed switches", "/category/network-switches/managed-switches"],
        ],
        picks: [
          "/product/tplink-sg6654x-omada-48-port-gigabit-stackable-l3-managed-switch-with-6-10g-slots",
          "/product/tplink-tl-sg3452x-jetstream-48-port-gigabit-l2-managed-switch",
          "/product/d-link-dgs-3000-28xs-28-port-layer-2-managed-gigabit-switch",
        ],
      },
      {
        title: "SFP modules and fibre",
        tab: "SFP and fibre",
        cats: ["networking-accessories/sfp-modules", "networking-accessories/fiber-media-converters", "network-switches/core-aggregation-switches"],
        text: [
          "Everything for the link between two buildings: 1G and 10G modules, media converters for equipment that has no fibre port, and core switches with SFP and SFP+ slots.",
          "Order the two ends of a link together so both modules match.",
        ],
        checks: [
          ["Fibre type", "LX and LR modules are for single-mode fibre, SX for multi-mode."],
          ["Distance", "The modules on our site run from 550 metres to 20 kilometres."],
          ["Connector", "Check the plug on your existing patch cords before you order."],
        ],
        links: [
          ["See SFP modules and cables", "/category/networking-accessories/sfp-modules"],
          ["Core and 10G switches", "/category/network-switches/core-aggregation-switches"],
        ],
        picks: [
          "/product/d-link-dgs-3630-28sc-28-port-layer-3-stackable-managed-gigabit-fiber-switch",
          "/brand/tp-link/sm311ls",
          "/product/d-link-dmc-820ssc-twisted-pair-to-single-mode-fiber-smart-media-converter",
        ],
      },
      {
        title: "PoE switches",
        tab: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "Phones, cameras and access points in a new building rarely have a power socket beside them. These switches send the power down the network cable, with models from D-Link, TP-Link, Hikvision and Huawei.",
        ],
        checks: [
          ["Total power", "A switch with 24 PoE ports may not be able to run all 24 at full load. The watt figure tells you."],
          ["Camera sites", "Several Hikvision models are made for CCTV and power cameras over longer cable runs at lower speed."],
        ],
        links: [
          ["See all PoE switches", "/category/network-switches/poe-switches"],
        ],
        picks: [
          "/product/d-link-dgs-1210-52mpp-52-port-gigabit-smart-managed-poe-switch",
          "/product/tplink-tl-sg3428xmp-jetstream-24-port-gigabit-l2-poe-switch-with-4x-10ge-sfp",
          "/product/d-link-dgs-1210-28mp-28-port-gigabit-smart-managed-poe-switch",
        ],
      },
      {
        title: "Routers and firewalls",
        tab: "Routers and firewalls",
        cats: ["routers-firewalls/routers", "routers-firewalls/gateways", "routers-firewalls/firewalls"],
        text: [
          "Routers for branch offices and firewalls for organisations that have to control what comes in. TP-Link Omada and D-Link cover the usual office, MikroTik suits teams who like to configure everything themselves, and Huawei USG6000E is the firewall range.",
        ],
        checks: [
          ["Users", "The number of people online at once matters more than the number of staff."],
          ["Subscriptions", "Firewall security updates are often licensed by the year. Ask for them on the same quote."],
        ],
        links: [
          ["See all routers", "/category/routers-firewalls/routers"],
          ["Firewalls", "/category/routers-firewalls/firewalls"],
        ],
        picks: [
          "/brand/tp-link/er8411",
          "/brand/d-link/dsr-250v2",
          "/product/huawei-usg6000e-s03-ekitengine-firewall-switch-02355yxh",
        ],
      },
      {
        title: "Access points",
        tab: "Access points",
        cats: ["wireless/access-points"],
        text: [
          "Add Wi-Fi to the wired network you are building. TP-Link Omada and D-Link access points run from the PoE switches above, and Omada units can be managed together with Omada switches.",
        ],
        checks: [
          ["Placement", "Lecture halls need units inside the room. Offices can often be covered from the corridor."],
          ["Speed", "A 2.5G access point needs a 2.5G switch port to show its full speed."],
        ],
        links: [
          ["See all access points", "/category/wireless/access-points"],
        ],
        picks: [
          "/brand/tp-link/eap650",
          "/brand/d-link/dap-x3060",
          "/brand/d-link/dap-3666",
        ],
      },
    ],
    priceNote: {
      title: "Switch, router and SFP module prices in Ethiopia",
      text: [
        "An SFP module costs little next to a switch, but the wrong type will not link. When you ask for an SFP price, give the switch model, single-mode or multimode fibre, and the distance.",
        "Switch and router prices for Ethiopia are quoted per order. If your organisation needs a pro forma for approval, say so in the request.",
      ],
      links: [
        ["SFP modules and cables", "/category/networking-accessories/sfp-modules"],
        ["Fibre and media converters", "/category/networking-accessories/fiber-media-converters"],
        ["Network switches", "/category/network-switches"],
        ["Business routers", "/category/routers-firewalls/routers"],
        ["TP-Link", "/brand/tp-link"],
      ],
    },
  },
  {
    slug: "tanzania",
    country: "Tanzania",
    code: "TZ",
    metaTitle: "Network Equipment Supplier in Tanzania | TP-Link, UniFi",
    metaDescription:
      "TP-Link, UniFi, Grandstream and Ruijie Reyee for resellers, installers and offices in Tanzania. Send your list for a quote. Delivery in 2–6 business days.",
    h1: "Networking Equipment Supplier for Tanzania",
    primaryKeyword: "networking equipment supplier tanzania",
    secondaryKeywords: ["omada tanzania", "unifi tanzania", "access point tanzania", "poe switch tanzania", "tp link tanzania"],
    lead:
      "TP-Link, UniFi, Grandstream and Ruijie Reyee for resellers, installers, hotels and offices in Tanzania. Send a model list, or just the number of rooms and desks, and we reply with a quotation. Delivery takes 2–6 business days.",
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
    otherBrands: [
      { name: "MikroTik", href: BRAND.mikrotik, text: "Routers and switches for ISP and advanced routing work." },
      { name: "D-Link", href: BRAND.dlink, text: "Smart managed PoE switches, access points and media converters." },
      { name: "Huawei", href: BRAND.huawei, text: "Gigabit PoE switches with 10G uplinks." },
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
        q: "I resell network equipment in Tanzania. Can I order in quantity?",
        a: "Yes. Put every brand you need on one list with the quantity beside each model, and add the city it should go to. Larger quantities are priced lower per unit. If the quantity depends on the price, give us two numbers, such as 20 and 100, and we will quote both.",
      },
      {
        q: "I am starting a hotspot or office Wi-Fi business. What should I ask for?",
        a: "Tell us how many sites you plan, how many people will be online at each one at the busiest hour, and whether the internet line is already in. From that we quote a router, a PoE switch and access points as one set. If you also need a server, say what it will run.",
      },
      {
        q: "Can you quote a tender list line by line?",
        a: "Yes. Send the full list with quantities, and leave in the items you can't find on our site. We will tell you which lines we can supply. Mark any line that asks for installation, and list the documents the tender wants from the supplier.",
      },
      {
        q: "Which Omada controller do I need for a hotel?",
        a: "The OC200 is recommended for about 25 devices, which suits most single properties. Larger sites and hotel groups should look at the OC300 or OC400.",
      },
      {
        q: "Where can I buy Grandstream and Ruijie Reyee in Tanzania?",
        a: "From HamtoS, by quotation. Both can go on one request with Omada or UniFi if you want to compare the cost of each.",
      },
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
        a: "Yes. UniFi, Omada, Grandstream and Ruijie Reyee access points are on this page, indoor and outdoor. Ask for a quotation with the model or the number of rooms.",
      },
    ],
    sections: [
      {
        title: "Access points",
        tab: "Access points",
        cats: ["wireless/access-points"],
        text: [
          "Omada and UniFi side by side, along with Grandstream and Ruijie Reyee. There are ceiling units for rooms and lobbies, and weatherproof ones for pools, gardens and beach bars.",
          "Send us a floor plan or a room count and we will suggest how many you need.",
        ],
        checks: [
          ["Salt and sun", "Outdoor units near the coast should be rated for it. Ask us for the IP rating before you order."],
          ["Guest login", "Both Omada and UniFi can show a login page to guests."],
          ["Mounting", "Check that the box includes the bracket for your ceiling type."],
        ],
        links: [
          ["See all access points", "/category/wireless/access-points"],
        ],
        picks: [
          "/brand/ubiquiti/u7-pro",
          "/brand/tp-link/eap225-outdoor",
          "/brand/ubiquiti/u6-mesh",
        ],
      },
      {
        title: "Controllers and gateways",
        tab: "Controllers and gateways",
        cats: ["wireless/controllers", "routers-firewalls/gateways"],
        text: [
          "This is the part that lets one person look after every access point. Omada uses a small controller such as the OC200, OC300 or OC400. UniFi builds it into the gateway.",
        ],
        checks: [
          ["Number of devices", "The OC300 is listed for up to 700 devices. Count switches as well as access points."],
          ["Remote sites", "One controller can look after several lodges or branches if each has internet."],
        ],
        links: [
          ["See all controllers", "/category/wireless/controllers"],
          ["Gateways", "/category/routers-firewalls/gateways"],
        ],
        picks: [
          "/product/tplink-oc400-omada-hardware-controller",
          "/brand/ubiquiti/udm-se",
          "/brand/tp-link/oc200",
        ],
      },
      {
        title: "PoE switches",
        tab: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "One PoE port for each access point, plus a few for cameras. A lodge with separate buildings is better off with a small switch in each than one large switch and long cable runs.",
        ],
        checks: [
          ["Same brand as the Wi-Fi", "Then the switch ports show up on the same dashboard."],
          ["2.5G ports", "Worth having for newer Wi-Fi 6 and Wi-Fi 7 access points."],
          ["Places without a socket", "The TP-Link SG2005P-PD takes its own power over the network cable and passes it on to four devices."],
        ],
        links: [
          ["See all PoE switches", "/category/network-switches/poe-switches"],
        ],
        picks: [
          "/product/ubiquiti-usw-48-poe-unifi-switch-48-poe",
          "/product/tplink-sg2005p-pd-omada-5-port-gigabit-smart-switch-with-1-port-poe-in-and-4-port-poe-out",
          "/product/ubiquiti-usw-pro-8-poe-port-managed-layer-3-gigabit-poe-switch",
        ],
      },
      {
        title: "Managed switches",
        tab: "Managed switches",
        cats: ["network-switches/managed-switches"],
        text: [
          "Keep guest Wi-Fi, staff computers, cameras and the booking system on separate networks that share the same cables. The switches here do that, and most can be checked from outside the building.",
        ],
        checks: [
          ["VLAN plan", "List the groups you want kept apart. Three or four is normal for a hotel."],
          ["Fibre ports", "You will want at least two if buildings are more than 100 metres apart."],
        ],
        links: [
          ["See all managed switches", "/category/network-switches/managed-switches"],
          ["Smart switches", "/category/network-switches/smart-switches"],
        ],
        picks: [
          "/product/ubiquiti-switch-24-usw-24-standard-24",
          "/product/tplink-tl-sg3452x-jetstream-48-port-gigabit-l2-managed-switch",
          "/product/mikrotik-css326-24g-2srm-24-port-gigabit-ethernet-switch",
        ],
      },
      {
        title: "Routers",
        tab: "Routers",
        cats: ["routers-firewalls/routers"],
        text: [
          "MikroTik for internet providers and anyone who needs fine control, Omada VPN routers for offices that already use Omada, and Ruijie Reyee routers with PoE for small sites.",
        ],
        checks: [
          ["Two providers", "Outside the main towns a second line is good insurance. Pick a router that fails over by itself."],
          ["Head office link", "Tell us if the sites need a VPN between them."],
        ],
        links: [
          ["See all routers", "/category/routers-firewalls/routers"],
        ],
        picks: [
          "/product/mikrotik-ccr2004-16g-2s-cloud-core-router",
          "/brand/tp-link/er605",
          "/brand/ruijie-reyee/rg-eg210g-p-v3",
        ],
      },
      {
        title: "PoE injectors and power",
        tab: "PoE injectors",
        cats: ["networking-accessories/poe-injectors-power"],
        text: [
          "Useful for the one access point that is nowhere near the switch: the gate, the jetty, the staff quarters. Plug the injector in where there is a socket and run a single cable from there.",
        ],
        checks: [
          ["Indoor or outdoor", "Most injectors belong indoors. The Ubiquiti INS-3AF-O-G is made for outdoor use."],
          ["Match the device", "Older outdoor radios may need 24 V passive power, not standard PoE."],
        ],
        links: [
          ["See all injectors and power supplies", "/category/networking-accessories/poe-injectors-power"],
        ],
        picks: [
          "/product/tplink-tl-poe170s-poe-injector",
          "/brand/ubiquiti/u-poe-plus",
          "/product/ubiquiti-poe-24-12w-g-poe-injector-24vdc-12w-gigabit",
        ],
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
  },
  {
    slug: "uganda",
    country: "Uganda",
    code: "UG",
    metaTitle: "Networking Equipment Supplier in Uganda | UniFi, Routers",
    metaDescription:
      "Buy UniFi, TP-Link Omada, Ruijie Reyee and Grandstream in Uganda. Router and network switch prices by quotation, delivery in 2–6 business days.",
    h1: "Networking Equipment Supplier for Uganda",
    primaryKeyword: "networking equipment supplier uganda",
    secondaryKeywords: ["unifi uganda", "router price in uganda", "network switch price in uganda", "mikrotik uganda", "poe switch uganda"],
    lead:
      "UniFi gateways and Wi-Fi, TP-Link Omada switches, Ruijie Reyee and Grandstream phones for businesses, schools and internet providers in Uganda, delivered in 2–6 business days.",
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
    otherBrands: [
      { name: "MikroTik", href: BRAND.mikrotik, text: "Cloud Core Routers and RouterBOARD units for ISPs and multi-site routing." },
      { name: "D-Link", href: BRAND.dlink, text: "Unmanaged, smart and stackable switches." },
      { name: "Huawei", href: BRAND.huawei, text: "Switches and firewalls for head offices." },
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
        q: "How do I get a UniFi price in Uganda?",
        a: "Choose the gateway, switch and access points on this page, add them to your quote list and send it. Include the number of sites and we will price them together.",
      },
      {
        q: "Do you supply Ruijie Reyee and Grandstream in Uganda?",
        a: "Yes. Models from both brands are on this page with their specifications, and anything else in either range can be quoted on request.",
      },
      {
        q: "Do you supply UniFi equipment to Uganda?",
        a: "Yes. UniFi gateways, switches and access points are listed on our site, and all of them are priced by quotation. Delivery to Uganda takes 2–6 business days.",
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
    sections: [
      {
        title: "Gateways",
        tab: "Gateways",
        cats: ["routers-firewalls/gateways"],
        text: [
          "For most UniFi projects this is the first box to choose. The Cloud Gateway Ultra suits a small office, the Dream Machine Pro and SE fit in a rack, and the Pro Max is for busier sites.",
        ],
        checks: [
          ["What you own already", "If there is a UniFi controller running, a gateway without one may be enough."],
          ["Internet speed", "Compare it with the gateway's figure with threat protection switched on."],
          ["Cameras", "Some Dream Machine models take a hard disk and can record UniFi cameras."],
        ],
        links: [
          ["See all gateways", "/category/routers-firewalls/gateways"],
          ["Firewalls", "/category/routers-firewalls/firewalls"],
        ],
        picks: [
          "/product/ubiquiti-udm-pro-max-cloud-gateway-dream-machine-pro-max-2-performance",
          "/brand/ubiquiti/ucg-ultra",
          "/product/ubiquiti-uxg-pro-next-generation-gateway-pro",
        ],
      },
      {
        title: "Routers",
        tab: "Routers",
        cats: ["routers-firewalls/routers"],
        text: [
          "Twelve MikroTik models sit alongside Ubiquiti EdgeRouter and UISP routers. Providers usually look at the Cloud Core range, while a branch office or school can run well on a small RouterBOARD.",
        ],
        checks: [
          ["Subscribers or users", "Send the number and the uplink speed. Those two decide the model."],
          ["Fibre handover", "Check for SFP or SFP+ ports if your upstream arrives on fibre."],
          ["Configuration", "MikroTik gives you every setting, so plan for someone who knows RouterOS."],
        ],
        links: [
          ["See all routers", "/category/routers-firewalls/routers"],
        ],
        picks: [
          "/product/mikrotik-ccr1036-12g-4s-cloud-core-router",
          "/product/ubiquiti-uisp-router-uisp-r",
          "/product/mikrotik-rb750r2-5-port-router",
        ],
      },
      {
        title: "PoE switches",
        tab: "PoE switches",
        cats: ["network-switches/poe-switches"],
        text: [
          "Power for access points, cameras and radios from one place, which makes a mast, a field office or a school block much simpler to wire. We have UniFi, Omada, D-Link, Grandstream and Hikvision models.",
        ],
        checks: [
          ["Radios", "Some wireless radios want 24 V passive PoE. A standard PoE switch will not run them."],
          ["Backup power", "One UPS on the switch keeps every device on it running."],
        ],
        links: [
          ["See all PoE switches", "/category/network-switches/poe-switches"],
          ["PoE injectors", "/category/networking-accessories/poe-injectors-power"],
        ],
        picks: [
          "/product/ubiquiti-usw-pro-48-poe-unifi-switch-pro-48-poe",
          "/product/ubiquiti-usw-ultra-60w-poe-switch-60w",
          "/product/tplink-tl-sg2210mp-jetstream-10-port-gigabit-smart-switch-with-8-port-poe",
        ],
      },
      {
        title: "Access points",
        tab: "Access points",
        cats: ["wireless/access-points"],
        text: [
          "UniFi U6 and U7 models for people who want one dashboard with their gateway, and Omada, Grandstream and Ruijie Reyee for those who don't.",
        ],
        checks: [
          ["Adding to a UniFi site", "New UniFi access points join the controller you already have."],
          ["Outdoor coverage", "School yards and hotel gardens need the outdoor versions, such as the U7-Outdoor."],
        ],
        links: [
          ["See all access points", "/category/wireless/access-points"],
        ],
        picks: [
          "/brand/ubiquiti/u7-pro-max",
          "/brand/ubiquiti/u7-outdoor",
          "/brand/ubiquiti/u6-plus",
        ],
      },
      {
        title: "Network switches",
        tab: "Network switches",
        cats: ["network-switches/managed-switches", "network-switches/cloud-router-switches"],
        text: [
          "MikroTik Cloud Router Switches run the same RouterOS as MikroTik routers, so an ISP team has one system to learn. For an office with a UniFi gateway, the UniFi Standard and Pro switches are the natural match.",
        ],
        checks: [
          ["Copper or SFP", "Several MikroTik models are mostly SFP ports. Check the port list before you order."],
          ["Role", "Access switches need many ports. The one in the middle needs fast ones."],
        ],
        links: [
          ["See managed switches", "/category/network-switches/managed-switches"],
          ["MikroTik Cloud Router Switches", "/category/network-switches/cloud-router-switches"],
          ["All switches", "/category/network-switches"],
        ],
        picks: [
          "/product/mikrotik-crs354-48g-4s2qrm-48-port-switch",
          "/product/ubiquiti-usw-pro-24-unifi-switch-pro-24",
          "/product/mikrotik-crs326-24g-2srm-cloud-router-switch",
        ],
      },
      {
        title: "10G and fibre",
        tab: "10G and fibre",
        cats: ["network-switches/core-aggregation-switches", "networking-accessories/sfp-modules"],
        text: [
          "The middle of the network, where the other switches meet. An aggregation switch with SFP+ ports, plus the modules and direct-attach cables that connect it.",
        ],
        checks: [
          ["Same rack", "A direct-attach cable is the simple way to join two switches side by side."],
          ["Between buildings", "Use fibre modules at both ends, matched to the cable and the distance."],
        ],
        links: [
          ["See core and 10G switches", "/category/network-switches/core-aggregation-switches"],
          ["SFP modules and cables", "/category/networking-accessories/sfp-modules"],
        ],
        picks: [
          "/product/ubiquiti-usw-aggregation-unifi-switch-aggregation",
          "/brand/ubiquiti/uacc-dac-sfp10",
          "/brand/ubiquiti/uacc-om-mm-10g-d",
        ],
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
  },
]

export const getCountryPage = (slug: string) => COUNTRY_PAGES.find((c) => c.slug === slug)
