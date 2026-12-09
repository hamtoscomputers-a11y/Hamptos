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
  275: {
    model: "USW-Pro-Max-16-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Pro Max 16 PoE Switch (USW-Pro-Max-16-PoE)",
    metaDescription:
      "UniFi Pro Max 16 PoE: Layer 3 switch with 12 GbE and 4 2.5 GbE PoE ports, a 180W PoE budget and two 10G SFP+ uplinks. Request a quotation from HamtoS.",
    h1: "Ubiquiti UniFi Pro Max 16 PoE Layer 3 Switch (USW-Pro-Max-16-PoE)",
    primaryKeyword: "unifi pro max 16 poe",
    secondaryKeywords: ["usw-pro-max-16-poe", "2.5g poe switch", "layer 3 poe switch", "unifi etherlighting switch"],
    intro:
      "The UniFi Pro Max 16 PoE is a compact Layer 3 switch from Ubiquiti with twelve Gigabit PoE+ ports, four 2.5 GbE PoE++ ports and two 10G SFP+ uplinks.",
    overview: [
      "It is built for small and mid-sized sites that are moving to Wi-Fi 6 and Wi-Fi 7 access points, which benefit from 2.5 GbE uplinks and higher PoE power. All sixteen RJ45 ports deliver PoE from a shared 180W budget, and the four 2.5 GbE ports support PoE++ up to 60W.",
      "Etherlighting port lights and a 1.3-inch touchscreen show port status at a glance, and the switch is managed in the UniFi Network application alongside UniFi gateways, access points and cameras.",
    ],
    keyFeatures: [
      "12 × 1 GbE RJ45 PoE+ ports and 4 × 2.5 GbE RJ45 PoE++ ports",
      "2 × 10G SFP+ ports for uplinks",
      "180W total PoE budget; up to 32W per PoE+ port and 60W per PoE++ port",
      "Layer 3 switching with up to 256 static routes",
      "Etherlighting port status lights and 1.3\" touchscreen",
      "Rack (1U), desktop or wall mounting",
    ],
    specs: [
      ["Ports", "12 × 1 GbE RJ45 (PoE+), 4 × 2.5 GbE RJ45 (PoE++), 2 × 10G SFP+"],
      ["Total PoE availability", "180W"],
      ["Max. PoE per port", "PoE 15.4W, PoE+ 32W, PoE++ 60W"],
      ["Switching capacity", "84 Gbps"],
      ["Forwarding rate", "62 Mpps"],
      ["MAC address table", "16,000"],
      ["Static routes", "256"],
      ["Packet buffer", "1.5 MB"],
      ["Power supply", "External 210W AC adapter (50–54V DC)"],
      ["Max. power consumption", "25W without PoE, 210W with PoE output"],
      ["Dimensions", "325.1 × 160 × 43.7 mm"],
      ["Weight", "2.1 kg"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Management", "UniFi Network 8.1.127 and later"],
    ],
    benefits: [
      "2.5 GbE PoE++ ports ready for Wi-Fi 7 access points",
      "Inter-VLAN routing on the switch takes load off the gateway",
      "Port lights make patching and troubleshooting faster",
    ],
    useCases: [
      "Offices upgrading to Wi-Fi 6E or Wi-Fi 7 access points",
      "Small server or comms rooms needing 10G uplinks",
      "Retail and hospitality sites with PoE cameras and APs",
      "Branch offices managed remotely in UniFi",
    ],
    compatibility: UNIFI_COMPAT + " The 2.5 GbE ports also run at 1G, 100M and 10M; the SFP+ ports accept 10G and 1G modules.",
    whyChoose:
      "Choose the Pro Max 16 PoE when a small site needs 2.5 GbE PoE++ for modern access points and Layer 3 routing in a compact switch. For more ports and PoE, see the Pro Max 24 PoE or Pro Max 48 PoE.",
    faq: [
      { q: "How many 2.5 GbE ports does the USW-Pro-Max-16-PoE have?", a: "Four. They support PoE++ up to 60W each; the other twelve RJ45 ports are Gigabit PoE+." },
      { q: "What is the total PoE budget?", a: "Ubiquiti specifies 180W shared across all PoE ports." },
      { q: "Is the UniFi Pro Max 16 PoE a Layer 3 switch?", a: "Yes. It supports Layer 3 features including up to 256 static routes." },
      { q: "Does it have an internal power supply?", a: "No. It is powered by an external 210W AC adapter." },
      { q: "How do I get a price for the USW-Pro-Max-16-PoE?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Pro Max 24 PoE", "ubiquiti-usw-pro-max-24-poe-400w-24-port-layer-3-etherlighting-switch"],
      ["UniFi Pro Max 48 PoE", "ubiquiti-usw-pro-max-48-poe-720w-switch-with-25-gbe-and-poe-output"],
      ["UniFi Switch Lite 16 PoE", "ubiquiti-usw-lite-16-poe-unifi-switch-lite-16-poe"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-pro-max-16-poe",
    checked: "2026-12-09",
  },
  246: {
    model: "USW-Pro-Max-48-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Pro Max 48 PoE Switch (USW-Pro-Max-48-PoE)",
    metaDescription:
      "UniFi Pro Max 48 PoE: 48-port Layer 3 switch with 16 × 2.5 GbE, a 720W PoE budget and four 10G SFP+ uplinks. Ask HamtoS for a quotation for your project.",
    h1: "Ubiquiti UniFi Pro Max 48 PoE Layer 3 Switch (USW-Pro-Max-48-PoE)",
    primaryKeyword: "unifi pro max 48 poe",
    secondaryKeywords: ["usw-pro-max-48-poe", "48 port poe switch", "720w poe switch", "2.5g layer 3 switch"],
    intro:
      "The UniFi Pro Max 48 PoE is a 48-port Layer 3 switch from Ubiquiti that combines Gigabit and 2.5 GbE PoE ports with a 720W PoE budget and four 10G SFP+ uplinks.",
    overview: [
      "It is designed as the main access switch for larger offices, campuses and hotels. Thirty-two Gigabit and sixteen 2.5 GbE RJ45 ports all deliver PoE, sixteen of them PoE++ for high-power access points and cameras, from an internal 870W power supply.",
      "A DC backup input for the UniFi USP-RPS keeps PoE devices running if the AC supply fails, and Etherlighting with a 1.3-inch touchscreen helps technicians identify ports in a busy rack.",
    ],
    keyFeatures: [
      "32 × 1 GbE RJ45 (24 PoE+, 8 PoE++) and 16 × 2.5 GbE RJ45 (8 PoE+, 8 PoE++)",
      "4 × 10G SFP+ uplink ports",
      "720W total PoE budget; up to 64W on PoE++ ports",
      "Layer 3 switching, 256 static routes",
      "Internal 870W power supply plus DC backup input (USP-RPS)",
      "Etherlighting and 1.3\" touchscreen; 1U rack mount",
    ],
    specs: [
      ["Ports", "32 × 1 GbE RJ45, 16 × 2.5 GbE RJ45, 4 × 10G SFP+"],
      ["PoE ports", "1 GbE: 24 PoE+, 8 PoE++; 2.5 GbE: 8 PoE+, 8 PoE++"],
      ["Total PoE availability", "720W"],
      ["Max. PoE per port", "PoE+ 32W, PoE++ 64W"],
      ["Switching capacity", "224 Gbps"],
      ["Forwarding rate", "167 Mpps"],
      ["MAC address table", "32,000"],
      ["Static routes", "256"],
      ["Packet buffer", "2 MB"],
      ["Power supply", "Internal AC/DC 870W, 100–240V AC; DC input for USP-RPS backup"],
      ["Max. power consumption", "100W without PoE, 820W with PoE output"],
      ["Dimensions", "442.4 × 400 × 44 mm"],
      ["Weight", "6.2 kg (6.3 kg with brackets)"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Certifications", "CE, FCC, IC; NDAA compliant"],
      ["Management", "UniFi Network 8.0.24 and later"],
    ],
    benefits: [
      "Enough PoE to run a full floor of access points, cameras and phones",
      "2.5 GbE ports for Wi-Fi 6E and Wi-Fi 7 access points",
      "Power redundancy with the optional UniFi USP-RPS",
    ],
    useCases: [
      "Main access switch in larger offices",
      "Hotels and campuses with many access points",
      "IP camera networks with high-power PTZ cameras",
      "Data and comms rooms needing 10G uplinks",
    ],
    compatibility: UNIFI_COMPAT + " The SFP+ ports accept 10G and 1G SFP modules and direct attach cables.",
    whyChoose:
      "Choose the Pro Max 48 PoE when one rack unit must power dozens of devices, including 2.5 GbE PoE++ access points, with backup power options. For fewer ports, see the Pro Max 24 PoE.",
    faq: [
      { q: "What is the PoE budget of the USW-Pro-Max-48-PoE?", a: "Ubiquiti specifies 720W of total PoE, from an internal 870W power supply." },
      { q: "How many 2.5 GbE ports does it have?", a: "Sixteen 2.5 GbE RJ45 ports, plus thirty-two Gigabit RJ45 ports and four 10G SFP+ ports." },
      { q: "Does it support redundant power?", a: "Yes. It has a DC input for the UniFi USP-RPS redundant power system." },
      { q: "Is it a Layer 3 switch?", a: "Yes. It supports Layer 3 switching with up to 256 static routes." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Pro Max 24 PoE", "ubiquiti-usw-pro-max-24-poe-400w-24-port-layer-3-etherlighting-switch"],
      ["UniFi Pro Max 16 PoE", "ubiquiti-usw-pro-max-16-poe-180w-16-port-layer-3-switch"],
      ["UniFi Switch Pro 48 PoE", "ubiquiti-usw-pro-48-poe-unifi-switch-pro-48-poe"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-pro-max-48-poe",
    checked: "2026-12-09",
  },
  277: {
    model: "USW-24-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Standard 24 PoE Switch (USW-24-PoE)",
    metaDescription:
      "UniFi Standard 24 PoE: 24 Gigabit ports with 16 PoE+, a 95W PoE budget and two SFP uplinks in a 1U rack switch. Request a quotation from HamtoS today.",
    h1: "Ubiquiti UniFi Standard 24 PoE Switch (USW-24-PoE)",
    primaryKeyword: "unifi switch 24 poe",
    secondaryKeywords: ["usw-24-poe", "24 port poe switch", "unifi gigabit switch", "rackmount poe switch"],
    intro:
      "The UniFi Standard 24 PoE is a 24-port Gigabit Layer 2 switch from Ubiquiti with sixteen PoE+ ports and two 1G SFP uplinks.",
    overview: [
      "It gives growing offices a rack-mounted switch for desks, printers and a moderate number of powered devices. Sixteen of the twenty-four RJ45 ports deliver PoE or PoE+ from a 95W budget, supplied by an internal power supply.",
      "Like other UniFi switches it is adopted and managed in the UniFi Network application, where VLANs, port profiles and traffic statistics sit alongside the rest of the network.",
    ],
    keyFeatures: [
      "24 × Gigabit RJ45 ports, 16 with PoE+",
      "2 × 1G SFP ports for fibre uplinks",
      "95W total PoE budget, up to 32W per PoE+ port",
      "52 Gbps switching capacity, 39 Mpps forwarding",
      "Internal 120W power supply",
      "1U rack mount",
    ],
    specs: [
      ["Ports", "24 × 1 GbE RJ45 (16 PoE+), 2 × 1G SFP"],
      ["Total PoE availability", "95W"],
      ["Max. PoE per port", "PoE 15.4W, PoE+ 32W"],
      ["Switching capacity", "52 Gbps"],
      ["Non-blocking throughput", "26 Gbps"],
      ["Forwarding rate", "39 Mpps"],
      ["VLANs / MAC table", "1,000 / 8,000"],
      ["Packet buffer", "0.5 MB"],
      ["Power supply", "Internal AC/DC 120W, 100–240V AC, 50/60 Hz"],
      ["Max. power consumption", "25W without PoE, 120W with PoE output"],
      ["Dimensions", "442 × 200 × 44 mm"],
      ["Weight", "3 kg (3.1 kg with brackets)"],
    ],
    benefits: [
      "Powers phones, cameras and access points without injectors",
      "SFP ports for linking to another building or floor over fibre",
      "Centralised management with the rest of a UniFi network",
    ],
    useCases: [
      "Small and medium offices",
      "Schools and clinics",
      "Retail back offices with cameras and POS",
      "Edge switch in a larger UniFi network",
    ],
    compatibility: UNIFI_COMPAT + " The SFP ports accept 1G SFP modules.",
    whyChoose:
      "Choose the Standard 24 PoE for a dependable 24-port access switch with a modest PoE load. For more PoE power, 10G uplinks or Layer 3, look at the Pro 24 PoE or Pro Max 24 PoE.",
    faq: [
      { q: "How many PoE ports does the USW-24-PoE have?", a: "Sixteen of its twenty-four Gigabit ports support PoE/PoE+." },
      { q: "What is the PoE budget of the UniFi Switch 24 PoE?", a: "Ubiquiti specifies 95W of total PoE." },
      { q: "Does the USW-24-PoE have SFP ports?", a: "Yes, two 1G SFP ports for fibre or copper uplinks." },
      { q: "Is it rack-mountable?", a: "Yes. It is a 1U rack-mount switch." },
      { q: "How do I get a price?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Switch Pro 24 PoE", "ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe"],
      ["UniFi Switch 48 PoE", "ubiquiti-usw-48-poe-unifi-switch-48-poe"],
      ["UniFi Switch 24", "ubiquiti-switch-24-usw-24-standard-24"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-24-poe",
    checked: "2026-12-09",
  },
  143: {
    model: "SG3452XP",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada SG3452XP 48-Port PoE+ Switch with 10G SFP+",
    metaDescription:
      "TP-Link Omada SG3452XP: 48 Gigabit PoE+ ports, a 500W PoE budget and four 10G SFP+ slots in an L2+ managed switch. Request a quotation from HamtoS.",
    h1: "TP-Link Omada SG3452XP 48-Port Gigabit PoE+ Managed Switch",
    primaryKeyword: "tp-link sg3452xp",
    secondaryKeywords: ["omada 48 port poe switch", "tl-sg3452xp", "l2+ managed poe switch", "10g sfp+ poe switch"],
    intro:
      "The TP-Link Omada SG3452XP is a 48-port Gigabit L2+ managed switch with PoE+ on every RJ45 port and four 10G SFP+ uplink slots.",
    overview: [
      "It is aimed at businesses that need to power many access points, IP cameras and phones from one rack unit. All 48 ports support 802.3af/at PoE+ at up to 30W, sharing a 500W budget, and the four SFP+ slots connect to the core at 10 Gbps.",
      "The switch can be managed on its own through the web interface and CLI, or centrally with an Omada controller for zero-touch provisioning, batch configuration and cloud access.",
    ],
    keyFeatures: [
      "48 × Gigabit RJ45 PoE+ ports (802.3af/at, up to 30W each)",
      "4 × 10G SFP+ slots",
      "500W PoE budget with Fast PoE and Perpetual PoE",
      "L2+ features: static routing (48 routes), DHCP server and relay",
      "802.1X, ACLs, IP-MAC-port binding and DHCP snooping",
      "Omada SDN management, plus web GUI, CLI and SNMP",
    ],
    specs: [
      ["Ports", "48 × 10/100/1000 Mbps RJ45 PoE+, 4 × 10G SFP+"],
      ["Console", "1 × RJ45, 1 × Micro-USB"],
      ["PoE", "802.3af/at, up to 30W per port, 500W budget"],
      ["Switching capacity", "176 Gbps"],
      ["Forwarding rate", "130.9 Mpps"],
      ["MAC address table", "16K"],
      ["Packet buffer", "12 Mbit"],
      ["Static routes", "48 IPv4/IPv6"],
      ["Fans", "3"],
      ["Power supply", "100–240V AC, 50/60 Hz"],
      ["Dimensions", "440 × 330 × 44 mm"],
      ["Operating temperature", "-5 to 45 °C"],
      ["Certifications", "CE, FCC"],
    ],
    benefits: [
      "One switch can power a whole floor of PoE devices",
      "10G uplinks avoid bottlenecks to the core",
      "Centrally managed with other Omada switches, APs and gateways",
    ],
    useCases: [
      "Large offices and campuses",
      "IP camera deployments",
      "Hotels and multi-dwelling buildings",
      "Access layer in an Omada SDN network",
    ],
    compatibility:
      "Works standalone or with the Omada Software, Hardware or Cloud-Based Controller. Powers any 802.3af/at PoE device; SFP+ slots accept 10G and 1G SFP modules.",
    whyChoose:
      "Choose the SG3452XP when you need 48 PoE+ ports with 10G uplinks and full Omada integration. If PoE is not needed, the SG3452X offers the same port layout without PoE.",
    faq: [
      { q: "Is the SG3452XP the same as the TL-SG3452XP?", a: "Yes. TP-Link now sells this Omada model as SG3452XP; the earlier name carried the TL- prefix." },
      { q: "What is the PoE budget of the SG3452XP?", a: "TP-Link specifies a 500W total PoE budget, up to 30W per port." },
      { q: "Does the SG3452XP support static routing?", a: "Yes. It is an L2+ switch with up to 48 IPv4/IPv6 static routes." },
      { q: "Do I need an Omada controller?", a: "No. It can be managed through its web interface or CLI; a controller adds central and cloud management." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["TP-Link TL-SG3452X", "tplink-tl-sg3452x-jetstream-48-port-gigabit-l2-managed-switch"],
      ["TP-Link TL-SG3452P", "tplink-tl-sg3452p-jetstream-52-port-gigabit-l2-managed-switch-with-48-port-poe"],
      ["TP-Link TL-SG3428XMP", "tplink-tl-sg3428xmp-jetstream-24-port-gigabit-l2-poe-switch-with-4x-10ge-sfp"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-access-plus/sg3452xp/",
    checked: "2026-12-09",
  },
  150: {
    model: "SG3428X-M2",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada SG3428X-M2 24-Port 2.5G Switch with 10G SFP+",
    metaDescription:
      "TP-Link Omada SG3428X-M2: 24 × 2.5G RJ45 ports and four 10G SFP+ slots in an L2+ managed switch with 200 Gbps capacity. Request a quotation from HamtoS.",
    h1: "TP-Link Omada SG3428X-M2 24-Port 2.5G L2+ Managed Switch",
    primaryKeyword: "tp-link sg3428x-m2",
    secondaryKeywords: ["24 port 2.5g switch", "omada 2.5g switch", "multi-gigabit managed switch", "10g sfp+ switch"],
    intro:
      "The TP-Link Omada SG3428X-M2 is a 24-port 2.5G L2+ managed switch with four 10G SFP+ slots for high-speed uplinks.",
    overview: [
      "Every RJ45 port runs at up to 2.5 Gbps, so Wi-Fi 6/6E access points, workstations and NAS devices get more than Gigabit speed over existing Cat5e cabling. Four SFP+ slots link the switch to the core or servers at 10 Gbps, for 200 Gbps of total switching capacity.",
      "It can be managed standalone or adopted into an Omada controller for zero-touch provisioning and central monitoring. This model has no PoE output.",
    ],
    keyFeatures: [
      "24 × 2.5G RJ45 ports",
      "4 × 10G SFP+ slots",
      "200 Gbps switching capacity, 148.8 Mpps",
      "L2+ features: 48 static routes, DHCP server and relay",
      "802.1X, ACLs, IP-MAC-port binding, DHCP snooping",
      "Omada SDN, web GUI, CLI and SNMP management",
    ],
    specs: [
      ["Ports", "24 × 10/100/1000 Mbps/2.5 Gbps RJ45, 4 × 10G SFP+"],
      ["Console", "1 × RJ45, 1 × Micro-USB"],
      ["Switching capacity", "200 Gbps"],
      ["Forwarding rate", "148.80 Mpps"],
      ["MAC address table", "32K"],
      ["Packet buffer", "16 Mbit"],
      ["Static routes", "48 IPv4/IPv6"],
      ["Fans", "1"],
      ["Max. power consumption", "37.9W"],
      ["Power supply", "100–240V AC, 50/60 Hz"],
      ["Dimensions", "440 × 180 × 44 mm"],
      ["Operating temperature", "-5 to 45 °C"],
      ["Controller requirement", "Omada Software/Hardware Controller 5.15.20+, Cloud-Based 5.15.22+"],
    ],
    benefits: [
      "Multi-gigabit speed without re-cabling",
      "Fast 10G links to servers, storage and the core",
      "Low power draw for a 24-port multi-gig switch",
    ],
    useCases: [
      "Aggregation for Wi-Fi 6/6E access points (with separate PoE)",
      "Design studios and engineering offices moving large files",
      "Small server rooms with 10G NAS or servers",
      "Distribution layer in Omada networks",
    ],
    compatibility:
      "Works standalone or with Omada Software, Hardware (5.15.20 or later) or Cloud-Based (5.15.22 or later) controllers. RJ45 ports negotiate 2.5G, 1G, 100M and 10M; SFP+ slots accept 10G and 1G modules. No PoE output.",
    whyChoose:
      "Choose the SG3428X-M2 when users and access points need more than Gigabit and the core needs 10G. If you also need PoE, look at the SG3428XPP-M2 or a separate PoE switch.",
    faq: [
      { q: "Does the SG3428X-M2 support PoE?", a: "No. It has no PoE output; use a PoE switch or injectors for powered devices." },
      { q: "How fast are the RJ45 ports?", a: "All 24 RJ45 ports support up to 2.5 Gbps and also 1G, 100M and 10M." },
      { q: "What uplinks does it have?", a: "Four 10G SFP+ slots." },
      { q: "Can the SG3428X-M2 be managed from the cloud?", a: "Yes, through an Omada Cloud-Based Controller, or locally with an Omada hardware or software controller." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["TP-Link SG3218XP-M2", "tplink-sg3218xpm2-omada-16port-25g-210ge-sfp-l2-managed-switch-with-8port-poe"],
      ["TP-Link SG3210X-M2", "tplink-sg3210x-m2-omada-8-port-25g-l2-managed-switch"],
      ["TP-Link TL-SG3428", "tplink-tl-sg3428-jetstream-24-port-gigabit-l2-managed-switch-with-4-sfp-slots"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-access-pro/sg3428x-m2/",
    checked: "2026-12-09",
  },
  158: {
    model: "SG2005P-PD",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada SG2005P-PD Outdoor PoE-Powered Switch (IP66)",
    metaDescription:
      "TP-Link Omada SG2005P-PD: IP66 outdoor switch powered by PoE++ in, with four PoE+ out ports for cameras and APs. Request a quotation from HamtoS today.",
    h1: "TP-Link Omada SG2005P-PD 5-Port Switch with PoE++ In and 4 PoE+ Out",
    primaryKeyword: "tp-link sg2005p-pd",
    secondaryKeywords: ["poe powered switch", "outdoor poe switch", "poe passthrough switch", "ip66 switch"],
    intro:
      "The TP-Link Omada SG2005P-PD is a 5-port Gigabit smart switch that is itself powered over Ethernet and passes power on to four PoE+ devices.",
    overview: [
      "It takes power from one 802.3af/at/bt PoE source on its input port and supplies up to four cameras or access points, so you can extend a network to a pole, wall or roof without running mains power. The available PoE budget depends on the input: 64W from an 802.3bt Type 4 (90W) source, 44W from Type 3, 19W from 802.3at and 6W from 802.3af.",
      "The fanless, IP66-rated housing is designed for outdoor use from -40 to 60 °C and comes with wall and pole mounting hardware. It can be managed standalone or through an Omada controller.",
    ],
    keyFeatures: [
      "1 × Gigabit PoE in port (802.3af/at/bt)",
      "4 × Gigabit PoE+ out ports (802.3af/at)",
      "Up to 64W PoE budget with an 802.3bt Type 4 source",
      "IP66 weatherproof, fanless, -40 to 60 °C",
      "Wall and pole mount kit included",
      "L2+ smart features: static routing, VLANs, ACLs, 802.1X",
    ],
    specs: [
      ["Ports", "1 × Gigabit RJ45 PoE in, 4 × Gigabit RJ45 PoE out"],
      ["Power input", "802.3af/at/bt PoE source"],
      ["PoE budget", "64W (bt Type 4, 90W in), 44W (bt Type 3), 19W (802.3at), 6W (802.3af)"],
      ["Switching capacity", "10 Gbps"],
      ["Forwarding rate", "7.44 Mpps"],
      ["MAC address table", "8K"],
      ["Static routes", "32 IPv4/IPv6"],
      ["Cooling", "Fanless"],
      ["Surge protection", "±6 kV"],
      ["Dimensions", "103.0 × 41.6 × 186.2 mm"],
      ["Operating temperature", "-40 to 60 °C"],
      ["Certifications", "CE, FCC, IP66"],
    ],
    benefits: [
      "No mains power needed at the installation point",
      "One cable run can serve up to four cameras or APs",
      "Weatherproof for outdoor poles and walls",
    ],
    useCases: [
      "Perimeter and car-park CCTV",
      "Outdoor Wi-Fi on poles or building exteriors",
      "Extending networks across yards and warehouses",
      "Remote points on campuses and farms",
    ],
    compatibility:
      "Needs an 802.3af/at/bt PoE switch or injector upstream (802.3bt for the full 64W budget). Powers 802.3af/at devices. Works standalone or with Omada Software, Hardware (5.15.20 or later) or Cloud-Based (5.15.22 or later) controllers.",
    whyChoose:
      "Choose the SG2005P-PD when you need to add several PoE devices at an outdoor location where only a network cable is available.",
    faq: [
      { q: "Does the SG2005P-PD need a power adapter?", a: "No. It is powered by PoE on its input port from an 802.3af/at/bt source." },
      { q: "How much PoE can it deliver?", a: "Up to 64W when fed by an 802.3bt Type 4 (90W) source; less with lower-power sources." },
      { q: "Can it be installed outdoors?", a: "Yes. It is IP66-rated, fanless and rated for -40 to 60 °C, with wall and pole mounts included." },
      { q: "How many devices can it power?", a: "Up to four 802.3af/at devices on its PoE out ports, within the available budget." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["TP-Link TL-SG2008P", "tplink-tl-sg2008p-jetstream-8-port-gigabit-smart-switch-with-4-port-poe"],
      ["TP-Link TL-SG2210MP", "tplink-tl-sg2210mp-jetstream-10-port-gigabit-smart-switch-with-8-port-poe"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-access/sg2005p-pd/",
    checked: "2026-12-09",
  },
  162: {
    model: "ES205G",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada ES205G 5-Port Gigabit Easy Managed Switch",
    metaDescription:
      "TP-Link Omada ES205G: fanless 5-port Gigabit easy managed switch with VLAN, QoS and IGMP snooping, desktop or wall mount. Request a quotation from HamtoS.",
    h1: "TP-Link Omada ES205G 5-Port Gigabit Easy Managed Switch",
    primaryKeyword: "tp-link es205g",
    secondaryKeywords: ["5 port gigabit switch", "easy managed switch", "omada desktop switch", "fanless gigabit switch"],
    intro:
      "The TP-Link Omada ES205G is a compact, fanless 5-port Gigabit switch with easy-managed features such as VLANs, QoS and IGMP snooping.",
    overview: [
      "It suits desks, small rooms and equipment cabinets where a few extra wired ports are needed but traffic still has to be separated or prioritised. Management is through a web interface or an Omada controller, so even a small switch shows up in the same dashboard as the rest of the network.",
      "The switch is powered by a small 5V adapter and can sit on a desk or be mounted on a wall.",
    ],
    keyFeatures: [
      "5 × Gigabit RJ45 ports",
      "Fanless, silent operation",
      "802.1Q VLANs (up to 32 groups), QoS with 8 priority queues",
      "IGMP snooping, port mirroring, LLDP, loopback detection",
      "Cable diagnostics and ONVIF support",
      "Omada controller management (version 6.1.0 or later)",
    ],
    specs: [
      ["Ports", "5 × 10/100/1000 Mbps RJ45"],
      ["Switching capacity", "10 Gbps"],
      ["Forwarding rate", "7.4 Mpps"],
      ["MAC address table", "8K"],
      ["Packet buffer", "4 Mbit"],
      ["Jumbo frame", "15 KB"],
      ["VLANs", "802.1Q, up to 32 groups, 4K VIDs"],
      ["Power supply", "External adapter, 5V DC / 0.6A"],
      ["Installation", "Desktop or wall mount"],
      ["Dimensions", "100 × 98 × 25 mm"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Certifications", "FCC, CE"],
    ],
    benefits: [
      "Adds managed ports where a full switch would be overkill",
      "Silent, so it can sit on a desk or in a meeting room",
      "Visible in the Omada dashboard with the rest of the network",
    ],
    useCases: [
      "Reception desks and meeting rooms",
      "Small shops and kiosks",
      "Extending a network to a TV, printer or camera point",
      "Home offices on an Omada network",
    ],
    compatibility:
      "Works standalone through its web interface or with Omada Software, Hardware or Cloud-Based controllers version 6.1.0 or later. No PoE output.",
    whyChoose:
      "Choose the ES205G for a small, silent switch that still supports VLANs and central Omada management. If you need to power devices, see the ES205GP with four PoE+ ports.",
    faq: [
      { q: "Is the ES205G managed?", a: "It is an easy managed switch with VLAN, QoS, IGMP snooping and mirroring, and it can be managed in Omada." },
      { q: "Does the ES205G support PoE?", a: "No. The ES205GP is the PoE version." },
      { q: "Does it have a fan?", a: "No, it is fanless." },
      { q: "Which Omada controller version is needed?", a: "TP-Link lists version 6.1.0 or later for software, hardware and cloud controllers." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["TP-Link TL-SG2008", "tplink-tl-sg2008-jetstream-8-port-gigabit-smart-switch"],
      ["TP-Link TL-SG2008P", "tplink-tl-sg2008p-jetstream-8-port-gigabit-smart-switch-with-4-port-poe"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-agile/es205g/",
    checked: "2026-12-09",
  },
  348: {
    model: "GWN7801P",
    brand: "Grandstream",
    brandId: 29,
    metaTitle: "Grandstream GWN7801P 8-Port Gigabit PoE Managed Switch",
    metaDescription:
      "Grandstream GWN7801P: 8 Gigabit PoE ports at up to 30W each, two SFP uplinks and Layer 2+ management via GWN Manager or cloud. Request a quotation today.",
    h1: "Grandstream GWN7801P 8-Port Gigabit Layer 2+ Managed PoE Switch",
    primaryKeyword: "grandstream gwn7801p",
    secondaryKeywords: ["8 port poe managed switch", "gwn7800 series", "layer 2+ poe switch", "grandstream poe switch"],
    intro:
      "The Grandstream GWN7801P is an 8-port Gigabit Layer 2+ managed switch with PoE on every copper port and two Gigabit SFP uplinks.",
    overview: [
      "It is sized for small offices and branch sites that run Grandstream IP phones, Wi-Fi access points or IP cameras. All eight ports deliver 802.3af/at PoE at up to 30W each, and the SFP ports link the switch to the rest of the network over fibre.",
      "The switch can be managed locally by web or CLI, or centrally with Grandstream's GWN Manager software or GDMS Networking cloud platform alongside GWN routers and access points.",
    ],
    keyFeatures: [
      "8 × Gigabit RJ45 PoE ports (802.3af/at, up to 30W each)",
      "2 × Gigabit SFP ports",
      "Layer 2+ with IPv4 and IPv6 static routing",
      "4K VLANs, voice VLAN, QinQ, STP/RSTP/MSTP",
      "802.1X, RADIUS/TACACS+, DHCP snooping, ARP inspection",
      "Managed by web, CLI, SNMP, GWN Manager or GDMS Networking",
    ],
    specs: [
      ["Ports", "8 × Gigabit RJ45 (all PoE), 2 × Gigabit SFP"],
      ["PoE", "IEEE 802.3af/at, up to 30W per port"],
      ["Total PoE output", "130W (Grandstream datasheet)"],
      ["Switching capacity", "20 Gbps"],
      ["Non-blocking throughput", "10 Gbps"],
      ["Forwarding rate", "14.88 Mpps"],
      ["MAC address table", "8K"],
      ["VLANs", "4K"],
      ["Integrated power supply", "150W"],
      ["Weight", "2 kg"],
      ["Operating temperature", "0 to 45 °C"],
      ["Certifications", "FCC, CE, RCM, IC, UKCA"],
    ],
    benefits: [
      "Powers phones, cameras and APs from one small switch",
      "Fibre uplinks for longer runs between rooms or buildings",
      "Single management platform with other Grandstream networking",
    ],
    useCases: [
      "Small offices with Grandstream IP phones",
      "Branch sites with Wi-Fi and cameras",
      "Hotels and guest houses (per floor)",
      "Retail stores",
    ],
    compatibility:
      "Powers any IEEE 802.3af/at PoE device. Manageable with GWN Manager, GDMS Networking and Grandstream GWN routers, as well as by web UI, CLI and SNMP.",
    whyChoose:
      "Choose the GWN7801P for a small PoE switch that fits a Grandstream phone and Wi-Fi deployment. For 16 or 24 PoE ports, see the GWN7802P or GWN7803P.",
    faq: [
      { q: "How many PoE ports does the GWN7801P have?", a: "All eight Gigabit RJ45 ports support PoE at up to 30W each." },
      { q: "What is the GWN7801P's total PoE budget?", a: "Grandstream's datasheet lists 130W of total PoE output." },
      { q: "Can it be managed from the cloud?", a: "Yes, with Grandstream's GDMS Networking platform, or locally with GWN Manager." },
      { q: "Does the GWN7801P have fibre ports?", a: "Yes, two Gigabit SFP ports." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["Grandstream GWN7802P", "grandstream-gwn7802p-16-port-gigabit-managed-poe-network-switch"],
      ["Grandstream GWN7803P", "grandstream-gwn7803p-enterprise-layer-2-managed-network-switch"],
      ["Grandstream GWN7801", "grandstream-gwn7801-8-port-gigabit-managed-network-switch"],
    ],
    source: "https://www.grandstream.com/products/networking-solutions/network-switches/product/gwn7801p_gwn7802p_gwn7803p",
    checked: "2026-12-09",
  },
  358: {
    model: "GWN7803P",
    brand: "Grandstream",
    brandId: 29,
    metaTitle: "Grandstream GWN7803P 24-Port Gigabit PoE Managed Switch",
    metaDescription:
      "Grandstream GWN7803P: 24 Gigabit PoE ports with a 370W budget, four SFP uplinks and Layer 2+ management via GWN Manager or cloud. Request a quotation.",
    h1: "Grandstream GWN7803P 24-Port Gigabit Layer 2+ Managed PoE Switch",
    primaryKeyword: "grandstream gwn7803p",
    secondaryKeywords: ["24 port poe managed switch", "gwn7800 series", "layer 2+ poe switch", "370w poe switch"],
    intro:
      "The Grandstream GWN7803P is a 24-port Gigabit Layer 2+ managed switch with PoE on every copper port, a 370W PoE budget and four Gigabit SFP uplinks.",
    overview: [
      "It is built for medium-sized offices, hotels and schools that run many IP phones, access points and cameras. All 24 ports support 802.3af/at PoE at up to 30W each, powered by an integrated 400W supply.",
      "Management options include web, CLI and SNMP, plus central control through Grandstream's GWN Manager or GDMS Networking cloud together with GWN routers and access points.",
    ],
    keyFeatures: [
      "24 × Gigabit RJ45 PoE ports (802.3af/at, up to 30W each)",
      "4 × Gigabit SFP ports",
      "370W total PoE output",
      "Layer 2+ with IPv4 and IPv6 static routing",
      "4K VLANs, voice VLAN, QinQ, STP/RSTP/MSTP, link aggregation",
      "802.1X, RADIUS/TACACS+, DHCP snooping, ARP inspection",
    ],
    specs: [
      ["Ports", "24 × Gigabit RJ45 (all PoE), 4 × Gigabit SFP"],
      ["PoE", "IEEE 802.3af/at, up to 30W per port"],
      ["Total PoE output", "370W"],
      ["Switching capacity", "56 Gbps"],
      ["Non-blocking throughput", "28 Gbps"],
      ["Forwarding rate", "41.66 Mpps"],
      ["MAC address table", "8K"],
      ["VLANs", "4K"],
      ["Integrated power supply", "400W"],
      ["Weight", "3.3 kg"],
      ["Operating temperature", "0 to 45 °C"],
      ["Certifications", "FCC, CE, RCM, IC, UKCA"],
    ],
    benefits: [
      "Enough PoE for a full floor of phones, APs and cameras",
      "Fibre uplinks for multi-floor or multi-building networks",
      "Central management with other Grandstream networking",
    ],
    useCases: [
      "Medium offices and call centres",
      "Hotels and hospitals",
      "Schools and universities",
      "CCTV networks with many IP cameras",
    ],
    compatibility:
      "Powers any IEEE 802.3af/at PoE device. Manageable with GWN Manager, GDMS Networking and Grandstream GWN routers, as well as by web UI, CLI and SNMP.",
    whyChoose:
      "Choose the GWN7803P for a 24-port PoE switch that fits a Grandstream voice and Wi-Fi deployment. For Layer 3 routing, see the GWN7813P.",
    faq: [
      { q: "What is the PoE budget of the GWN7803P?", a: "Grandstream specifies 370W of total PoE output, up to 30W per port." },
      { q: "How many SFP ports does the GWN7803P have?", a: "Four Gigabit SFP ports." },
      { q: "Is the GWN7803P a Layer 3 switch?", a: "It is Layer 2+, with static routing. Grandstream's GWN7813P is the Layer 3 model." },
      { q: "How is it managed?", a: "By web UI, CLI or SNMP, or centrally through GWN Manager or GDMS Networking." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["Grandstream GWN7813P", "grandstream-gwn7813p-enterprise-layer-3-managed-network-switch"],
      ["Grandstream GWN7802P", "grandstream-gwn7802p-16-port-gigabit-managed-poe-network-switch"],
      ["Grandstream GWN7801P", "grandstream-gwn7801p-8-port-gigabit-managed-poe-network-switch"],
    ],
    source: "https://www.grandstream.com/products/networking-solutions/network-switches/product/gwn7801p_gwn7802p_gwn7803p",
    checked: "2026-12-09",
  },
  189: {
    model: "DGS-1210-28MP",
    brand: "D-Link",
    brandId: 21,
    metaTitle: "D-Link DGS-1210-28MP 28-Port Smart Managed PoE Switch",
    metaDescription:
      "D-Link DGS-1210-28MP: 24 Gigabit PoE ports with a 370W budget, 4 combo SFP ports and surveillance mode for IP cameras. Request a quotation from HamtoS.",
    h1: "D-Link DGS-1210-28MP 28-Port Gigabit Smart Managed PoE Switch",
    primaryKeyword: "d-link dgs-1210-28mp",
    secondaryKeywords: ["28 port poe switch", "smart managed poe switch", "370w poe switch", "surveillance poe switch"],
    intro:
      "The D-Link DGS-1210-28MP is a 28-port Gigabit smart managed switch with 24 PoE ports, a 370W PoE budget and four Gigabit combo SFP ports.",
    overview: [
      "It is part of D-Link's DGS-1210 series and is suited to IP camera, VoIP and Wi-Fi deployments that need full PoE on every access port. All PoE ports follow IEEE 802.3af and 802.3at, and time-based PoE lets administrators schedule when each port is powered.",
      "An optional surveillance mode detects ONVIF cameras, places them in a surveillance VLAN and provides a simplified web interface, while Auto Voice VLAN handles VoIP traffic automatically.",
    ],
    keyFeatures: [
      "24 × 10/100/1000BASE-T PoE ports",
      "4 × Gigabit combo RJ45/SFP ports",
      "370W PoE budget, IEEE 802.3af/at",
      "L2+ static routing for inter-VLAN routing",
      "Standard or surveillance mode management interface",
      "Time-based PoE, Auto Voice VLAN, Safeguard Engine, 802.1X and ACLs",
    ],
    specs: [
      ["Ports", "24 × 10/100/1000BASE-T PoE, 4 × Gigabit combo RJ45/SFP"],
      ["PoE standard", "IEEE 802.3af/at"],
      ["PoE budget", "370W"],
      ["Routing", "L2+ static routing"],
      ["Layer 2", "IGMP snooping, port mirroring, STP, LACP, 802.3x flow control"],
      ["Security", "Safeguard Engine, 802.1X, ACL"],
      ["Management modes", "Standard mode or surveillance mode web UI"],
    ],
    benefits: [
      "Full PoE on all 24 access ports",
      "Faster camera setup with surveillance mode",
      "Remote PoE reboot of cameras and access points",
    ],
    useCases: [
      "IP CCTV systems",
      "VoIP phone deployments",
      "Offices and schools with many access points",
      "Retail chains standardising on one access switch",
    ],
    compatibility:
      "Powers IEEE 802.3af/at devices. Surveillance mode works with ONVIF-compatible IP cameras. Combo ports accept Gigabit SFP modules or RJ45 cables.",
    whyChoose:
      "Choose the DGS-1210-28MP when you need a 370W budget across 24 ports. For a lower budget, the DGS-1210-28P offers 193W; for 48 ports, see the DGS-1210-52MP.",
    faq: [
      { q: "What is the PoE budget of the DGS-1210-28MP?", a: "D-Link specifies a 370W PoE budget." },
      { q: "How is the DGS-1210-28MP different from the DGS-1210-28P?", a: "Both have 24 PoE ports and 4 combo ports; the 28MP has a 370W budget against 193W on the 28P." },
      { q: "Does it support fibre?", a: "Yes. Its four combo ports accept Gigabit SFP modules." },
      { q: "What is surveillance mode?", a: "A D-Link management mode that detects ONVIF cameras, puts them in a surveillance VLAN and gives a simplified web UI." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["D-Link DGS-1210-28P", "d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch"],
      ["D-Link DGS-1210-52MP", "d-link-dgs-1210-52mp-48-port-web-smart-poe-switch"],
      ["D-Link DGS-1210-10MP", "d-link-dgs-1210-10mp-8-port-gigabit-smart-managed-poe-switch"],
    ],
    source: "https://www.dlink.com/en/products/dgs-1210-28mp-28-port-gigabit-smart-managed-poe-switch",
    checked: "2026-12-09",
  },
  280: {
    model: "USW-48-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Standard 48 PoE Switch (USW-48-PoE)",
    metaDescription:
      "UniFi Standard 48 PoE: 48 Gigabit ports with 32 PoE+, a 195W PoE budget and four 1G SFP uplinks in a 1U rack switch. Request a quotation from HamtoS.",
    h1: "Ubiquiti UniFi Standard 48 PoE Switch (USW-48-PoE)",
    primaryKeyword: "unifi switch 48 poe",
    secondaryKeywords: ["usw-48-poe", "48 port poe switch", "unifi gigabit poe switch", "rackmount poe switch"],
    intro:
      "The UniFi Standard 48 PoE is a 48-port Gigabit Layer 2 switch from Ubiquiti with thirty-two PoE+ ports and four 1G SFP uplinks.",
    overview: [
      "It gives larger offices a single rack-unit access switch for desks, printers, phones and access points. Thirty-two of the forty-eight RJ45 ports deliver PoE or PoE+ from a 195W budget supplied by an internal 240W power supply.",
      "It is adopted and managed in the UniFi Network application, with a 1.3-inch touchscreen on the front for quick status checks.",
    ],
    keyFeatures: [
      "48 × Gigabit RJ45 ports, 32 with PoE+",
      "4 × 1G SFP ports for fibre uplinks",
      "195W total PoE budget, up to 32W per PoE+ port",
      "104 Gbps switching capacity, 77 Mpps forwarding",
      "Internal 240W power supply",
      "1.3\" touchscreen; 1U rack mount",
    ],
    specs: [
      ["Ports", "48 × 1 GbE RJ45 (32 PoE+), 4 × 1G SFP"],
      ["Total PoE availability", "195W"],
      ["Max. PoE per port", "PoE 15.4W, PoE+ 32W"],
      ["Switching capacity", "104 Gbps"],
      ["Non-blocking throughput", "52 Gbps"],
      ["Forwarding rate", "77 Mpps"],
      ["VLANs / MAC table", "1,000 / 16,000"],
      ["Packet buffer", "1.5 MB"],
      ["Power supply", "Internal AC/DC 240W, 100–240V AC, 50/60 Hz"],
      ["Max. power consumption", "45W without PoE, 240W with PoE output"],
      ["Dimensions", "442 × 285 × 44 mm"],
      ["Weight", "4.5 kg (4.6 kg with brackets)"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Management", "UniFi Network 7.2.94 and later"],
    ],
    benefits: [
      "48 ports and PoE in a single rack unit",
      "Fibre uplinks to other floors or buildings",
      "Managed with the rest of a UniFi network",
    ],
    useCases: [
      "Open-plan offices with many wired desks",
      "Schools and training centres",
      "Hotels and clinics with phones and access points",
      "Access switch in multi-floor UniFi networks",
    ],
    compatibility: UNIFI_COMPAT + " The SFP ports accept 1G SFP modules.",
    whyChoose:
      "Choose the Standard 48 PoE for a high port count with a moderate PoE load. For more PoE power, 10G uplinks or Layer 3, see the Pro 48 PoE or Pro Max 48 PoE.",
    faq: [
      { q: "How many PoE ports does the USW-48-PoE have?", a: "Thirty-two of its forty-eight Gigabit ports support PoE/PoE+." },
      { q: "What is the PoE budget of the UniFi Switch 48 PoE?", a: "Ubiquiti specifies 195W of total PoE." },
      { q: "Does the USW-48-PoE have 10G uplinks?", a: "No. It has four 1G SFP ports. The Pro 48 PoE adds 10G SFP+." },
      { q: "Is the USW-48-PoE a Layer 3 switch?", a: "No. It is a Layer 2 switch; routing is handled by your gateway." },
      { q: "How do I get a price?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Switch Pro 48 PoE", "ubiquiti-usw-pro-48-poe-unifi-switch-pro-48-poe"],
      ["UniFi Pro Max 48 PoE", "ubiquiti-usw-pro-max-48-poe-720w-switch-with-25-gbe-and-poe-output"],
      ["UniFi Standard 24 PoE", "ubiquiti-usw-24-poe-unifi-switch-24-poe"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-48-poe",
    checked: "2026-12-09",
  },
  281: {
    model: "USW-Pro-48-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Pro 48 PoE Layer 3 Switch (USW-Pro-48-PoE)",
    metaDescription:
      "UniFi Pro 48 PoE: 48 Gigabit PoE ports with a 600W budget, 8 PoE++, four 10G SFP+ uplinks and Layer 3 routing. Request a quotation from HamtoS today.",
    h1: "Ubiquiti UniFi Pro 48 PoE Layer 3 Switch (USW-Pro-48-PoE)",
    primaryKeyword: "unifi pro 48 poe",
    secondaryKeywords: ["usw-pro-48-poe", "48 port layer 3 poe switch", "600w poe switch", "10g sfp+ poe switch"],
    intro:
      "The UniFi Pro 48 PoE is a 48-port Gigabit Layer 3 switch from Ubiquiti with PoE on every RJ45 port, a 600W PoE budget and four 10G SFP+ uplinks.",
    overview: [
      "Forty ports supply PoE+ and eight supply PoE++ up to 60W, which covers access points, PTZ cameras and other high-power devices. Four 10G SFP+ ports connect the switch to the core or to servers.",
      "Layer 3 features such as inter-VLAN routing, static routes, DHCP server and DHCP relay run on the switch itself, and a DC input for the UniFi USP-RPS provides power backup.",
    ],
    keyFeatures: [
      "48 × Gigabit RJ45 ports: 40 PoE+, 8 PoE++",
      "4 × 10G SFP+ uplink ports",
      "600W total PoE budget",
      "Layer 3: inter-VLAN routing, 256 static routes, DHCP server and relay",
      "Internal 660W power supply plus USP-RPS DC backup input",
      "1.3\" touchscreen; 1U rack mount",
    ],
    specs: [
      ["Ports", "48 × 1 GbE RJ45 (40 PoE+, 8 PoE++), 4 × 10G SFP+"],
      ["Total PoE availability", "600W"],
      ["Max. PoE per port", "PoE 15.4W, PoE+ 32W, PoE++ 60W"],
      ["Switching capacity", "176 Gbps"],
      ["Non-blocking throughput", "88 Gbps"],
      ["Forwarding rate", "131 Mpps"],
      ["VLANs / MAC table", "1,000 / 16,000"],
      ["Static routes", "256 (IPv4)"],
      ["Packet buffer", "4 MB"],
      ["Power supply", "Internal AC/DC 660W, 100–240V AC; USP-RPS DC input"],
      ["Max. power consumption", "60W without PoE, 660W with PoE output"],
      ["Dimensions", "442 × 400 × 44 mm"],
      ["Weight", "6.2 kg (6.3 kg with brackets)"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Management", "UniFi Network 5.10.5 and later"],
    ],
    benefits: [
      "Large PoE budget for dense access point and camera deployments",
      "10G uplinks avoid bottlenecks to the core",
      "Routing on the switch reduces load on the gateway",
    ],
    useCases: [
      "Main access switch for larger offices",
      "Campus and hotel networks",
      "CCTV networks with PTZ cameras",
      "Server and comms rooms with 10G links",
    ],
    compatibility: UNIFI_COMPAT + " The SFP+ ports accept 10G and 1G SFP modules and direct attach cables.",
    whyChoose:
      "Choose the Pro 48 PoE for 48 PoE ports with Layer 3 and 10G uplinks. If you also need 2.5 GbE ports for Wi-Fi 7 access points, see the Pro Max 48 PoE.",
    faq: [
      { q: "What is the PoE budget of the USW-Pro-48-PoE?", a: "Ubiquiti specifies 600W of total PoE." },
      { q: "How many PoE++ ports does it have?", a: "Eight PoE++ ports at up to 60W; the other forty ports are PoE+." },
      { q: "Is the UniFi Pro 48 PoE a Layer 3 switch?", a: "Yes. It supports inter-VLAN routing, static routing, DHCP server and DHCP relay." },
      { q: "Does it support redundant power?", a: "Yes. It has a DC input for the UniFi USP-RPS." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Pro Max 48 PoE", "ubiquiti-usw-pro-max-48-poe-720w-switch-with-25-gbe-and-poe-output"],
      ["UniFi Standard 48 PoE", "ubiquiti-usw-48-poe-unifi-switch-48-poe"],
      ["UniFi Switch Pro 24 PoE", "ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-pro-48-poe",
    checked: "2026-12-09",
  },
  291: {
    model: "USW-Pro-HD-24-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Pro HD 24 PoE Switch (USW-Pro-HD-24-PoE)",
    metaDescription:
      "UniFi Pro HD 24 PoE: 22 × 2.5 GbE and 2 × 10 GbE PoE++ ports, 600W PoE, four 10G SFP+ uplinks and Layer 3 routing. Request a quotation from HamtoS.",
    h1: "Ubiquiti UniFi Pro HD 24 PoE Layer 3 Switch (USW-Pro-HD-24-PoE)",
    primaryKeyword: "unifi pro hd 24 poe",
    secondaryKeywords: ["usw-pro-hd-24-poe", "2.5g poe++ switch", "10gbe poe switch", "wifi 7 poe switch"],
    intro:
      "The UniFi Pro HD 24 PoE is a 24-port multi-gigabit Layer 3 switch from Ubiquiti with PoE++ on every RJ45 port, a 600W PoE budget and four 10G SFP+ uplinks.",
    overview: [
      "Twenty-two ports run at 2.5 GbE and two at 10 GbE, all with PoE++ up to 64W, so the switch can power and feed the fastest Wi-Fi 7 access points over copper. Four 10G SFP+ ports provide uplinks to the core.",
      "Layer 3 routing, Etherlighting port lights, a 1.3-inch touchscreen and a DC input for the UniFi USP-RPS backup make it suited to demanding, high-density installations.",
    ],
    keyFeatures: [
      "22 × 2.5 GbE RJ45 and 2 × 10 GbE RJ45, all PoE++",
      "4 × 10G SFP+ ports",
      "600W total PoE budget, up to 64W per port",
      "Layer 3: inter-VLAN routing, 256 static routes, DHCP server and relay",
      "Etherlighting and 1.3\" touchscreen",
      "Internal 660W power supply plus USP-RPS DC backup input",
    ],
    specs: [
      ["Ports", "22 × 2.5 GbE RJ45, 2 × 10 GbE RJ45 (all PoE++), 4 × 10G SFP+"],
      ["Total PoE availability", "600W"],
      ["Max. PoE per port", "PoE 15.4W, PoE+ 30W, PoE++ 64W"],
      ["Switching capacity", "230 Gbps"],
      ["Non-blocking throughput", "115 Gbps"],
      ["Forwarding rate", "171 Mpps"],
      ["VLANs / MAC table", "1,000 / 32,000"],
      ["Static routes", "256 (IPv4)"],
      ["Packet buffer", "2 MB"],
      ["Power supply", "Internal AC/DC 660W, 100–240V AC; USP-RPS DC input"],
      ["Max. power consumption", "60W without PoE, 660W with PoE output"],
      ["Dimensions", "442 × 400 × 44 mm"],
      ["Weight", "6.2 kg (6.3 kg with brackets)"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Management", "UniFi Network 9.0.114 and later"],
    ],
    benefits: [
      "Multi-gigabit PoE++ on every port for Wi-Fi 7 access points",
      "Two 10 GbE copper ports for the fastest APs or servers",
      "Power backup option for critical sites",
    ],
    useCases: [
      "High-density Wi-Fi 7 deployments",
      "Stadiums, conference centres and campuses",
      "Offices with multi-gigabit workstations",
      "Core-to-edge UniFi networks with 10G uplinks",
    ],
    compatibility: UNIFI_COMPAT + " 2.5 GbE ports also run at 1G, 100M and 10M; 10 GbE RJ45 ports at 5G, 2.5G, 1G and 100M; SFP+ ports accept 10G and 1G modules.",
    whyChoose:
      "Choose the Pro HD 24 PoE when every port needs multi-gigabit speed and high PoE power. For Gigabit-only ports, the Pro 24 PoE costs less.",
    faq: [
      { q: "How many 2.5 GbE ports does the USW-Pro-HD-24-PoE have?", a: "Twenty-two 2.5 GbE ports plus two 10 GbE RJ45 ports, all with PoE++." },
      { q: "What is the PoE budget?", a: "Ubiquiti specifies 600W of total PoE, up to 64W per port." },
      { q: "Is it a Layer 3 switch?", a: "Yes. It supports inter-VLAN routing, static routing, DHCP server and DHCP relay." },
      { q: "Which UniFi Network version does it need?", a: "Ubiquiti lists UniFi Network 9.0.114 or later." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Pro Max 24 PoE", "ubiquiti-usw-pro-max-24-poe-400w-24-port-layer-3-etherlighting-switch"],
      ["UniFi Switch Pro 24 PoE", "ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe"],
      ["UniFi Switch Aggregation", "ubiquiti-usw-aggregation-unifi-switch-aggregation"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-pro-hd-24-poe",
    checked: "2026-12-09",
  },
  243: {
    model: "USW-Pro-8-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Pro 8 PoE Layer 3 Switch (USW-Pro-8-PoE)",
    metaDescription:
      "UniFi Pro 8 PoE: compact Layer 3 switch with 8 Gigabit PoE ports (2 PoE++), a 120W budget and two 10G SFP+ uplinks. Request a quotation from HamtoS.",
    h1: "Ubiquiti UniFi Pro 8 PoE Layer 3 Switch (USW-Pro-8-PoE)",
    primaryKeyword: "unifi pro 8 poe",
    secondaryKeywords: ["usw-pro-8-poe", "8 port layer 3 poe switch", "compact 10g poe switch", "unifi desktop switch"],
    intro:
      "The UniFi Pro 8 PoE is a compact 8-port Gigabit Layer 3 switch from Ubiquiti with PoE on every port and two 10G SFP+ uplinks.",
    overview: [
      "Six ports supply PoE+ and two supply PoE++ up to 64W from a 120W budget, enough for a small cluster of access points, cameras or a high-power device. The two 10G SFP+ ports give a fast link back to the main network.",
      "It sits on a desk or mounts on a wall, has a 1.3-inch touchscreen, and runs Layer 3 features such as inter-VLAN routing and DHCP server from the UniFi Network application.",
    ],
    keyFeatures: [
      "8 × Gigabit RJ45 ports: 6 PoE+, 2 PoE++",
      "2 × 10G SFP+ ports",
      "120W total PoE budget, up to 64W on PoE++ ports",
      "Layer 3: inter-VLAN routing, 256 static routes, DHCP server and relay",
      "Internal 150W power supply",
      "Compact desktop or wall mount; 1.3\" touchscreen",
    ],
    specs: [
      ["Ports", "8 × 1 GbE RJ45 (6 PoE+, 2 PoE++), 2 × 10G SFP+"],
      ["Total PoE availability", "120W"],
      ["Max. PoE per port", "PoE 15.4W, PoE+ 32W, PoE++ 64W"],
      ["Switching capacity", "56 Gbps"],
      ["Non-blocking throughput", "28 Gbps"],
      ["Forwarding rate", "42 Mpps"],
      ["VLANs / MAC table", "1,000 / 16,000"],
      ["Static routes", "256 (IPv4)"],
      ["Power supply", "Internal AC/DC 150W, 100–240V AC"],
      ["Max. power consumption", "30W without PoE, 150W with PoE output"],
      ["Dimensions", "200 × 248 × 44 mm"],
      ["Weight", "2.1 kg"],
      ["Operating temperature", "-5 to 45 °C"],
      ["Management", "UniFi Network 7.5.176 and later"],
    ],
    benefits: [
      "Layer 3 and 10G uplinks in a small switch",
      "PoE++ for high-power access points or cameras",
      "Fits where there is no rack",
    ],
    useCases: [
      "Small offices and branch sites",
      "Meeting rooms and remote floors",
      "Retail stores with cameras and Wi-Fi",
      "Home offices on UniFi",
    ],
    compatibility: UNIFI_COMPAT + " The SFP+ ports accept 10G and 1G SFP modules.",
    whyChoose:
      "Choose the Pro 8 PoE when a small site needs Layer 3, 10G uplinks and PoE++ without a rack. For 2.5 GbE ports, see the Enterprise 8 PoE.",
    faq: [
      { q: "How many PoE ports does the USW-Pro-8-PoE have?", a: "All eight: six PoE+ and two PoE++ up to 64W." },
      { q: "What is the PoE budget?", a: "Ubiquiti specifies 120W of total PoE." },
      { q: "Can it be wall-mounted?", a: "Yes. Ubiquiti lists compact desktop and wall mounting." },
      { q: "Is the UniFi Pro 8 PoE a Layer 3 switch?", a: "Yes. It supports inter-VLAN routing, static routing, DHCP server and DHCP relay." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Enterprise 8 PoE", "ubiquiti-usw-enterprise-8-poe-switch-enterprise"],
      ["UniFi Switch Lite 8 PoE", "ubiquiti-usw-lite-8-poe-unifi-switch-lite-8-poe"],
      ["UniFi Pro Max 16 PoE", "ubiquiti-usw-pro-max-16-poe-180w-16-port-layer-3-switch"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-pro-8-poe",
    checked: "2026-12-09",
  },
  269: {
    model: "USW-Enterprise-8-PoE",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti USW-Enterprise-8-PoE UniFi 2.5G PoE Switch",
    metaDescription:
      "UniFi Enterprise 8 PoE: 8 × 2.5 GbE PoE+ ports, a 120W budget, two 10G SFP+ uplinks and Layer 3 in a compact desktop switch. Request a quotation from HamtoS.",
    h1: "Ubiquiti UniFi Enterprise 8 PoE Layer 3 Switch (USW-Enterprise-8-PoE)",
    primaryKeyword: "unifi enterprise 8 poe",
    secondaryKeywords: ["usw-enterprise-8-poe", "8 port 2.5g poe switch", "compact layer 3 switch", "10g sfp+ desktop switch"],
    intro:
      "The UniFi Enterprise 8 PoE is a compact Layer 3 switch from Ubiquiti with eight 2.5 GbE PoE+ ports and two 10G SFP+ uplinks.",
    overview: [
      "All eight RJ45 ports run at up to 2.5 Gbps and supply PoE+ from a 120W budget, which suits Wi-Fi 6 and Wi-Fi 6E access points that can use more than Gigabit. The two SFP+ ports link back to the network at 10 Gbps.",
      "It is a desktop switch with a 1.3-inch touchscreen, managed in the UniFi Network application with Layer 3 features such as inter-VLAN routing and DHCP server.",
    ],
    keyFeatures: [
      "8 × 2.5 GbE RJ45 ports, all PoE+",
      "2 × 10G SFP+ ports",
      "120W total PoE budget, up to 32W per port",
      "Layer 3: inter-VLAN routing, 256 static routes, DHCP server",
      "Internal 150W power supply",
      "Compact desktop design with 1.3\" touchscreen",
    ],
    specs: [
      ["Ports", "8 × 2.5 GbE RJ45 (all PoE+), 2 × 10G SFP+"],
      ["Total PoE availability", "120W"],
      ["Max. PoE per port", "PoE+ 32W"],
      ["Switching capacity", "80 Gbps"],
      ["Non-blocking throughput", "40 Gbps"],
      ["Forwarding rate", "60 Mpps"],
      ["VLANs / MAC table", "1,000 / 16,000"],
      ["Static routes", "256 (IPv4)"],
      ["Power supply", "Internal AC/DC 150W, 100–240V AC"],
      ["Max. power consumption", "30W without PoE, 150W with PoE output"],
      ["Dimensions", "200 × 248 × 44 mm"],
      ["Weight", "2.4 kg"],
      ["Operating temperature", "-5 to 45 °C"],
      ["Management", "UniFi Network 6.3.51 and later"],
    ],
    benefits: [
      "Multi-gigabit to every device on a small switch",
      "10G uplinks for a fast backbone link",
      "Routing on the switch for small segmented networks",
    ],
    useCases: [
      "Small offices with Wi-Fi 6/6E access points",
      "Creative studios with fast workstations",
      "Branch sites needing 10G to a NAS or server",
      "Meeting and training rooms",
    ],
    compatibility: UNIFI_COMPAT + " The 2.5 GbE ports also run at 1G, 100M and 10M; the SFP+ ports accept 10G and 1G modules.",
    whyChoose:
      "Choose the Enterprise 8 PoE when a small site needs 2.5 GbE PoE ports and 10G uplinks. Ubiquiti now lists this model under its vintage range, so ask HamtoS about current availability.",
    faq: [
      { q: "How fast are the ports on the USW-Enterprise-8-PoE?", a: "All eight RJ45 ports support up to 2.5 Gbps, and the two SFP+ ports support 10 Gbps." },
      { q: "What is the PoE budget?", a: "Ubiquiti specifies 120W of total PoE, up to 32W per port." },
      { q: "Is it a Layer 3 switch?", a: "Yes. It supports inter-VLAN routing, static routing and DHCP server." },
      { q: "Is the Enterprise 8 PoE still current?", a: "Ubiquiti lists it in its vintage range. HamtoS will confirm availability when you request a quote." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Pro 8 PoE", "ubiquiti-usw-pro-8-poe-port-managed-layer-3-gigabit-poe-switch"],
      ["UniFi Pro Max 16 PoE", "ubiquiti-usw-pro-max-16-poe-180w-16-port-layer-3-switch"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-enterprise-8-poe",
    checked: "2026-12-09",
  },
  284: {
    model: "USW-Aggregation",
    brand: "Ubiquiti",
    brandId: 27,
    metaTitle: "Ubiquiti UniFi Aggregation 10G SFP+ Switch (USW-Aggregation)",
    metaDescription:
      "UniFi Aggregation: 8-port 10G SFP+ switch with 160 Gbps capacity for linking UniFi switches, servers and storage at 10G. Request a quotation from HamtoS.",
    h1: "Ubiquiti UniFi Aggregation 8-Port 10G SFP+ Switch (USW-Aggregation)",
    primaryKeyword: "unifi aggregation switch",
    secondaryKeywords: ["usw-aggregation", "8 port 10g sfp+ switch", "10g aggregation switch", "unifi 10g switch"],
    intro:
      "The UniFi Aggregation is an 8-port 10G SFP+ switch from Ubiquiti for connecting access switches, servers and storage at 10 Gbps.",
    overview: [
      "It sits at the centre of a UniFi network and aggregates the 10G uplinks of several access switches, or connects a gateway, NAS and servers over fibre or direct attach cables. Eight SFP+ ports give 160 Gbps of switching capacity.",
      "The switch is a compact 1U unit with a low 36W maximum power draw and a 1.3-inch touchscreen, managed in the UniFi Network application.",
    ],
    keyFeatures: [
      "8 × 10G SFP+ ports (also 1G)",
      "160 Gbps switching capacity, 119 Mpps forwarding",
      "1,000 VLANs, 16,000 MAC addresses",
      "36W maximum power consumption including SFP modules",
      "1.3\" touchscreen; 1U rack mount",
      "Managed in UniFi Network",
    ],
    specs: [
      ["Ports", "8 × 10G SFP+ (10G/1G)"],
      ["Switching capacity", "160 Gbps"],
      ["Non-blocking throughput", "80 Gbps"],
      ["Forwarding rate", "119 Mpps"],
      ["VLANs / MAC table", "1,000 / 16,000"],
      ["Packet buffer", "1.5 MB"],
      ["Power supply", "Internal AC/DC 36W, 100–240V AC"],
      ["Max. power consumption", "36W including SFP modules"],
      ["Dimensions", "442 × 120 × 43.7 mm"],
      ["Weight", "2.6 kg (2.7 kg with brackets)"],
      ["Operating temperature", "-5 to 40 °C"],
      ["Management", "UniFi Network 5.14.12 and later"],
    ],
    benefits: [
      "Removes 1G bottlenecks between switches",
      "Fast links to NAS, servers and gateways",
      "Low power and a short-depth chassis",
    ],
    useCases: [
      "Aggregating 10G uplinks from several UniFi access switches",
      "Small server rooms with 10G storage",
      "Multi-building fibre backbones",
      "Video production and backup networks",
    ],
    compatibility:
      "Managed from the UniFi Network application (on a UniFi Cloud Gateway, UniFi OS Server or self-hosted). Ports accept 10G and 1G SFP/SFP+ modules and direct attach cables. No PoE and no RJ45 ports.",
    whyChoose:
      "Choose the UniFi Aggregation to tie several 10G-capable UniFi switches together. For more ports or 25G, look at UniFi's Pro Aggregation range.",
    faq: [
      { q: "How many ports does the USW-Aggregation have?", a: "Eight 10G SFP+ ports, which also accept 1G modules." },
      { q: "Does the UniFi Aggregation have RJ45 ports?", a: "No. All ports are SFP+; use RJ45 SFP+ modules if you need copper." },
      { q: "Does it support PoE?", a: "No. It is an aggregation switch without PoE." },
      { q: "What is its switching capacity?", a: "Ubiquiti specifies 160 Gbps." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["UniFi Switch Pro 24 PoE", "ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe"],
      ["UniFi Switch Pro 48 PoE", "ubiquiti-usw-pro-48-poe-unifi-switch-pro-48-poe"],
      ["UniFi Pro HD 24 PoE", "ubiquiti-usw-pro-hd-24-poe-600w-pro-hd-24-poe-switch"],
    ],
    source: "https://techspecs.ui.com/unifi/switching/usw-aggregation",
    checked: "2026-12-09",
  },
  90: {
    model: "SG3428XMP",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada SG3428XMP 24-Port PoE+ Switch with 10G SFP+",
    metaDescription:
      "TP-Link Omada SG3428XMP: 24 Gigabit PoE+ ports, a 384W PoE budget and four 10G SFP+ slots in an L2+ managed switch. Request a quotation from HamtoS.",
    h1: "TP-Link Omada SG3428XMP 24-Port Gigabit PoE+ L2+ Managed Switch",
    primaryKeyword: "tp-link sg3428xmp",
    secondaryKeywords: ["tl-sg3428xmp", "24 port poe+ managed switch", "omada poe switch", "10g sfp+ poe switch"],
    intro:
      "The TP-Link Omada SG3428XMP is a 24-port Gigabit L2+ managed switch with PoE+ on every RJ45 port and four 10G SFP+ uplink slots.",
    overview: [
      "All 24 ports supply 802.3af/at PoE+ at up to 30W each from a 384W budget, enough to power a full set of access points, cameras and phones. Four 10G SFP+ slots connect the switch to the core or to an aggregation switch.",
      "It can be managed standalone by web, CLI and SNMP, or adopted into an Omada controller for zero-touch provisioning, batch configuration and cloud access.",
    ],
    keyFeatures: [
      "24 × Gigabit RJ45 PoE+ ports (802.3af/at, up to 30W each)",
      "4 × 10G SFP+ slots",
      "384W PoE budget with Fast PoE and Perpetual PoE",
      "L2+ features: 48 static routes, DHCP server and relay",
      "802.1X, ACLs, IP-MAC-port binding and DHCP snooping",
      "Omada SDN, web GUI, CLI and SNMP management",
    ],
    specs: [
      ["Ports", "24 × 10/100/1000 Mbps RJ45 PoE+, 4 × 10G SFP+"],
      ["Console", "1 × RJ45, 1 × Micro-USB"],
      ["PoE", "802.3af/at, up to 30W per port, 384W budget"],
      ["Switching capacity", "128 Gbps"],
      ["Forwarding rate", "95.23 Mpps"],
      ["MAC address table", "16K"],
      ["Packet buffer", "12 Mbit"],
      ["Static routes", "48 IPv4/IPv6"],
      ["Fans", "2"],
      ["Power supply", "100–240V AC, 50/60 Hz"],
      ["Dimensions", "440 × 330 × 44 mm"],
      ["Operating temperature", "-5 to 45 °C"],
      ["Certifications", "CE, FCC"],
    ],
    benefits: [
      "Full PoE+ on all 24 ports",
      "10G uplinks for growing Wi-Fi and camera traffic",
      "Central management with other Omada devices",
    ],
    useCases: [
      "Offices with Omada access points and IP phones",
      "IP camera networks",
      "Hotels and schools",
      "Access layer of an Omada SDN network",
    ],
    compatibility:
      "Works standalone or with the Omada Software, Hardware or Cloud-Based Controller. Powers any 802.3af/at PoE device; SFP+ slots accept 10G and 1G SFP modules.",
    whyChoose:
      "Choose the SG3428XMP when you need 24 PoE+ ports with 10G uplinks. For 48 PoE+ ports, see the SG3452XP.",
    faq: [
      { q: "Is the SG3428XMP the same as the TL-SG3428XMP?", a: "Yes. TP-Link now sells this Omada model as SG3428XMP; the earlier name carried the TL- prefix." },
      { q: "What is the PoE budget of the SG3428XMP?", a: "TP-Link specifies 384W, up to 30W per port." },
      { q: "How many 10G ports does it have?", a: "Four 10G SFP+ slots." },
      { q: "Does it support static routing?", a: "Yes. It is an L2+ switch with up to 48 IPv4/IPv6 static routes." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["TP-Link Omada SG3452XP", "tplink-tl-sg3452xp-48-port-poe-managed-switch"],
      ["TP-Link TL-SG3428MP", "tplink-tl-sg3428mp-jetstream-28-port-gigabit-l2-managed-switch-with-24-port-poe"],
      ["TP-Link TL-SG3428", "tplink-tl-sg3428-jetstream-24-port-gigabit-l2-managed-switch-with-4-sfp-slots"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-access-plus/sg3428xmp/",
    checked: "2026-12-09",
  },
  120: {
    model: "SG3452P",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada SG3452P 52-Port Gigabit PoE+ Managed Switch",
    metaDescription:
      "TP-Link Omada SG3452P: 48 Gigabit PoE+ ports with a 384W budget plus four SFP slots in an L2+ managed switch. Request a quotation from HamtoS for your site.",
    h1: "TP-Link Omada SG3452P 52-Port Gigabit L2+ Managed Switch with 48 PoE+",
    primaryKeyword: "tp-link sg3452p",
    secondaryKeywords: ["tl-sg3452p", "48 port poe+ switch", "omada managed poe switch", "l2+ poe switch"],
    intro:
      "The TP-Link Omada SG3452P is a 52-port Gigabit L2+ managed switch with 48 PoE+ ports and four Gigabit SFP slots.",
    overview: [
      "All 48 RJ45 ports support 802.3af/at PoE+ at up to 30W each, sharing a 384W budget, and the four SFP slots provide Gigabit fibre uplinks. It suits large access deployments where many devices draw modest power.",
      "Management is by web, CLI and SNMP, or centrally through an Omada controller. It also supports ONVIF and Dying Gasp for surveillance and monitoring use.",
    ],
    keyFeatures: [
      "48 × Gigabit RJ45 PoE+ ports (802.3af/at, up to 30W each)",
      "4 × Gigabit SFP slots",
      "384W PoE budget with Fast PoE and Perpetual PoE",
      "L2+ features: 48 static routes, DHCP server and relay",
      "802.1X, ACLs, IP-MAC-port binding and DHCP snooping",
      "Omada SDN, web GUI, CLI, SNMP and ONVIF support",
    ],
    specs: [
      ["Ports", "48 × 10/100/1000 Mbps RJ45 PoE+, 4 × Gigabit SFP"],
      ["Console", "1 × RJ45, 1 × Micro-USB"],
      ["PoE", "802.3af/at, up to 30W per port, 384W budget"],
      ["Switching capacity", "104 Gbps"],
      ["Forwarding rate", "77.38 Mpps"],
      ["MAC address table", "16K"],
      ["Packet buffer", "12 Mbit"],
      ["Static routes", "48"],
      ["Fans", "3"],
      ["Power supply", "100–240V AC, 50/60 Hz"],
      ["Dimensions", "440 × 330 × 44 mm"],
      ["Operating temperature", "-5 to 45 °C"],
      ["Controller requirement", "Omada Software/Hardware Controller 5.15.20+, Cloud-Based 5.15.22+"],
    ],
    benefits: [
      "48 PoE+ ports in one rack unit",
      "Fibre uplinks for longer runs",
      "Central management with other Omada devices",
    ],
    useCases: [
      "Large offices with many IP phones",
      "IP camera deployments",
      "Schools and hotels",
      "Access layer in Omada networks",
    ],
    compatibility:
      "Works standalone or with Omada Software, Hardware (5.15.20 or later) or Cloud-Based (5.15.22 or later) controllers. Powers any 802.3af/at PoE device; SFP slots accept Gigabit SFP modules.",
    whyChoose:
      "Choose the SG3452P for 48 PoE+ ports with Gigabit uplinks. If you need 10G uplinks and a 500W budget, see the SG3452XP.",
    faq: [
      { q: "Is the SG3452P the same as the TL-SG3452P?", a: "Yes. TP-Link now sells this Omada model as SG3452P; the earlier name carried the TL- prefix." },
      { q: "What is the PoE budget of the SG3452P?", a: "TP-Link specifies 384W, up to 30W per port." },
      { q: "Does the SG3452P have 10G uplinks?", a: "No. It has four Gigabit SFP slots. The SG3452XP has 10G SFP+." },
      { q: "Which Omada controller version is needed?", a: "Version 5.15.20 or later for software and hardware controllers, 5.15.22 or later for the cloud controller." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["TP-Link Omada SG3452XP", "tplink-tl-sg3452xp-48-port-poe-managed-switch"],
      ["TP-Link TL-SG3452", "tplink-tl-sg3452-jetstream-48-port-gigabit-l2-managed-switch-with-4-sfp-slots"],
      ["TP-Link Omada SG3428XMP", "tplink-tl-sg3428xmp-jetstream-24-port-gigabit-l2-poe-switch-with-4x-10ge-sfp"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-access/sg3452p/",
    checked: "2026-12-09",
  },
  165: {
    model: "SG3218XP-M2",
    brand: "TP-Link",
    brandId: 26,
    metaTitle: "TP-Link Omada SG3218XP-M2 16-Port 2.5G PoE Switch, 10G SFP+",
    metaDescription:
      "TP-Link Omada SG3218XP-M2: 16 × 2.5G ports with PoE+ and PoE++, a 240W budget and two 10G SFP+ slots in an L2+ managed switch. Request a quotation.",
    h1: "TP-Link Omada SG3218XP-M2 16-Port 2.5G L2+ Managed PoE Switch",
    primaryKeyword: "tp-link sg3218xp-m2",
    secondaryKeywords: ["16 port 2.5g poe switch", "omada 2.5g poe switch", "poe++ managed switch", "multi-gigabit poe switch"],
    intro:
      "The TP-Link Omada SG3218XP-M2 is a 16-port 2.5G L2+ managed switch with PoE on every RJ45 port and two 10G SFP+ uplink slots.",
    overview: [
      "Four ports supply 802.3bt PoE++ up to 90W and twelve supply PoE+ up to 30W, from a 240W budget, so it can power Wi-Fi 6/6E and Wi-Fi 7 access points and run them at 2.5 Gbps. Two 10G SFP+ slots link the switch to the core.",
      "It can be managed standalone or adopted into an Omada controller for zero-touch provisioning and central monitoring.",
    ],
    keyFeatures: [
      "16 × 2.5G RJ45 ports: 4 PoE++ (up to 90W), 12 PoE+ (up to 30W)",
      "2 × 10G SFP+ slots",
      "240W PoE budget with Fast PoE and Perpetual PoE",
      "L2+ features: 48 static routes, DHCP server and relay",
      "802.1X, ACLs and DHCP snooping",
      "Omada SDN, web GUI, CLI and SNMP management",
    ],
    specs: [
      ["Ports", "16 × 2.5 Gbps RJ45 (4 PoE++, 12 PoE+), 2 × 10G SFP+"],
      ["Console", "1 × RJ45, 1 × Micro-USB"],
      ["PoE", "802.3af/at/bt; PoE++ up to 90W, PoE+ up to 30W; 240W budget"],
      ["Switching capacity", "120 Gbps"],
      ["Forwarding rate", "89.28 Mpps"],
      ["MAC address table", "16K"],
      ["Packet buffer", "12 Mbit"],
      ["Static routes", "48 IPv4/IPv6"],
      ["Fans", "2"],
      ["Power supply", "100–240V AC, 50/60 Hz"],
      ["Dimensions", "440 × 180 × 44 mm"],
      ["Operating temperature", "-5 to 50 °C"],
      ["Controller requirement", "Omada Software/Hardware Controller 5.15.20+, Cloud-Based 5.15.22+"],
    ],
    benefits: [
      "Multi-gigabit PoE for current Wi-Fi access points",
      "PoE++ ports for high-power devices",
      "10G uplinks to the core",
    ],
    useCases: [
      "Wi-Fi 6E and Wi-Fi 7 access point deployments",
      "Offices with PTZ cameras or high-power PoE devices",
      "Small and medium businesses moving to multi-gigabit",
      "Access layer in Omada networks",
    ],
    compatibility:
      "Works standalone or with Omada Software, Hardware (5.15.20 or later) or Cloud-Based (5.15.22 or later) controllers. Powers 802.3af/at devices on all ports and 802.3bt devices on the four PoE++ ports; SFP+ slots accept 10G and 1G modules.",
    whyChoose:
      "Choose the SG3218XP-M2 for 2.5G PoE to every access point with 10G uplinks. For 24 multi-gig ports without PoE, see the SG3428X-M2.",
    faq: [
      { q: "How many PoE++ ports does the SG3218XP-M2 have?", a: "Four 802.3bt PoE++ ports up to 90W; the other twelve ports are PoE+ up to 30W." },
      { q: "What is the total PoE budget?", a: "TP-Link specifies 240W." },
      { q: "How fast are the RJ45 ports?", a: "All sixteen support up to 2.5 Gbps." },
      { q: "What uplinks does it have?", a: "Two 10G SFP+ slots." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["TP-Link Omada SG3428X-M2", "tplink-sg3428x-m2-jetstream-24-port-25g-l2-managed-switch-with-4-10ge-sfp-slots"],
      ["TP-Link SG3210X-M2", "tplink-sg3210x-m2-omada-8-port-25g-l2-managed-switch"],
      ["TP-Link SG2210XMP-M2", "tplink-sg2210xmpm2-omada-8port-25gbaset-210ge-sfp-smart-switch-with-8port-poe"],
    ],
    source: "https://www.omadanetworks.com/en/business-networking/omada-switch-access-pro/sg3218xp-m2/",
    checked: "2026-12-09",
  },
  357: {
    model: "GWN7802P",
    brand: "Grandstream",
    brandId: 29,
    metaTitle: "Grandstream GWN7802P 16-Port Gigabit PoE Managed Switch",
    metaDescription:
      "Grandstream GWN7802P: 16 Gigabit PoE ports with a 240W budget, SFP uplinks and Layer 2+ management via GWN Manager or GDMS cloud. Request a quotation.",
    h1: "Grandstream GWN7802P 16-Port Gigabit Layer 2+ Managed PoE Switch",
    primaryKeyword: "grandstream gwn7802p",
    secondaryKeywords: ["16 port poe managed switch", "gwn7800 series", "layer 2+ poe switch", "grandstream poe switch"],
    intro:
      "The Grandstream GWN7802P is a 16-port Gigabit Layer 2+ managed switch with PoE on every copper port and a 240W PoE budget.",
    overview: [
      "It fits mid-sized offices, clinics and hotels that run Grandstream IP phones, access points and cameras. All sixteen ports support 802.3af/at PoE at up to 30W each, powered by an integrated 270W supply, and SFP ports provide fibre uplinks.",
      "It can be managed by web, CLI and SNMP, or centrally through Grandstream's GWN Manager or GDMS Networking together with GWN routers and access points.",
    ],
    keyFeatures: [
      "16 × Gigabit RJ45 PoE ports (802.3af/at, up to 30W each)",
      "Gigabit SFP uplink ports",
      "240W total PoE output",
      "Layer 2+ with IPv4 and IPv6 static routing",
      "4K VLANs, voice VLAN, QinQ, STP/RSTP/MSTP",
      "802.1X, RADIUS/TACACS+, DHCP snooping, ARP inspection",
    ],
    specs: [
      ["Ports", "16 × Gigabit RJ45 (all PoE), Gigabit SFP uplinks"],
      ["PoE", "IEEE 802.3af/at, up to 30W per port"],
      ["Total PoE output", "240W"],
      ["Switching capacity", "40 Gbps"],
      ["Non-blocking throughput", "20 Gbps"],
      ["Forwarding rate", "29.76 Mpps"],
      ["MAC address table", "8K"],
      ["VLANs", "4K"],
      ["Integrated power supply", "270W"],
      ["Weight", "3 kg"],
      ["Operating temperature", "0 to 45 °C"],
    ],
    benefits: [
      "Powers a mid-sized phone and Wi-Fi deployment from one switch",
      "Fibre uplinks between floors or buildings",
      "Central management with other Grandstream networking",
    ],
    useCases: [
      "Mid-sized offices with Grandstream IP phones",
      "Clinics and hotels",
      "Schools",
      "CCTV networks",
    ],
    compatibility:
      "Powers any IEEE 802.3af/at PoE device. Manageable with GWN Manager, GDMS Networking and Grandstream GWN routers, as well as by web UI, CLI and SNMP.",
    whyChoose:
      "Choose the GWN7802P when 8 ports are too few and 24 too many. For 8 or 24 PoE ports, see the GWN7801P or GWN7803P.",
    faq: [
      { q: "What is the PoE budget of the GWN7802P?", a: "Grandstream's datasheet lists 240W of total PoE output, up to 30W per port." },
      { q: "How many PoE ports does it have?", a: "All sixteen Gigabit RJ45 ports support PoE." },
      { q: "Can it be managed from the cloud?", a: "Yes, with Grandstream's GDMS Networking, or locally with GWN Manager." },
      { q: "Is the GWN7802P a Layer 3 switch?", a: "It is Layer 2+, with static routing. Grandstream's GWN7812P is the Layer 3 model." },
      { q: "How do I request a quotation?", a: "Use the Request a Quote button on this page and HamtoS will reply with pricing and availability." },
    ],
    related: [
      ["Grandstream GWN7801P", "grandstream-gwn7801p-8-port-gigabit-managed-poe-network-switch"],
      ["Grandstream GWN7803P", "grandstream-gwn7803p-enterprise-layer-2-managed-network-switch"],
      ["Grandstream GWN7812P", "grandstream-gwn7812p-enterprise-layer-3-managed-poe-network-switch"],
    ],
    source: "https://www.grandstream.com/products/networking-solutions/network-switches/product/gwn7801p_gwn7802p_gwn7803p",
    checked: "2026-12-09",
  },
}

export function getProductContent(id: string | number | undefined | null): ProductContent | undefined {
  if (id === undefined || id === null || id === "") return undefined
  return PRODUCT_CONTENT[Number(id)]
}
