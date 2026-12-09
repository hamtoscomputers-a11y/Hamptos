/**
 * Phase 2 product copy, kept in the frontend because the ERP fields are not
 * writable from here. One entry per ERP product id. Every fact comes from the
 * manufacturer's own page listed in `source` (checked on the date in
 * `checked`); nothing is taken from the ERP spec table, which was found to be
 * wrong for several products (e.g. #157 OC400, #287 EFG).
 *
 * Rules (HamtoS brief, 9 Dec 2026): no country names in product names or H1s,
 * no invented specs, warranty or delivery promises, no keyword stuffing.
 * Products without an entry keep the ERP copy.
 */

export interface ProductFaq {
  q: string
  a: string
}

export interface ProductContent {
  /** Manufacturer model number as the manufacturer writes it today. */
  model: string
  /** Brand as the manufacturer writes it (the ERP has "Tplink", "UBIQUITI"…). */
  brand: "TP-Link" | "Ubiquiti" | "D-Link" | "Grandstream" | "Ruijie"
  /** ERP brand id, for the brand-page link. */
  brandId: number
  /** <title>, 50–60 characters, brand + model + primary keyword. */
  metaTitle: string
  /** Meta description, 140–160 characters. */
  metaDescription: string
  h1: string
  primaryKeyword: string
  secondaryKeywords: string[]
  /** Product introduction: one short paragraph. */
  intro: string
  /** Product overview: one or two paragraphs. */
  overview: string[]
  keyFeatures: string[]
  /** Official specifications, label then value. */
  specs: [string, string][]
  benefits: string[]
  useCases: string[]
  compatibility: string
  whyChoose: string
  faq: ProductFaq[]
  /** Related HamtoS product slugs for internal links (label, slug). */
  related: [string, string][]
  source: string
  checked: string
}

/**
 * Brands HamtoS may describe itself as an authorized partner for. Ikshama
 * confirmed on 9 Dec 2026 that HamtoS is an authorized partner for all the
 * brands it sells; the line is shown only for brands listed here.
 */
export const AUTHORIZED_BRANDS = new Set<string>([
  "TP-Link", "Ubiquiti", "D-Link", "Grandstream", "Ruijie", "Huawei", "MikroTik", "Hikvision", "Dahua",
])

export const COUNTRIES_SERVED = "Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda"

const UNIFI_COMPAT =
  "Managed from the UniFi Network application (on a UniFi Cloud Gateway, UniFi OS Server or self-hosted). Works with any IEEE 802.3af/at PoE device such as access points, IP cameras and VoIP phones."

export const PRODUCT_CONTENT: Record<number, ProductContent> = {
  244: {
    model: "USW-Lite-16-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Switch Lite 16 PoE (USW-Lite-16-PoE)",
    metaDescription:
      "UniFi Switch Lite 16 PoE: 16 Gigabit ports, 8 PoE+ ports with a 45W budget, fanless and wall-mountable. Request a quotation from HamtoS for your project.",
    h1: "Ubiquiti UniFi Switch Lite 16 PoE (USW-Lite-16-PoE)",
    primaryKeyword: "unifi switch lite 16 poe",
    secondaryKeywords: ["usw-lite-16-poe", "16 port poe switch", "unifi poe switch", "fanless gigabit switch"],
    intro:
      "The UniFi Switch Lite 16 PoE is a 16-port Gigabit Layer 2 switch from Ubiquiti with eight PoE+ ports and a silent, fanless design.",
    overview: [
      "It suits small offices, shops and classrooms that need to power a handful of access points, cameras or IP phones from one compact switch. Eight of the sixteen RJ45 ports deliver PoE+ from a 45W shared budget, and the internal power supply means there is no external brick to lose.",
      "The switch is adopted and configured in the UniFi Network application together with UniFi gateways and access points, so VLANs, port profiles and monitoring are handled from one dashboard.",
    ],
    keyFeatures: [
      "16 × Gigabit RJ45 ports, 8 of them PoE+",
      "45W total PoE budget, up to 32W on a single PoE+ port",
      "Fanless cooling for silent operation",
      "Desktop or wall mounting",
      "32 Gbps switching capacity, 24 Mpps forwarding rate",
      "Layer 2 features including LACP, STP/RSTP, IGMP snooping, 802.1X, port isolation and voice VLAN",
    ],
    specs: [
      ["Ports", "16 × 1 GbE RJ45 (8 × PoE+)"],
      ["Total PoE availability", "45W"],
      ["Max. PoE per port", "PoE+, 32W"],
      ["Switching capacity", "32 Gbps"],
      ["Non-blocking throughput", "16 Gbps"],
      ["Forwarding rate", "24 Mpps"],
      ["VLANs / MAC table", "1,000 / 8,000"],
      ["Power supply", "Internal AC/DC, 60W; 100–240V AC, 50/60 Hz"],
      ["Max. power consumption", "15W without PoE, 60W with PoE output"],
      ["Dimensions", "192 × 185 × 44 mm"],
      ["Weight", "1.2 kg"],
      ["Operating temperature", "-15 to 40 °C"],
      ["Management", "UniFi Network 7.2.94 and later"],
    ],
    benefits: [
      "Powers up to eight PoE devices without separate injectors",
      "No fan noise, so it can sit in an office or classroom",
      "One management view with the rest of a UniFi network",
    ],
    useCases: [
      "Small offices with UniFi access points and IP phones",
      "Retail stores powering cameras and Wi-Fi",
      "Schools and training rooms",
      "Branch sites managed remotely by an IT provider",
    ],
    compatibility: UNIFI_COMPAT,
    whyChoose:
      "Choose the Switch Lite 16 PoE when you need more than eight ports but only a modest PoE load. For higher PoE budgets or 10G uplinks, look at the UniFi Pro 24 PoE.",
    faq: [
      { q: "How many PoE ports does the USW-Lite-16-PoE have?", a: "Eight of its sixteen Gigabit ports support PoE+, sharing a total budget of 45W." },
      { q: "Does the UniFi Switch Lite 16 PoE have a fan?", a: "No. Ubiquiti designed it with fanless cooling, so it runs silently." },
      { q: "Is the USW-Lite-16-PoE a Layer 3 switch?", a: "No. It is a Layer 2 switch; routing between VLANs is done by your UniFi gateway." },
      { q: "Can it be mounted on a wall?", a: "Yes. Ubiquiti lists both desktop and wall mounting for this model." },
      { q: "How do I get a price for the USW-Lite-16-PoE?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Switch Lite 8 PoE", "ubiquiti-usw-lite-8-poe-unifi-switch-lite-8-poe"],
      ["UniFi Switch Pro 24 PoE", "ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-lite-16-poe",
    checked: "2026-12-09",
  },
  262: {
    model: "USW-Lite-8-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Switch Lite 8 PoE (USW-Lite-8-PoE)",
    metaDescription:
      "UniFi Switch Lite 8 PoE: 8-port Gigabit Layer 2 switch with 4 PoE+ ports, 52W PoE budget and fanless design. Request a quotation from HamtoS today.",
    h1: "Ubiquiti UniFi Switch Lite 8 PoE (USW-Lite-8-PoE)",
    primaryKeyword: "unifi switch lite 8 poe",
    secondaryKeywords: ["usw-lite-8-poe", "8 port poe switch", "unifi 8 port switch", "small poe switch"],
    intro:
      "The UniFi Switch Lite 8 PoE is a compact 8-port Gigabit Layer 2 switch with four PoE+ ports, built for small UniFi deployments.",
    overview: [
      "Four PoE+ ports share a 52W budget from the included 60W power adapter, enough for several access points or cameras. The switch is fanless and small enough for a desk, shelf or wall.",
      "Like other UniFi switches it is managed from the UniFi Network application, which handles VLANs, port settings and monitoring alongside UniFi gateways and access points.",
    ],
    keyFeatures: [
      "8 × Gigabit RJ45 ports, 4 of them PoE+",
      "52W total PoE availability with the included 60W adapter",
      "Fanless, silent operation",
      "Desktop or wall mounting",
      "16 Gbps switching capacity, 12 Mpps forwarding rate",
      "Layer 2 features including LACP, STP/RSTP, IGMP snooping, 802.1X and voice VLAN",
    ],
    specs: [
      ["Ports", "8 × 1 GbE RJ45 (4 × PoE+)"],
      ["Total PoE availability", "52W"],
      ["Max. PoE per port", "PoE+, 30W"],
      ["Switching capacity", "16 Gbps"],
      ["Forwarding rate", "12 Mpps"],
      ["VLANs / MAC table", "1,000 / 8,000"],
      ["Power", "External 60W AC/DC adapter (included), 50–57V DC input"],
      ["Max. power consumption", "8W without PoE, 60W with PoE output"],
      ["Dimensions", "99.6 × 163.7 × 31.7 mm"],
      ["Weight", "295 g"],
      ["Operating temperature", "-15 to 40 °C"],
      ["Management", "UniFi Network 7.2.94 and later"],
    ],
    benefits: [
      "Powers up to four PoE devices from one small switch",
      "Silent, so it can sit on a desk or in a meeting room",
      "Same management as the rest of a UniFi network",
    ],
    useCases: [
      "Home offices and small offices",
      "Meeting rooms and reception desks",
      "Extending a UniFi network to a remote room",
      "Small camera or access point clusters",
    ],
    compatibility: UNIFI_COMPAT,
    whyChoose:
      "It is the simplest way to add four powered ports to a UniFi network. If you need more ports, see the UniFi Switch Lite 16 PoE.",
    faq: [
      { q: "What is the PoE budget of the USW-Lite-8-PoE?", a: "52W in total across its four PoE+ ports, using the included 60W power adapter." },
      { q: "Is a power adapter included?", a: "Yes. Ubiquiti lists an external 60W AC/DC adapter as included." },
      { q: "Can the four non-PoE ports power devices?", a: "No. Only four of the eight ports supply PoE+." },
      { q: "Does it need a UniFi controller?", a: "It is designed to be managed from the UniFi Network application, which runs on a UniFi gateway or a self-hosted server." },
      { q: "How can I order the USW-Lite-8-PoE?", a: "Request a quote on this page and HamtoS will confirm pricing and availability." },
    ],
    related: [
      ["UniFi Switch Lite 16 PoE", "ubiquiti-usw-lite-16-poe-switch-lite-16-poe"],
      ["UniFi Switch Pro 24 PoE", "ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-lite-8-poe",
    checked: "2026-12-09",
  },
  278: {
    model: "USW-Pro-24-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Switch Pro 24 PoE (USW-Pro-24-PoE)",
    metaDescription:
      "UniFi Pro 24 PoE: 24-port Layer 3 switch with 16 PoE+, 8 PoE++ ports, 400W budget and 2 × 10G SFP+ uplinks. Request a quotation from HamtoS.",
    h1: "Ubiquiti UniFi Switch Pro 24 PoE (USW-Pro-24-PoE)",
    primaryKeyword: "unifi pro 24 poe",
    secondaryKeywords: ["usw-pro-24-poe", "24 port poe switch", "layer 3 poe switch", "unifi switch pro"],
    intro:
      "The UniFi Switch Pro 24 PoE is a 1U rack-mount Layer 3 switch with 24 Gigabit ports, high-power PoE++ and two 10G SFP+ uplinks.",
    overview: [
      "Sixteen ports deliver PoE+ and eight deliver PoE++ (up to 60W), drawing on a 400W total budget, so it can power Wi-Fi 6/7 access points, PTZ cameras and other demanding devices. Two 10G SFP+ ports connect it to a core switch or gateway.",
      "Layer 3 features such as inter-VLAN routing, static routes and a DHCP server keep local traffic on the switch. A 1.3-inch touchscreen shows status at the rack, and a DC input accepts backup power from a UniFi redundant power system.",
    ],
    keyFeatures: [
      "24 × Gigabit RJ45: 16 PoE+, 8 PoE++ (up to 60W per port)",
      "400W total PoE availability",
      "2 × 10G SFP+ uplinks",
      "Layer 3: inter-VLAN routing, static routing, DHCP server and relay",
      "88 Gbps switching capacity, 65 Mpps forwarding rate",
      "1.3\" touchscreen and DC power backup input",
    ],
    specs: [
      ["Ports", "24 × 1 GbE RJ45 (16 × PoE+, 8 × PoE++), 2 × 10G SFP+"],
      ["Total PoE availability", "400W"],
      ["Max. PoE per port", "PoE 15.4W, PoE+ 30W, PoE++ 60W"],
      ["Switching capacity", "88 Gbps"],
      ["Forwarding rate", "65 Mpps"],
      ["Layer 3", "Inter-VLAN routing, static routing, DHCP server/relay"],
      ["MAC table / packet buffer", "16,000 / 2 MB"],
      ["Power supply", "Internal 450W; 100–240V AC; USP RPS DC input"],
      ["Form factor", "1U rack mount, 442 × 285 × 44 mm"],
      ["Weight", "4.3 kg (without brackets)"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Management", "UniFi Network 5.10.5 and later"],
    ],
    benefits: [
      "Enough PoE for a floor of access points and cameras",
      "10G uplinks avoid a bottleneck to the core",
      "Local routing reduces load on the gateway",
    ],
    useCases: [
      "Office floors and campus buildings",
      "Hotels and hospitality Wi-Fi",
      "IP camera networks needing PoE++",
      "Pro AV networks (Ubiquiti lists Dante, Q-SYS and NDI profiles)",
    ],
    compatibility: UNIFI_COMPAT + " The SFP+ ports accept 10G and 1G SFP modules and direct attach cables.",
    whyChoose:
      "It combines a large PoE budget, PoE++ and 10G uplinks in one rack unit. For 2.5G access ports, compare the UniFi Pro Max 24 PoE.",
    faq: [
      { q: "How much PoE power does the USW-Pro-24-PoE provide?", a: "400W in total, with eight ports able to deliver PoE++ at up to 60W." },
      { q: "Is the UniFi Pro 24 PoE a Layer 3 switch?", a: "Yes. It supports inter-VLAN routing, static routing and a DHCP server for local networks." },
      { q: "What uplinks does it have?", a: "Two 10G SFP+ ports that also run at 1G." },
      { q: "Can it use backup power?", a: "Yes. Besides its internal 450W supply it has a DC input for a UniFi redundant power system." },
      { q: "How do I get a quotation?", a: "Use Request a Quote on this page; HamtoS will reply with pricing, availability and lead time." },
    ],
    related: [
      ["UniFi Switch Pro Max 24 PoE", "ubiquiti-usw-pro-max-24-poe-400w-24-port-layer-3-etherlighting-switch"],
      ["UniFi Enterprise Fortress Gateway", "ubiquiti-efg-unifi-enterprise-fortress-gateway"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-pro-24-poe",
    checked: "2026-12-09",
  },
  260: {
    model: "USW-Pro-Max-24-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Pro Max 24 PoE Switch (USW-Pro-Max-24-PoE)",
    metaDescription:
      "UniFi Pro Max 24 PoE: Layer 3 Etherlighting switch with 8 × 2.5GbE PoE++, 16 × GbE, 2 × 10G SFP+ and a 400W PoE budget. Request a quote from HamtoS.",
    h1: "Ubiquiti UniFi Pro Max 24 PoE Switch (USW-Pro-Max-24-PoE)",
    primaryKeyword: "unifi pro max 24 poe",
    secondaryKeywords: ["usw-pro-max-24-poe", "2.5g poe switch", "etherlighting switch", "layer 3 poe switch"],
    intro:
      "The UniFi Pro Max 24 PoE is a Layer 3 Etherlighting switch that mixes eight 2.5 GbE PoE++ ports with sixteen Gigabit ports and two 10G SFP+ uplinks.",
    overview: [
      "The 2.5 GbE PoE++ ports are made for Wi-Fi 6E and Wi-Fi 7 access points that need more than 1 Gbps and more power. All 24 copper ports support PoE, with a total budget of 400W.",
      "Etherlighting lights each port to show VLAN and link status, which speeds up patching and troubleshooting. Layer 3 routing, a 1.3-inch touchscreen and a DC backup input complete the package.",
    ],
    keyFeatures: [
      "8 × 2.5 GbE RJ45, all PoE++",
      "16 × 1 GbE RJ45: 8 PoE+, 8 PoE++",
      "2 × 10G SFP+ uplinks",
      "400W total PoE availability, up to 60W per PoE++ port",
      "Etherlighting port status lighting",
      "Layer 3: inter-VLAN routing, up to 256 static routes, DHCP server/relay",
    ],
    specs: [
      ["Ports", "8 × 2.5 GbE PoE++, 16 × 1 GbE (8 PoE+, 8 PoE++), 2 × 10G SFP+"],
      ["Total PoE availability", "400W"],
      ["Max. PoE per port", "PoE+ 32W, PoE++ 60W"],
      ["Switching capacity", "112 Gbps"],
      ["Forwarding rate", "83 Mpps"],
      ["IPv4 static routes", "256"],
      ["MAC table", "16,000"],
      ["Power supply", "Internal 550W; 100–240V AC; USP RPS DC input"],
      ["Form factor", "1U rack mount, 442 × 325 × 44 mm"],
      ["Weight", "5.1 kg (without brackets)"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Management", "UniFi Network 8.0.24 and later"],
    ],
    benefits: [
      "2.5G ports let new access points reach their full speed",
      "Every copper port can power a device",
      "Port lighting makes cabling changes faster and safer",
    ],
    useCases: [
      "Wi-Fi 6E and Wi-Fi 7 rollouts",
      "Offices refreshing their access layer",
      "High-density venues and campuses",
      "Pro AV and camera networks",
    ],
    compatibility: UNIFI_COMPAT + " 2.5 GbE ports also run at 1G, 100M and 10M.",
    whyChoose:
      "Pick the Pro Max 24 PoE when your access points need 2.5G links; if 1G access is enough, the UniFi Pro 24 PoE costs less.",
    faq: [
      { q: "How many 2.5G ports does the USW-Pro-Max-24-PoE have?", a: "Eight 2.5 GbE ports, all with PoE++." },
      { q: "What is the total PoE budget?", a: "400W shared across all 24 copper ports." },
      { q: "What is Etherlighting?", a: "Ubiquiti's port lighting, which shows link and VLAN status at each port so cabling is easier to trace." },
      { q: "Does it route between VLANs?", a: "Yes. It is a Layer 3 switch with inter-VLAN routing, static routing and DHCP." },
      { q: "Can HamtoS quote for several units?", a: "Yes. Request a quote with the quantity you need and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Switch Pro 24 PoE", "ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe"],
      ["UniFi Enterprise Fortress Gateway", "ubiquiti-efg-unifi-enterprise-fortress-gateway"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-pro-max-24-poe",
    checked: "2026-12-09",
  },
  287: {
    model: "EFG",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Enterprise Fortress Gateway (EFG) Firewall",
    metaDescription:
      "UniFi EFG enterprise gateway: 25G SFP28 and 10G SFP+ ports, 12.5 Gbps IDS/IPS, 5,000+ clients and dual hot-swap PSUs. Request a quotation from HamtoS.",
    h1: "Ubiquiti UniFi Enterprise Fortress Gateway (EFG)",
    primaryKeyword: "unifi enterprise fortress gateway",
    secondaryKeywords: ["ubiquiti efg", "unifi enterprise firewall", "unifi gateway", "enterprise firewall"],
    intro:
      "The UniFi Enterprise Fortress Gateway (EFG) is Ubiquiti's 1U enterprise firewall and gateway for large UniFi networks.",
    overview: [
      "It routes and inspects traffic at up to 12.5 Gbps with IDS/IPS enabled, handles 10 million concurrent sessions, and manages more than 500 UniFi devices and 5,000 connected clients from the built-in UniFi Network application.",
      "Two hot-swappable power supplies and Shadow Mode (VRRP) gateway failover protect uptime. 25G SFP28, 10G SFP+ and 2.5 GbE ports give flexible WAN and LAN options, with up to five WAN connections.",
    ],
    keyFeatures: [
      "2 × 25G SFP28, 2 × 10G SFP+, 2 × 2.5 GbE RJ45",
      "12.5 Gbps IDS/IPS throughput",
      "Up to 5 WAN ports with load balancing",
      "Manages 500+ UniFi devices and 5,000+ clients",
      "Application-aware firewall, SSL inspection, content filtering",
      "Site-to-site and remote VPN: Site Magic, IPsec, WireGuard, OpenVPN",
      "OSPF and BGP dynamic routing",
      "2 × hot-swappable 150W power supplies",
    ],
    specs: [
      ["Ports", "2 × 25G SFP28, 2 × 10G SFP+, 2 × 2.5 GbE RJ45"],
      ["IDS/IPS throughput", "12.5 Gbps"],
      ["Concurrent sessions", "10 million"],
      ["New sessions per second", "71,000"],
      ["Managed UniFi devices / clients", "500+ / 5,000+"],
      ["Max. WAN ports", "5"],
      ["Processor", "18-core ARM v8.2, 2 GHz"],
      ["Power supply", "2 × hot-swappable 150W CRPS, 100–240V AC"],
      ["Max. power consumption", "82W"],
      ["Form factor", "1U rack mount, 1.3\" touchscreen"],
      ["Weight", "6.5 kg"],
      ["Operating temperature", "0 to 40 °C"],
    ],
    benefits: [
      "One appliance for routing, security and UniFi management",
      "Redundant power and gateway failover for high availability",
      "No licence needed for SD-WAN between UniFi sites",
    ],
    useCases: [
      "Head offices and large campuses",
      "Multi-site businesses linking branches over VPN",
      "Data rooms needing 25G uplinks",
      "Organisations replacing separate firewall and controller hardware",
    ],
    compatibility:
      "Runs the UniFi Network application and adopts UniFi switches and access points. SFP28 ports accept 25G, 10G and 1G modules; SFP+ ports accept 10G and 1G modules. Optional CyberSecure Enterprise adds threat signatures (subscription).",
    whyChoose:
      "The EFG suits sites that have outgrown a cloud gateway and need high IPS throughput, redundancy and 25G ports in one UniFi device.",
    faq: [
      { q: "What is the IDS/IPS throughput of the UniFi EFG?", a: "Ubiquiti specifies 12.5 Gbps with IDS/IPS enabled." },
      { q: "How many devices can the EFG manage?", a: "More than 500 UniFi devices and 5,000 simultaneous clients." },
      { q: "Does the EFG have redundant power?", a: "Yes. It has two hot-swappable 150W power supplies and supports Shadow Mode gateway failover." },
      { q: "Which VPN types are supported?", a: "Site Magic, IPsec and OpenVPN for site-to-site; WireGuard, OpenVPN, L2TP and Teleport for remote users." },
      { q: "How do I request pricing for the EFG?", a: "Click Request a Quote on this page and HamtoS will respond with pricing and availability." },
    ],
    related: [
      ["UniFi Switch Pro Max 24 PoE", "ubiquiti-usw-pro-max-24-poe-400w-24-port-layer-3-etherlighting-switch"],
      ["UniFi Switch Pro 24 PoE", "ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe"],
    ],
    source: "https://techspecs.ui.com/unifi/cloud-gateways/efg",
    checked: "2026-12-09",
  },
  84: {
    model: "SG3428MP",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada SG3428MP 24-Port PoE+ Managed Switch",
    metaDescription:
      "TP-Link Omada SG3428MP: 24 Gigabit PoE+ ports, 384W PoE budget, 4 SFP slots and L2+ management with Omada SDN. Request a quotation from HamtoS.",
    h1: "TP-Link Omada SG3428MP 28-Port Gigabit L2+ Managed Switch with 24-Port PoE+",
    primaryKeyword: "tp-link sg3428mp",
    secondaryKeywords: ["omada poe switch", "24 port poe managed switch", "tl-sg3428mp", "omada switch"],
    intro:
      "The TP-Link Omada SG3428MP is a 28-port Gigabit managed switch with 24 PoE+ ports and a 384W power budget, part of the Omada business networking range.",
    overview: [
      "It powers up to 24 IEEE 802.3af/at devices at up to 30W per port, with four Gigabit SFP slots for fibre uplinks. Fast PoE and Perpetual PoE keep devices powered through switch reboots.",
      "The switch can be managed on its own or centrally through an Omada hardware, cloud-based or software controller, with zero-touch provisioning when using the cloud controller. TP-Link previously sold this model as TL-SG3428MP; check the hardware version of supplied units, as specifications can differ between versions.",
    ],
    keyFeatures: [
      "24 × Gigabit RJ45 PoE+ ports (802.3at/af, up to 30W each)",
      "384W total PoE budget, Fast PoE and Perpetual PoE",
      "4 × Gigabit SFP slots",
      "RJ45 and micro-USB console ports",
      "QoS with 8 queues, IGMP snooping, 802.1Q VLAN, QinQ, voice VLAN",
      "Omada SDN centralised management and Omada app",
    ],
    specs: [
      ["Ports", "24 × 10/100/1000 Mbps RJ45 PoE+, 4 × Gigabit SFP, RJ45 + micro-USB console"],
      ["PoE", "802.3at/af, up to 30W per port, 384W budget"],
      ["Switching capacity", "56 Gbps"],
      ["Forwarding rate", "41.66 Mpps"],
      ["MAC table / buffer", "16K / 12 Mbit"],
      ["VLANs", "4K VLAN groups, MAC, protocol and private VLAN, QinQ"],
      ["Management", "Omada hardware, cloud-based or software controller; standalone"],
      ["Power", "100–240V AC, 50/60 Hz; 2 fans"],
      ["Surge protection", "±6 kV"],
      ["Dimensions", "440 × 330 × 44 mm, 1U rack mountable"],
      ["Operating temperature", "-5 to 45 °C"],
    ],
    benefits: [
      "Powers a full floor of cameras, phones or access points",
      "Central management with Omada access points and gateways",
      "Fibre uplinks for longer runs between buildings",
    ],
    useCases: [
      "IP camera systems",
      "Office VoIP and Wi-Fi deployments",
      "Hotels and schools using Omada Wi-Fi",
      "Access layer in multi-floor buildings",
    ],
    compatibility:
      "Works with any 802.3af/at powered device. Centralised management requires an Omada controller (hardware such as OC400, cloud-based, or free software controller).",
    whyChoose:
      "The SG3428MP gives a large PoE budget and full Omada management in a single rack unit, which keeps larger PoE deployments simple.",
    faq: [
      { q: "What is the PoE budget of the SG3428MP?", a: "384W across 24 PoE+ ports, with up to 30W per port." },
      { q: "Is the SG3428MP the same as the TL-SG3428MP?", a: "TP-Link now lists the model as SG3428MP in the Omada range. Specifications can vary by hardware version, so confirm the version with your quotation." },
      { q: "Do I need an Omada controller?", a: "No for basic use; the switch also works standalone. A controller is needed for centralised management, the Omada app and zero-touch provisioning." },
      { q: "Does it have fibre ports?", a: "Yes, four Gigabit SFP slots." },
      { q: "How can I buy the SG3428MP in bulk?", a: "Request a quote with the quantity you need and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["TP-Link Omada OC400 Hardware Controller", "tplink-oc400-omada-hardware-controller"],
      ["TP-Link Omada SG2428P PoE+ Switch", "tplink-tl-sg2428p-jetstream-28-port-gigabit-smart-switch-with-24-port-poe"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-access/sg3428mp/",
    checked: "2026-12-09",
  },
  95: {
    model: "SG2428P",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada SG2428P 24-Port Gigabit PoE+ Smart Switch",
    metaDescription:
      "TP-Link Omada SG2428P: 24 Gigabit PoE+ ports with a 250W budget, 4 SFP slots and Omada centralised management. Request a quotation from HamtoS today.",
    h1: "TP-Link Omada SG2428P 28-Port Gigabit Smart Switch with 24-Port PoE+",
    primaryKeyword: "tp-link sg2428p",
    secondaryKeywords: ["omada sg2428p", "24 port poe switch", "tl-sg2428p", "omada smart switch"],
    intro:
      "The TP-Link Omada SG2428P is a 28-port Gigabit smart switch with 24 PoE+ ports and a 250W PoE budget.",
    overview: [
      "It supplies up to 30W per port to 802.3af/at devices and adds four Gigabit SFP slots for fibre uplinks. Fast PoE and Perpetual PoE help keep cameras and access points running through reboots.",
      "Managed through Omada controllers, it supports automatic device discovery, batch configuration and firmware upgrades, making it a practical access switch for Omada networks. TP-Link previously sold this model as TL-SG2428P; confirm the hardware version with your quotation.",
    ],
    keyFeatures: [
      "24 × Gigabit PoE+ RJ45 ports, 250W total budget",
      "4 × Gigabit SFP slots",
      "Fast PoE and Perpetual PoE",
      "802.1Q VLAN, voice VLAN, IGMP snooping, MLD snooping",
      "Omada SDN: batch configuration and firmware upgrades",
      "Rack mountable, 440 × 220 × 44 mm",
    ],
    specs: [
      ["Ports", "24 × 10/100/1000 Mbps PoE+ RJ45, 4 × Gigabit SFP"],
      ["PoE", "802.3at/af, up to 30W per port, 250W budget"],
      ["Switching capacity", "56 Gbps"],
      ["Forwarding rate", "41.66 Mpps"],
      ["MAC table / buffer", "8K / 4.1 Mbit"],
      ["Multicast", "511 IGMP groups, IGMP and MLD snooping, MVR"],
      ["Management", "Omada hardware, cloud-based or software controller"],
      ["Power", "100–240V AC, 50/60 Hz; 2 fans"],
      ["Dimensions", "440 × 220 × 44 mm, rack mountable"],
      ["Operating temperature", "-5 to 50 °C"],
    ],
    benefits: [
      "24 powered ports at a lower budget than the SG3428MP",
      "Simple central management with Omada Wi-Fi",
      "Fibre uplinks for distant cabinets",
    ],
    useCases: [
      "Small and mid-size office networks",
      "Camera systems with moderate PoE needs",
      "Omada Wi-Fi deployments in hotels and schools",
    ],
    compatibility:
      "Works with any 802.3af/at powered device. Full features need an Omada controller (hardware, cloud-based or software).",
    whyChoose:
      "Choose the SG2428P when 250W of PoE is enough; for heavier loads or L2+ features such as QinQ, the SG3428MP gives 384W.",
    faq: [
      { q: "What is the PoE budget of the SG2428P?", a: "250W shared across its 24 PoE+ ports, up to 30W per port." },
      { q: "How does the SG2428P differ from the SG3428MP?", a: "Both have 24 PoE+ ports and 4 SFP slots; the SG3428MP has a 384W budget, a larger MAC table and more L2+ features." },
      { q: "Can it be managed from the cloud?", a: "Yes, through the Omada cloud-based controller, as well as the hardware or software controller." },
      { q: "Is the SG2428P rack mountable?", a: "Yes, mounting brackets are included in the box." },
      { q: "Where can I get a quotation?", a: "Use the Request a Quote button on this page." },
    ],
    related: [
      ["TP-Link Omada SG3428MP PoE+ Managed Switch", "tplink-tl-sg3428mp-jetstream-28-port-gigabit-l2-managed-switch-with-24-port-poe"],
      ["TP-Link Omada OC400 Hardware Controller", "tplink-oc400-omada-hardware-controller"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-access/sg2428p/",
    checked: "2026-12-09",
  },
  157: {
    model: "OC400",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada OC400 Hardware Controller for 1,300 Devices",
    metaDescription:
      "TP-Link Omada OC400 hardware controller: manage up to 1,300 Omada devices, 2 × 10G SFP+, dual power supplies, no cloud licence fees. Request a quote.",
    h1: "TP-Link Omada OC400 Hardware Controller",
    primaryKeyword: "omada oc400",
    secondaryKeywords: ["omada hardware controller", "tp-link oc400", "omada controller", "omada sdn controller"],
    intro:
      "The TP-Link Omada OC400 is a rack-mount hardware controller that manages an entire Omada network without a dedicated PC or server.",
    overview: [
      "TP-Link rates it for up to 1,000 Omada access points, 100 Omada gateways and 200 Omada switches, up to 1,300 devices in total. Cloud access through the Omada app or web UI comes without licence fees.",
      "Two 10G SFP+ ports, four Gigabit RJ45 ports and two USB 3.0 ports (for backups) are built in, and two internal power supplies provide redundancy. It is fanless for silent operation.",
    ],
    keyFeatures: [
      "Manages up to 1,000 APs, 100 gateways and 200 switches",
      "2 × 10G SFP+ and 4 × Gigabit RJ45 ports",
      "2 × USB 3.0 for backup",
      "Dual internal redundant power supplies",
      "Fanless design",
      "Free cloud access and multi-site management via Omada app",
    ],
    specs: [
      ["Interfaces", "2 × 10G SFP+, 4 × Gigabit RJ45, 2 × USB 3.0, 1 × console"],
      ["Managed devices", "Up to 1,000 APs, 100 gateways, 200 switches"],
      ["Power", "2 × internal fixed power supplies, 100–240V AC"],
      ["Management", "Omada app, web UI, cloud access, multi-site"],
      ["Dimensions", "440 × 180 × 44 mm, rackmount kit included"],
      ["Operating temperature", "0 to 40 °C"],
    ],
    benefits: [
      "No PC or server to maintain for the controller",
      "Power redundancy for a device the whole network depends on",
      "One dashboard for switches, gateways and Wi-Fi across sites",
    ],
    useCases: [
      "Hotels, campuses and large offices with many access points",
      "Managed service providers running several client sites",
      "Organisations that want on-premises control with cloud access",
    ],
    compatibility:
      "Manages Omada access points, switches and gateways. Check TP-Link's compatibility list for the controller firmware version required by each device.",
    whyChoose:
      "The OC400 is TP-Link's high-capacity hardware controller; smaller networks can use the OC200 or OC300 instead.",
    faq: [
      { q: "How many devices can the OC400 manage?", a: "Up to 1,000 Omada access points, 100 gateways and 200 switches, according to TP-Link." },
      { q: "Is there a licence fee for cloud access?", a: "TP-Link states cloud access through the Omada app is available without licence fees." },
      { q: "Does the OC400 have redundant power?", a: "Yes, it has two internal fixed power supplies." },
      { q: "Is the OC400 rack mountable?", a: "Yes. A rackmount kit is included." },
      { q: "How do I order the OC400?", a: "Request a quote on this page and HamtoS will confirm pricing and availability." },
    ],
    related: [
      ["TP-Link Omada SG3428MP PoE+ Managed Switch", "tplink-tl-sg3428mp-jetstream-28-port-gigabit-l2-managed-switch-with-24-port-poe"],
      ["TP-Link Omada SG2428P PoE+ Switch", "tplink-tl-sg2428p-jetstream-28-port-gigabit-smart-switch-with-24-port-poe"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-controller-hardware/oc400/",
    checked: "2026-12-09",
  },
  351: {
    model: "GCC6010",
    brand: "Grandstream",
    brandId: 29,
    metaTitle: "Grandstream GCC6010 All-in-One IP PBX, Firewall and Router",
    metaDescription:
      "Grandstream GCC6010 combines an IP PBX, next-generation firewall, VPN router and PoE switch in one device for small businesses. Request a quote from HamtoS.",
    h1: "Grandstream GCC6010 Convergence Device with Built-in IP PBX",
    primaryKeyword: "grandstream gcc6010",
    secondaryKeywords: ["gcc6010 ip pbx", "grandstream all in one", "ip pbx with firewall", "grandstream gcc"],
    intro:
      "The Grandstream GCC6010 is a convergence device that combines an IP PBX, a next-generation firewall, a VPN router and a network switch in one unit.",
    overview: [
      "It is part of Grandstream's GCC6010 Series (GCC6010, GCC6010W and GCC6011), designed for small organisations that want voice, networking and security from one platform. The built-in switch includes four PoE output ports and two 2.5G SFP ports.",
      "The firewall provides anti-virus, Layer 3–7 IDS/IPS, deep packet inspection and SSL detection, while the IP PBX delivers voice and video calling with collaboration features. Everything can be managed from the GDMS cloud platform, the mobile app or the local web interface.",
    ],
    keyFeatures: [
      "Built-in IP PBX for voice and video communications",
      "Next-generation firewall: anti-virus, L3–7 IDS/IPS, DPI, SSL detection",
      "VPN router with multiple WAN ports, load balancing and failover",
      "Built-in Gigabit switch with 4 PoE out ports and 2 × 2.5G SFP ports",
      "Managed via GDMS cloud, mobile app, web UI, SSH and SNMP",
      "Secure boot and unique security certificates",
    ],
    specs: [
      ["Device type", "UC + networking convergence (IP PBX, firewall, VPN router, switch)"],
      ["Series models", "GCC6010, GCC6010W (Wi-Fi 6 AP), GCC6011"],
      ["Switch", "Gigabit ports with 4 × PoE out and 2 × 2.5G SFP (GCC6010/GCC6011)"],
      ["Security", "Anti-virus, L3–7 IDS/IPS, DPI, SSL detection"],
      ["WAN", "Multiple WAN ports with load balancing and failover"],
      ["Management", "GDMS cloud, mobile app, web UI, SSH, SNMP"],
      ["Datasheet", "Full port count and PBX capacity on Grandstream's GCC6010 datasheet"],
    ],
    benefits: [
      "Replaces four separate devices, saving space and setup time",
      "Voice and data share one QoS engine for clearer calls",
      "Security and phone system managed from one interface",
    ],
    useCases: [
      "Small offices setting up phones and internet together",
      "Branch offices of larger organisations",
      "Clinics, schools and retail stores",
    ],
    compatibility:
      "Works with SIP phones and Grandstream endpoints (GRP/GXP IP phones, DECT, video phones), which it can provision and manage.",
    whyChoose:
      "The GCC6010 suits small organisations that want one device for calls, internet and security instead of separate PBX, router and firewall.",
    faq: [
      { q: "What does the Grandstream GCC6010 include?", a: "An IP PBX, a next-generation firewall, a VPN router and a network switch in one device." },
      { q: "What is the difference between GCC6010, GCC6010W and GCC6011?", a: "The GCC6010W adds a built-in dual-band Wi-Fi 6 access point; the GCC6010 and GCC6011 have a built-in switch with PoE out and SFP ports. Port counts differ by model; see the datasheet." },
      { q: "Can the GCC6010 be managed from the cloud?", a: "Yes, through Grandstream's GDMS cloud platform and mobile app, as well as locally." },
      { q: "Does it support Grandstream IP phones?", a: "Yes. Grandstream endpoints can be configured and managed from the GCC interface." },
      { q: "How do I get pricing?", a: "Request a quote on this page; HamtoS will reply with pricing and availability." },
    ],
    related: [["Grandstream GCC6011", "grandstream-gcc6011-built-in-ippbx"]],
    source: "https://www.grandstream.com/products/convergence-solutions/gcc6010-series",
    checked: "2026-12-09",
  },
  220: {
    model: "DGS-1210-28P",
    brand: "D-Link",
    brandId: 21,
    metaTitle: "D-Link DGS-1210-28P 28-Port Smart Managed PoE Switch",
    metaDescription:
      "D-Link DGS-1210-28P: 24 Gigabit PoE ports, 4 combo SFP ports, 193W PoE budget, surveillance mode and L2+ static routing. Request a quotation from HamtoS.",
    h1: "D-Link DGS-1210-28P 28-Port Gigabit Smart Managed PoE Switch",
    primaryKeyword: "d-link dgs-1210-28p",
    secondaryKeywords: ["dgs-1210-28p", "d-link poe switch", "24 port poe switch", "smart managed poe switch"],
    intro:
      "The D-Link DGS-1210-28P is a 28-port Gigabit smart managed switch with 24 PoE ports and a 193W PoE budget.",
    overview: [
      "It combines 24 PoE-capable 10/100/1000BASE-T ports with four Gigabit RJ45/SFP combo ports for copper or fibre uplinks. PoE follows IEEE 802.3af and 802.3at, and administrators can schedule PoE per port or reboot powered devices remotely.",
      "A surveillance mode detects ONVIF cameras and places them in their own VLAN, and Auto Voice VLAN does the same for VoIP traffic. Static routing, ACLs, 802.1X and D-Link's Safeguard Engine round out the feature set.",
    ],
    keyFeatures: [
      "24 × 10/100/1000BASE-T PoE ports (802.3af/at)",
      "4 × Gigabit RJ45/SFP combo ports",
      "193W PoE budget, time-based PoE",
      "Standard and surveillance management modes",
      "Auto Voice VLAN and ONVIF camera detection",
      "L2+ static routing, IGMP snooping, LACP, STP, 802.1X, ACL",
    ],
    specs: [
      ["Ports", "24 × 10/100/1000BASE-T PoE, 4 × Gigabit RJ45/SFP combo"],
      ["PoE", "IEEE 802.3af/at, 193W budget"],
      ["Layer 2+", "Static routing, inter-VLAN routing"],
      ["Management modes", "Standard mode and surveillance mode web UI"],
      ["Security", "802.1X, ACL, Safeguard Engine"],
      ["L2 features", "IGMP snooping, port mirroring, STP, LACP, 802.3x flow control"],
      ["Product status", "Live on D-Link's EU catalogue (hardware Fx)"],
    ],
    benefits: [
      "One switch for cameras, phones and data",
      "Surveillance mode simplifies camera network setup",
      "Fibre-ready uplinks through combo ports",
    ],
    useCases: [
      "IP surveillance networks",
      "Office VoIP rollouts",
      "Small business access switching",
    ],
    compatibility:
      "Powers 802.3af/at devices such as IP cameras, VoIP phones and access points. Combo ports accept standard Gigabit SFP transceivers.",
    whyChoose:
      "The DGS-1210-28P is a cost-effective smart managed PoE switch with features aimed at surveillance and VoIP deployments.",
    faq: [
      { q: "What is the PoE budget of the DGS-1210-28P?", a: "D-Link specifies a 193W PoE budget." },
      { q: "Does the DGS-1210-28P support fibre?", a: "Yes. Its four combo ports accept Gigabit SFP modules or RJ45 cables." },
      { q: "What is surveillance mode?", a: "A D-Link management mode that detects ONVIF cameras, puts them in a surveillance VLAN and gives a simplified web UI for camera networks." },
      { q: "Can PoE be scheduled?", a: "Yes. Time-based PoE lets you switch power on and off per port at set times." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page." },
    ],
    related: [
      ["D-Link DGS-1210-28MP", "d-link-dgs-1210-28mp-28-port-gigabit-smart-managed-poe-switch"],
      ["D-Link DGS-1210-52MP", "d-link-dgs-1210-52mp-48-port-web-smart-poe-switch"],
    ],
    source: "https://www.dlink.com/en/products/dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch",
    checked: "2026-12-09",
  },
}

export function getProductContent(id: string | number | undefined | null): ProductContent | undefined {
  if (id === undefined || id === null || id === "") return undefined
  return PRODUCT_CONTENT[Number(id)]
}
