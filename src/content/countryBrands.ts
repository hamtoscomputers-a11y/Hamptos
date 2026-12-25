/**
 * The four brands promoted in each African market, in the order Ikshama set on
 * 25 Dec 2026, with six models each. Shown at the top of the country pages
 * (/kenya#ubiquiti and so on) and linked from the brand pages.
 *
 * Specifications live once, in MODELS, and are copied from the product pages
 * on this site, which were checked against the manufacturers' own pages. The
 * text around them is written per country and never reused: a page that only
 * swaps the country name is a doorway page.
 *
 * No prices, stock levels, warranty terms or country-specific authorization.
 */

export type RangeBrand = "ubiquiti" | "tp-link" | "ruijie-reyee" | "grandstream" | "d-link"

/** Brand names as the product listings write them. */
export const RANGE_BRAND_NAMES: Record<RangeBrand, string> = {
  ubiquiti: "Ubiquiti",
  "tp-link": "TP-Link",
  "ruijie-reyee": "Ruijie Reyee",
  grandstream: "Grandstream",
  "d-link": "D-Link",
}

interface RangeModel {
  href: string
  name: string
  spec: string
}

const erp = (slug: string, name: string, spec: string): RangeModel => ({ href: `/product/${slug}`, name, spec })
const own = (path: string, name: string, spec: string): RangeModel => ({ href: `/brand/${path}`, name, spec })

export const MODELS = {
  // Ubiquiti
  u6plus: own("ubiquiti/u6-plus", "UniFi U6+", "Wi-Fi 6 ceiling AP, Gigabit port, 9 W on standard PoE"),
  u6pro: own("ubiquiti/u6-pro", "UniFi U6-Pro", "Wi-Fi 6 ceiling AP, 4.8 Gbps on 5 GHz, IP54, 13 W on standard PoE"),
  u6mesh: own("ubiquiti/u6-mesh", "UniFi U6-Mesh", "Indoor/outdoor Wi-Fi 6 AP, IPX5, wall, pole or tabletop mount"),
  u7lite: own("ubiquiti/u7-lite", "UniFi U7-Lite", "Wi-Fi 7 ceiling AP, 2.5 GbE port, 13 W on standard PoE"),
  u7pro: own("ubiquiti/u7-pro", "UniFi U7-Pro", "Tri-band Wi-Fi 7 with 6 GHz, 2.5 GbE port, PoE+, 300+ clients"),
  u7outdoor: own("ubiquiti/u7-outdoor", "UniFi U7-Outdoor", "Outdoor Wi-Fi 7 AP, IPX6, directional antenna, PoE+"),
  ubb: own("ubiquiti/ubb", "UniFi Building Bridge (UBB)", "60 GHz point-to-point link up to 500 m, with a 5 GHz backup radio"),
  ucgultra: own("ubiquiti/ucg-ultra", "UniFi Cloud Gateway Ultra", "Gateway and controller, 1 Gbps with IDS/IPS on, 30+ UniFi devices"),
  uxglite: own("ubiquiti/uxg-lite", "UniFi Gateway Lite", "One WAN and one LAN port, 1 Gbps with IDS/IPS on, needs a separate controller"),
  udmpro: own("ubiquiti/udm-pro", "UniFi Dream Machine Pro", "Rack gateway, 3.5 Gbps with IDS/IPS on, two 10G SFP+ ports, camera storage bay"),
  udmse: own("ubiquiti/udm-se", "UniFi Dream Machine SE", "Rack gateway, 3.5 Gbps with IDS/IPS on, eight PoE ports with a 180 W budget"),
  udmpromax: erp("ubiquiti-udm-pro-max-cloud-gateway-dream-machine-pro-max-2-performance", "UniFi Dream Machine Pro Max", "Rack gateway, 5 Gbps with IDS/IPS on, manages 200+ UniFi devices"),
  erx: erp("ubiquiti-er-x-edgerouter-x", "EdgeRouter X", "Five Gigabit ports, 5 W maximum draw, runs on 12 V or 24 V passive PoE"),
  uswlite8: erp("ubiquiti-usw-lite-8-poe-unifi-switch-lite-8-poe", "UniFi Switch Lite 8 PoE", "8 Gigabit ports, 4 of them PoE+, 52 W budget, fanless"),
  uswlite16: erp("ubiquiti-usw-lite-16-poe-switch-lite-16-poe", "UniFi Switch Lite 16 PoE", "16 Gigabit ports, 8 of them PoE+, 45 W budget, fanless"),
  usw24poe: erp("ubiquiti-usw-24-poe-unifi-switch-24-poe", "UniFi Switch 24 PoE", "24 Gigabit ports, 16 of them PoE+, 95 W budget, two SFP uplinks"),
  usw48poe: erp("ubiquiti-usw-48-poe-unifi-switch-48-poe", "UniFi Switch 48 PoE", "48 Gigabit ports, 32 of them PoE+, 195 W budget, four SFP uplinks"),
  uswpro8: erp("ubiquiti-usw-pro-8-poe-port-managed-layer-3-gigabit-poe-switch", "UniFi Switch Pro 8 PoE", "6 PoE+ and 2 PoE++ ports, 120 W budget, two 10G SFP+ uplinks, Layer 3"),
  uswpro24: erp("ubiquiti-usw-pro-24-poe-unifi-switch-pro-24-poe", "UniFi Switch Pro 24 PoE", "16 PoE+ and 8 PoE++ ports, 400 W budget, two 10G SFP+ uplinks, Layer 3"),
  uswpro48: erp("ubiquiti-usw-pro-48-poe-unifi-switch-pro-48-poe", "UniFi Switch Pro 48 PoE", "40 PoE+ and 8 PoE++ ports, 600 W budget, four 10G SFP+ uplinks"),

  // TP-Link and Omada
  eap225out: own("tp-link/eap225-outdoor", "Omada EAP225-Outdoor", "AC1200 outdoor AP, IP65, 802.3af PoE or 24 V passive"),
  eap610: own("tp-link/eap610", "Omada EAP610", "AX1800 Wi-Fi 6 ceiling AP, Gigabit port, 802.3af PoE"),
  eap613: own("tp-link/eap613", "Omada EAP613", "AX1800 Wi-Fi 6 ceiling AP, 802.3af PoE or 12 V DC"),
  eap650: own("tp-link/eap650", "Omada EAP650", "AX3000 Wi-Fi 6 ceiling AP, 2402 Mbps on 5 GHz, 802.3at PoE"),
  eap650out: own("tp-link/eap650-outdoor", "Omada EAP650-Outdoor", "AX3000 Wi-Fi 6, IP68 housing, pole or wall kit in the box"),
  eap655wall: own("tp-link/eap655-wall", "Omada EAP655-Wall", "AX3000 Wi-Fi 6 wall plate AP, 802.3af/at PoE"),
  eap670: own("tp-link/eap670", "Omada EAP670", "AX5400 Wi-Fi 6 ceiling AP, 2.5G port, 802.3at PoE"),
  er605: own("tp-link/er605", "Omada ER605", "Gigabit VPN router, up to three WAN links, USB port for a 4G dongle"),
  er7206: own("tp-link/er7206", "Omada ER7206", "Gigabit VPN gateway, SFP port, up to five WAN links"),
  oc200: own("tp-link/oc200", "Omada OC200 controller", "Small PoE-powered controller, recommended for about 25 devices"),
  oc300: own("tp-link/oc300", "Omada OC300 controller", "Rack controller for up to 500 APs, 100 switches and 100 gateways"),
  es205gp: own("tp-link/es205gp", "Omada ES205GP", "5 Gigabit ports, 4 of them PoE+, 65 W budget, fanless"),
  es210gmp: own("tp-link/es210gmp", "Omada ES210GMP", "8 PoE+ ports, 123 W budget, SFP/RJ45 combo uplink, fanless"),
  sg108e: own("tp-link/tl-sg108e", "TL-SG108E", "8 Gigabit ports, Easy Smart, fanless desktop switch"),
  sg1024de: own("tp-link/tl-sg1024de", "TL-SG1024DE", "24 Gigabit ports, Easy Smart, fanless, rack mountable"),
  sg2005: erp("tplink-sg2005p-pd-omada-5-port-gigabit-smart-switch-with-1-port-poe-in-and-4-port-poe-out", "Omada SG2005P-PD", "Powered over its own network cable, passes PoE to four more devices, ±6 kV surge protection"),
  sg2210mp: erp("tplink-tl-sg2210mp-jetstream-10-port-gigabit-smart-switch-with-8-port-poe", "Omada SG2210MP", "8 PoE+ ports, 150 W budget, two SFP slots, fanless"),
  sg2218p: erp("tplink-tl-sg2218p-16-port-gigabit-smart-switch-with-2-sfp-slots", "Omada SG2218P", "16 PoE+ ports, 150 W budget, two SFP slots, fanless"),
  sg2428p: erp("tplink-tl-sg2428p-jetstream-28-port-gigabit-smart-switch-with-24-port-poe", "Omada SG2428P", "24 PoE+ ports, 250 W budget, four SFP slots"),
  sg3428: erp("tplink-tl-sg3428-jetstream-24-port-gigabit-l2-managed-switch-with-4-sfp-slots", "Omada SG3428", "24 Gigabit ports, four SFP slots, L2+ managed, fanless"),
  sg3428mp: erp("tplink-tl-sg3428mp-jetstream-28-port-gigabit-l2-managed-switch-with-24-port-poe", "Omada SG3428MP", "24 PoE+ ports, 384 W budget, four SFP slots, L2+ managed"),
  sg3428xmp: erp("tplink-tl-sg3428xmp-jetstream-24-port-gigabit-l2-poe-switch-with-4x-10ge-sfp", "Omada SG3428XMP", "24 PoE+ ports, 384 W budget, four 10G SFP+ uplinks, L2+ managed"),
  sg3452x: erp("tplink-tl-sg3452x-jetstream-48-port-gigabit-l2-managed-switch", "Omada SG3452X", "48 Gigabit ports, four 10G SFP+ uplinks, L2+ managed, fanless"),
  sg3452xp: erp("tplink-tl-sg3452xp-48-port-poe-managed-switch", "Omada SG3452XP", "48 PoE+ ports, 500 W budget, four 10G SFP+ uplinks"),
  sg3452p: erp("tplink-tl-sg3452p-jetstream-52-port-gigabit-l2-managed-switch-with-48-port-poe", "Omada SG3452P", "48 PoE+ ports, 384 W budget, four SFP slots"),
  sg6654x: erp("tplink-sg6654x-omada-48-port-gigabit-stackable-l3-managed-switch-with-6-10g-slots", "Omada SG6654X", "48 Gigabit ports, six 10G SFP+ ports, Layer 3, stacks up to eight units"),
  sm311ls: own("tp-link/sm311ls", "SM311LS fibre module", "Gigabit SFP for single-mode fibre, up to 20 km, LC duplex"),

  // Ruijie Reyee
  rap2200e: own("ruijie-reyee/rg-rap2200e", "Reyee RAP2200(E)", "Wi-Fi 5 ceiling AP, 867 + 400 Mbps, two Gigabit ports"),
  rap2260g: own("ruijie-reyee/rg-rap2260g", "Reyee RAP2260(G)", "AX1800 Wi-Fi 6 ceiling AP, two Gigabit ports"),
  rap2266: own("ruijie-reyee/rg-rap2266", "Reyee RAP2266", "AX3000 Wi-Fi 6 ceiling AP, rated for up to 512 clients"),
  rap2260h: own("ruijie-reyee/rg-rap2260h", "Reyee RAP2260(H)", "AX6000 Wi-Fi 6 ceiling AP, two 2.5G ports, PoE+ or PoE++"),
  rap1200f: own("ruijie-reyee/rg-rap1200f", "Reyee RAP1200(F)", "Wi-Fi 5 wall plate AP, two 10/100 ports, PoE powered"),
  rap62od: own("ruijie-reyee/rg-rap62-od", "Reyee RAP62-OD", "AX3000 Wi-Fi 6 for outdoors, IP65, wall or pole mount"),
  rap6262g: own("ruijie-reyee/rg-rap6262g", "Reyee RAP6262(G)", "AX1800 Wi-Fi 6 outdoor AP, all-round coverage, IP68"),
  rap72pro: own("ruijie-reyee/rg-rap72pro", "Reyee RAP72Pro", "BE5000 Wi-Fi 7 ceiling AP with a 2.5G uplink"),
  eg105gp: own("ruijie-reyee/rg-eg105g-p-v3", "Reyee EG105G-P-V3", "Router with four PoE+ ports, 54 W, for up to 100 users"),
  eg210gp: own("ruijie-reyee/rg-eg210g-p-v3", "Reyee EG210G-P-V3", "Router with eight PoE ports, 110 W, for up to 200 users"),
  eg406xs: own("ruijie-reyee/rg-eg406xs", "Reyee EG406XS", "Router with five 2.5G ports and one 10G SFP+, for up to 400 users"),
  es205gc: own("ruijie-reyee/rg-es205gc-p", "Reyee ES205GC-P", "5 Gigabit ports, 4 of them PoE+, 54 W budget, fanless"),
  es206gs: own("ruijie-reyee/rg-es206gs-p", "Reyee ES206GS-P", "4 PoE+ ports, 54 W budget, SFP port, camera tools in Ruijie Cloud"),
  es209gc: own("ruijie-reyee/rg-es209gc-p", "Reyee ES209GC-P", "9 Gigabit ports, 8 of them PoE+, 120 W budget, fanless"),
  es210gs: own("ruijie-reyee/rg-es210gs-p", "Reyee ES210GS-P", "8 PoE+ ports, 120 W budget, SFP slot, fanless"),
  es220gs: own("ruijie-reyee/rg-es220gs-p", "Reyee ES220GS-P", "16 PoE+ ports, 250 W budget, two SFP ports"),
  es228gs: own("ruijie-reyee/rg-es228gs-p", "Reyee ES228GS-P", "24 PoE+ ports, 370 W budget, two SFP ports"),
  est310: own("ruijie-reyee/rg-est310-v2", "Reyee EST310 V2 bridge kit", "Pre-paired 5 GHz wireless bridge pair, about 1 km"),

  // Grandstream
  grp2602p: own("grandstream/grp2602p", "GRP2602P IP phone", "2 lines, 4 SIP accounts, PoE, 10/100 ports"),
  grp2612p: own("grandstream/grp2612p", "GRP2612P IP phone", "4 lines, colour screen, PoE, 10/100 ports"),
  grp2624: own("grandstream/grp2624", "GRP2624 IP phone", "8 lines, colour screen, Wi-Fi, Bluetooth, Gigabit PoE"),
  grp2615: own("grandstream/grp2615", "GRP2615 IP phone", "10 lines, 4.3-inch colour screen, 40 speed-dial/BLF keys, Gigabit PoE"),
  grp2670: own("grandstream/grp2670", "GRP2670 IP phone", "12 lines, 7-inch touchscreen, Wi-Fi, Bluetooth, Gigabit PoE"),
  dp750: own("grandstream/dp750", "DP750 cordless base", "DECT base for up to five handsets, 50 m indoors and 300 m outdoors"),
  ht802: own("grandstream/ht802", "HT802 adapter", "Connects two analogue phones or a fax to a SIP system"),
  ucm6302a: own("grandstream/ucm6302a", "UCM6302A IP PBX", "Up to 500 users and 75 calls at once, 2 FXS and 2 FXO ports"),
  ucm6304a: own("grandstream/ucm6304a", "UCM6304A IP PBX", "Up to 1,000 users and 150 calls at once, 4 FXS and 4 FXO ports"),
  gcc6011: erp("grandstream-gcc6011-built-in-ippbx", "GCC6011", "Router, firewall, switch and IP PBX in one unit, 24 PBX users by default"),
  gwn7801p: erp("grandstream-gwn7801p-8-port-gigabit-managed-poe-network-switch", "GWN7801P switch", "8 PoE ports, 130 W output, two SFP ports, managed"),
  gwn7802p: erp("grandstream-gwn7802p-16-port-gigabit-managed-poe-network-switch", "GWN7802P switch", "16 PoE ports, 240 W output, SFP uplinks, managed"),
  gwn7803p: erp("grandstream-gwn7803p-enterprise-layer-2-managed-network-switch", "GWN7803P switch", "24 PoE ports, 370 W output, four SFP ports, managed"),
  gwn7821p: own("grandstream/gwn7821p", "GWN7821P switch", "Eight 2.5G PoE ports, 240 W budget, two 10G SFP+ uplinks, Layer 3"),
  gwn7604: erp("grandstream-gwn7604-wi-fi-6-access-point-with-integrated-poe-switch", "GWN7604 room AP", "Wi-Fi 6 AP with its own small switch, two ports pass on PoE (12 W total)"),
  gwn7660: own("grandstream/gwn7660", "GWN7660 access point", "Wi-Fi 6 ceiling AP, 250+ clients, controller for 50 APs built in"),
  gwn7664: own("grandstream/gwn7664", "GWN7664 access point", "4x4 Wi-Fi 6 ceiling AP, 2.5G port, up to 750 clients"),
  gwn7660lr: own("grandstream/gwn7660lr", "GWN7660LR access point", "Weatherproof Wi-Fi 6 AP, 250 m range, two Gigabit ports"),
  gwn7664elr: own("grandstream/gwn7664elr", "GWN7664ELR access point", "Outdoor 4x4 Wi-Fi 6 AP, 300 m range, 2.5G copper and 2.5G SFP ports"),
  gwn7003: own("grandstream/gwn7003", "GWN7003 router", "Nine Gigabit and two 2.5G SFP ports, controller for 150 GWN access points"),

  // D-Link
  dgs1100: own("d-link/dgs-1100-08pv2", "DGS-1100-08PV2", "8 Gigabit PoE ports, 64 W budget, Easy Smart, fanless"),
  dgs121028p: erp("d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch", "DGS-1210-28P", "24 PoE ports, 193 W budget, four RJ45/SFP combo ports, smart managed"),
  dgs121028mp: erp("d-link-dgs-1210-28mp-28-port-gigabit-smart-managed-poe-switch", "DGS-1210-28MP", "24 PoE ports, 370 W budget, four RJ45/SFP combo ports, smart managed"),
  dgs1510: own("d-link/dgs-1510-28xmp", "DGS-1510-28XMP", "24 PoE ports, 370 W budget, four 10G SFP+ ports, stackable"),
  dem310: own("d-link/dem-310gt", "DEM-310GT module", "Gigabit SFP for single-mode fibre, up to 10 km"),
  dem311: own("d-link/dem-311gt", "DEM-311GT module", "Gigabit SFP for multi-mode fibre, up to 550 m"),
  dem432: own("d-link/dem-432xt", "DEM-432XT module", "10G SFP+ for single-mode fibre, up to 10 km"),
  dsr250: own("d-link/dsr-250v2", "DSR-250V2 router", "VPN router with two WAN ports, 950 Mbps firewall, 75 tunnels"),
} satisfies Record<string, RangeModel>

export type ModelKey = keyof typeof MODELS

export interface CountryRange {
  brand: RangeBrand
  /** Short name for the jump links. */
  short: string
  title: string
  text: string[]
  /** Model and what a buyer in this country would use it for. */
  models: [ModelKey, string][]
  /** Something the buyer has to sort out before ordering. */
  notice?: { title: string; text: string; link: [string, string] }
}

export const COUNTRY_RANGES: Record<string, CountryRange[]> = {
  kenya: [
    {
      brand: "ubiquiti",
      short: "UniFi",
      title: "Buy Ubiquiti UniFi in Kenya: Wi-Fi, gateways and PoE switches",
      text: [
        "A working UniFi network needs three things: a gateway at the internet line, a PoE switch, and access points on the ceiling. Order them together and check the watts first. A Switch Lite 8 PoE shares 52 W between four ports, which suits four U6+ units at 9 W each. A U7-Pro can draw 21 W, so two of those is the limit.",
        "Tell us the number of rooms and how your provider brings the line in. We'll come back with a model list and one quotation for delivery to Nairobi, Mombasa, Kisumu or wherever the site is.",
      ],
      models: [
        ["u6plus", "Offices, clinics and flats. The usual starting point."],
        ["u7pro", "Meeting floors and co-working spaces full of new laptops."],
        ["u7outdoor", "Hotel gardens, school grounds and estate gates."],
        ["ucgultra", "One small office or shop. Draws 6.2 W, so a small UPS keeps it up."],
        ["udmse", "Offices that want router, camera recorder and PoE ports in one rack unit."],
        ["usw24poe", "A floor with up to sixteen powered devices."],
      ],
    },
    {
      brand: "tp-link",
      short: "TP-Link Omada",
      title: "TP-Link Omada for Kenya: access points, switches and routers",
      text: [
        "Omada puts access points, switches and the router on one screen, and TP-Link charges no licence fee for the OC200 and OC300 controllers. If you look after several small sites, that adds up quickly.",
        "Two or three access points can run on their own. Past that, get a controller, or you will be logging in to every unit to change one password.",
      ],
      models: [
        ["eap610", "General office Wi-Fi. Runs on ordinary 802.3af PoE ports."],
        ["eap650", "Busier rooms and faster laptops. Check that your switch is PoE+."],
        ["eap225out", "Courtyards and parking areas."],
        ["sg2210mp", "Eight cameras or access points in a small cabinet, no fan noise."],
        ["sg2428p", "A whole office floor or a mid-size CCTV job."],
        ["er605", "Shops and branches with two internet lines, or a line plus 4G backup."],
      ],
    },
    {
      brand: "ruijie-reyee",
      short: "Ruijie Reyee",
      title: "Ruijie Reyee in Kenya: Wi-Fi and switches you manage from the cloud",
      text: [
        "Reyee suits installers who hand a site over and then get the calls. Access points, smart switches and routers all report to a free Ruijie Cloud account, so you can look at a site in Eldoret from a desk in Nairobi and restart a stuck camera port without the drive.",
        "Read the model letters before you order. The RAP2200(E) has Gigabit ports. The RAP2200(F) looks the same and has 100 Mbps ports.",
      ],
      models: [
        ["rap2260g", "Everyday office and shop Wi-Fi 6."],
        ["rap2266", "Classrooms and restaurants with more people per room."],
        ["rap62od", "Terraces, warehouses and outside walls."],
        ["es209gc", "Eight cameras plus an uplink to the recorder."],
        ["es228gs", "Apartment blocks and larger CCTV jobs."],
        ["eg105gp", "A small office where the router also powers the access points."],
      ],
    },
    {
      brand: "grandstream",
      short: "Grandstream",
      title: "Grandstream in Kenya: IP phones, IP PBX and Wi-Fi",
      text: [
        "Moving off analogue lines? The UCM IP PBX holds the extensions, meetings and staff chat on your own premises. Its FXO ports still take your existing phone lines, so you can switch over in stages.",
        "For the desks, count lines rather than staff. Most people manage with a two-line phone. Reception needs keys.",
      ],
      models: [
        ["ucm6302a", "Offices, schools and lodges with up to 500 extensions."],
        ["grp2602p", "Staff desks, classrooms and guest areas."],
        ["grp2615", "Reception. Forty keys show who is on a call."],
        ["dp750", "Cordless phones for housekeeping, stores and workshops."],
        ["gwn7660", "Office Wi-Fi from the same maker, no separate controller to buy."],
        ["gwn7660lr", "Open yards and lodge grounds."],
      ],
    },
  ],

  nigeria: [
    {
      brand: "tp-link",
      short: "TP-Link Omada",
      title: "Buy TP-Link Omada in Nigeria: managed switches, access points and PoE",
      text: [
        "For an office, settle the switch before anything else. Pick the SG3428MP if you need PoE on every port, or the SG3428 if the access points have their own power. Both are managed, both take fibre uplinks, and both show up in the same Omada controller.",
        "Power matters too. When the building runs on an inverter, every watt on the rack shortens the backup time, so ask us for the draw of each model before you size the batteries. Fanless switches such as the SG2218P also survive dusty rooms better, because there is no fan to clog.",
      ],
      models: [
        ["sg3428mp", "Head offices with phones, cameras and access points on one switch."],
        ["sg3428", "Computers and servers that don't need PoE."],
        ["sg3452xp", "48 powered desks, with 10G back to the core."],
        ["sg2218p", "Branches and shops. Silent, sixteen PoE+ ports."],
        ["eap650", "Open-plan offices and banking halls."],
        ["eap650out", "School compounds, filling stations and event grounds."],
      ],
    },
    {
      brand: "grandstream",
      short: "Grandstream",
      title: "Grandstream in Nigeria: IP phones, IP PBX and voice",
      text: [
        "Calls between your Lagos and Abuja offices can run over your own internet link as internal extensions. One UCM IP PBX at head office registers phones at every branch, and staff dial a short number instead of a mobile.",
        "Choosing the PBX is simple arithmetic: users first, then how many calls happen at the same moment. The UCM6302A covers 500 users and 75 calls. Go to the UCM6304A for a call desk or several busy branches.",
      ],
      models: [
        ["ucm6302a", "Single companies and schools."],
        ["ucm6304a", "Multi-branch firms, hospitals and call desks."],
        ["gcc6011", "New small offices: phones, firewall and router in one purchase."],
        ["grp2612p", "Staff desks that need a readable colour screen."],
        ["grp2670", "Managers and front desks."],
        ["ht802", "Keeps your analogue handsets and fax working on the new system."],
      ],
    },
    {
      brand: "d-link",
      short: "D-Link",
      title: "D-Link for Nigeria: managed switches, PoE and fibre modules",
      text: [
        "The DGS-1210 series is D-Link's workhorse for offices and camera systems. The two 28-port PoE versions look alike on a price list, but the 28P has 193 W for devices and the 28MP has 370 W. Fill all 24 ports with cameras and the difference shows.",
        "Linking two buildings in the same compound? Put a DEM fibre module in the combo port at each end. Match the module to the glass that was laid: single-mode or multi-mode, never one of each.",
      ],
      models: [
        ["dgs121028p", "Phones and fixed cameras, about 8 W per port when full."],
        ["dgs121028mp", "PTZ cameras and Wi-Fi 6 access points."],
        ["dgs1510", "Server rooms that need 10G uplinks and stacking."],
        ["dgs1100", "A small shop or site office."],
        ["dem310", "Runs between buildings, estates and masts."],
        ["dem311", "Short runs inside one building."],
      ],
    },
    {
      brand: "ubiquiti",
      short: "UniFi",
      title: "Ubiquiti UniFi in Nigeria: business Wi-Fi and gateways",
      text: [
        "UniFi is a good fit when one person has to run the network at several locations. Each site gets a gateway, and all of them open from the same account on a phone or laptop.",
        "Size the gateway on speed with security switched on. The Cloud Gateway Ultra passes 1 Gbps with IDS/IPS running, which covers most office lines. Two providers can be connected at once, so the office stays online when one goes down.",
      ],
      models: [
        ["ucgultra", "Branches, shops and home offices."],
        ["udmpro", "Head offices, with room for camera recordings."],
        ["udmpromax", "Large sites with hundreds of users."],
        ["u6pro", "Offices, hotels and lounges."],
        ["u7lite", "New installations, on the standard PoE you already have."],
        ["u6mesh", "Pool decks, balconies and places without a ceiling."],
      ],
    },
  ],

  ghana: [
    {
      brand: "tp-link",
      short: "TP-Link Omada",
      title: "Buy TP-Link and Omada in Ghana: network switches and access points",
      text: [
        "Start from the number of cables, then ask what is on the other end of them. Computers and printers need plain ports. Cameras, phones and access points need PoE. A shop in Osu with four cameras and one access point fits on an ES210GMP and still has ports spare.",
        "If you expect the site to grow, choose an Omada switch over a plain unmanaged one. It can join a controller later. An unmanaged switch never can.",
      ],
      models: [
        ["es205gp", "A counter with three cameras and one access point."],
        ["es210gmp", "Small shops, clinics and offices."],
        ["sg2428p", "Schools, warehouses and larger camera systems."],
        ["sg1024de", "Computer labs and offices that need ports, not power."],
        ["eap613", "Office and classroom Wi-Fi. Fine on standard PoE."],
        ["eap655wall", "Guest house rooms, fitted at the wall socket."],
      ],
    },
    {
      brand: "ubiquiti",
      short: "UniFi",
      title: "Ubiquiti UniFi in Ghana: Wi-Fi, gateways and PoE switches",
      text: [
        "For a guest house, church or office that wants tidy Wi-Fi and one app to run it, this is where we would start: a Cloud Gateway Ultra, a small PoE switch and as many U6+ units as the floor plan needs.",
        "Watch the PoE count on the Lite switches. The 16-port model powers eight devices, not sixteen, and shares 45 W between them. That is four or five U6+ access points.",
      ],
      models: [
        ["ucgultra", "The router for a typical office. Runs the controller too."],
        ["uswlite16", "Small offices: eight powered devices, eight wired computers."],
        ["uswpro24", "Hotels and schools where every port feeds a device."],
        ["u6plus", "Rooms, corridors and small halls."],
        ["u6pro", "Church halls and conference rooms."],
        ["ubb", "Joins two buildings across a road without digging."],
      ],
    },
    {
      brand: "grandstream",
      short: "Grandstream",
      title: "Grandstream in Ghana: IP phones and wireless networking",
      text: [
        "Hotels and clinics often need two things in the same room, a phone and Wi-Fi. The GWN7604 handles both from one cable: it is a Wi-Fi 6 access point with a small switch inside, and two of its ports can power a desk phone.",
        "Phones, switches and access points from Grandstream can share the same cabling, so an office move is a good moment to do them together.",
      ],
      models: [
        ["gwn7604", "Hotel rooms, wards and shared offices."],
        ["gwn7664", "Auditoriums and lecture rooms."],
        ["gwn7801p", "Powers up to eight phones or access points."],
        ["grp2602p", "Rooms and staff desks."],
        ["grp2624", "Supervisors who juggle several calls."],
        ["ucm6302a", "The phone system behind them, on your premises."],
      ],
    },
    {
      brand: "ruijie-reyee",
      short: "Ruijie Reyee",
      title: "Ruijie Reyee in Ghana: managed Wi-Fi and switches",
      text: [
        "Reyee is worth a quote when the installer, not the customer, will look after the network. Set it up from a phone, leave, and check it later from Ruijie Cloud. There is no controller box to buy and no yearly fee on the cloud account.",
        "Its smart PoE switches were made with cameras in mind. They flag a camera that stops responding and can power-cycle that port from the app.",
      ],
      models: [
        ["rap2260g", "Shops, offices and small schools."],
        ["rap2200e", "Lighter use, on Wi-Fi 5."],
        ["rap6262g", "Forecourts, car parks and playgrounds. Built for rain."],
        ["es206gs", "Four cameras, with fibre to the main building."],
        ["es220gs", "Sixteen cameras or access points in one rack unit."],
        ["eg210gp", "Router and PoE switch in one for up to 200 users."],
      ],
    },
  ],

  ethiopia: [
    {
      brand: "tp-link",
      short: "TP-Link",
      title: "Buy TP-Link in Ethiopia: office networking and business switches",
      text: [
        "TP-Link covers the whole climb, from an 8-port desktop switch in a small office to stackable Layer 3 switches in a university data room. Staying with one maker keeps spare parts and training simple.",
        "For a building with several floors, the common plan is an SG3452X on each floor and fibre between them. Send us the floor count and the length of each run, and the SFP modules will be matched on the same quotation.",
      ],
      models: [
        ["sg108e", "Small offices and training rooms."],
        ["sg1024de", "Computer labs, with basic VLANs."],
        ["sg3452x", "Floor switches with 10G back to the core."],
        ["sg3428xmp", "Phones, cameras and Wi-Fi on one managed switch."],
        ["sg6654x", "The core of a campus or ministry building."],
        ["sm311ls", "Fibre between buildings on single-mode cable."],
      ],
    },
    {
      brand: "d-link",
      short: "D-Link",
      title: "D-Link in Ethiopia: managed switches, PoE and fibre",
      text: [
        "If your institution already runs D-Link, matching what is in the rack is a sound reason to buy it again. Give us the old model number. If it has been replaced, we will tell you the current one.",
        "The DGS-1210 has a web page for settings and a separate surveillance view for camera networks, so the person who installs it doesn't need to know a command line.",
      ],
      models: [
        ["dgs121028mp", "Campus buildings with cameras and access points."],
        ["dgs121028p", "Office floors with phones."],
        ["dgs1510", "A stack for the main equipment room."],
        ["dem432", "10G between data rooms."],
        ["dem310", "Gigabit fibre across a campus or factory."],
        ["dsr250", "Branch offices that connect back by VPN."],
      ],
    },
    {
      brand: "ubiquiti",
      short: "UniFi",
      title: "Ubiquiti UniFi in Ethiopia: business Wi-Fi and routing",
      text: [
        "A hotel, an NGO office and a private school in Addis Ababa can all start from the same list: Wi-Fi in every room, a guest network kept apart from the office, and someone who can fix it without being on site. UniFi does all of that from one gateway.",
        "The EdgeRouter X is the other side of the range, a five-port router for engineers who want full control of the rules and don't need the dashboard.",
      ],
      models: [
        ["udmse", "Hotels and head offices. Powers the first access points itself."],
        ["ucgultra", "Field offices and small schools."],
        ["erx", "Simple routing, on 5 W."],
        ["u6pro", "Guest floors and staff offices."],
        ["u7lite", "New buildings, on standard PoE."],
        ["uswpro8", "A small cabinet with 10G fibre back to the core."],
      ],
    },
    {
      brand: "grandstream",
      short: "Grandstream",
      title: "Grandstream in Ethiopia: IP telephony and business communication",
      text: [
        "A UCM IP PBX keeps your extensions inside the building and works with ordinary SIP desk phones. Around it, Grandstream's managed PoE switches power the phones and its access points cover the offices.",
        "Start with the permit question below, then the extension count. We can quote the switches and access points while the telephony part is being cleared.",
      ],
      models: [
        ["ucm6304a", "Universities, hospitals and head offices."],
        ["grp2612p", "Staff desks."],
        ["grp2615", "Reception and secretaries."],
        ["gwn7803p", "Powers a floor of 24 phones."],
        ["gwn7802p", "Smaller floors and branch offices."],
        ["gwn7660", "Office Wi-Fi on the same switches."],
      ],
      notice: {
        title: "IP phones and PBX systems need clearance first",
        text: "Ethiopia's Information Network Security Administration (INSA) names IP phones, VoIP and PBX on its restricted technology list, and restricted products need its security clearance permit to be imported. The same list covers switches of 1 Tbps and above, routers of 10 Gbps and above and firewalls of 20 Gbps and above. Check with INSA before you order, and ask us for the datasheets if your application needs them.",
        link: ["See INSA's restricted list", "https://www.insa.gov.et/pdf/download/restricted-technology-product-lists-1785135930"],
      },
    },
  ],

  tanzania: [
    {
      brand: "tp-link",
      short: "TP-Link Omada",
      title: "Buy TP-Link Omada in Tanzania: managed switches, access points and controllers",
      text: [
        "A lodge with thirty rooms can have more access points than staff who understand them. That is the case for a controller. Set the network name and password once in the OC200 and every Omada unit on the property takes them.",
        "Pick the controller by device count. The OC200 is recommended for about 25 devices, the OC300 takes up to 500 access points, and the OC400 goes to 1,000.",
      ],
      models: [
        ["oc200", "Single hotels, schools and offices. Powered by the switch."],
        ["oc300", "Hotel groups and campuses."],
        ["sg2428p", "Feeds a building's access points and cameras."],
        ["sg2005", "Beach bars, gates and gardens. No mains socket needed."],
        ["eap655wall", "Guest rooms."],
        ["eap650out", "Pools, beaches and camp grounds."],
      ],
    },
    {
      brand: "ubiquiti",
      short: "UniFi",
      title: "Ubiquiti UniFi in Tanzania: gateways, Wi-Fi and PoE switches",
      text: [
        "UniFi asks you to choose the gateway first, because it also runs the controller. For a Dar es Salaam office on one floor, the Cloud Gateway Ultra will do. Resorts and anyone recording cameras should look at the Dream Machine Pro or SE.",
        "After that, add up the access points and buy the switch with watts to spare. A U7-Pro can draw 21 W, so ten of them want 210 W before you plug in a single camera.",
      ],
      models: [
        ["udmpro", "Resorts and offices that record cameras."],
        ["ucgultra", "Single-floor offices and shops."],
        ["usw48poe", "Main cabinet, for 32 powered devices."],
        ["uswpro24", "Wi-Fi 7 access points and other hungry devices."],
        ["u7pro", "Conference rooms and busy lobbies."],
        ["u7outdoor", "Terraces and beachfronts."],
      ],
    },
    {
      brand: "grandstream",
      short: "Grandstream",
      title: "Grandstream in Tanzania: business Wi-Fi and PoE switching",
      text: [
        "Grandstream is known for phones, but its GWN range deserves a look for Wi-Fi. The GWN7660 can act as the controller for up to 50 access points, so a school or small hotel can start without any extra box or subscription.",
        "Outdoors, compare the range figure and the uplink. The GWN7664ELR takes fibre directly, handy at the end of a long run where copper would stop at 100 metres.",
      ],
      models: [
        ["gwn7660", "Offices, classrooms and small hotels."],
        ["gwn7664", "Halls and dining rooms."],
        ["gwn7664elr", "Farms, ports and big compounds, with fibre at the pole."],
        ["gwn7802p", "Powers up to sixteen access points or cameras."],
        ["gwn7821p", "2.5G access points, with 10G uplinks."],
        ["gwn7003", "Joins two or more internet lines at the edge."],
      ],
    },
    {
      brand: "ruijie-reyee",
      short: "Ruijie Reyee",
      title: "Ruijie Reyee in Tanzania: cloud-managed networking",
      text: [
        "If your sites are in Arusha, Mwanza and Zanzibar, every site visit is a flight or a long drive. Reyee access points, switches and routers can all be checked from the Ruijie Cloud app, and one account holds every site.",
        "Hotels can put the small RAP1200(F) in each room and an outdoor model by the pool. It has 100 Mbps ports, which is enough for a guest room and not for a meeting hall.",
      ],
      models: [
        ["rap1200f", "One per guest room, on the wall box."],
        ["rap2266", "Restaurants and lobbies."],
        ["rap62od", "Pool bars and terraces."],
        ["es210gs", "A cabinet at the end of a fibre run."],
        ["es228gs", "The main switch for a hotel block."],
        ["eg406xs", "Routing for up to 400 users on fast lines."],
      ],
    },
  ],

  uganda: [
    {
      brand: "ubiquiti",
      short: "UniFi",
      title: "Buy Ubiquiti UniFi in Uganda: gateways, switches and business Wi-Fi",
      text: [
        "Which UniFi gateway do you need? Ask two questions: how fast is the line, and should the gateway also run the controller. The Cloud Gateway and Dream Machine models do. The Gateway Lite and Gateway Pro don't, so they belong at branches that report to a controller somewhere else.",
        "That split keeps multi-branch networks manageable. Head office in Kampala runs the Dream Machine, and Gulu, Mbarara and Jinja each get a gateway, a small switch and a couple of access points.",
      ],
      models: [
        ["udmpromax", "Head offices and campuses with many users."],
        ["ucgultra", "Standalone offices, clinics and schools."],
        ["uxglite", "Branches managed from head office."],
        ["uswpro48", "Core and access in one for a full floor."],
        ["uswlite8", "Branch cabinets with four powered devices."],
        ["u6plus", "Offices, wards and classrooms."],
      ],
    },
    {
      brand: "tp-link",
      short: "TP-Link Omada",
      title: "TP-Link Omada for Uganda: managed switches and access points",
      text: [
        "Ordering for a school or office block usually means one bigger switch in the main cabinet and small ones at the edges. In Omada terms that is an SG3452P or SG3428MP in the middle, and ES205GP units wherever a few cameras or access points sit together.",
        "All of them can be added to the same controller. Don't have one yet? TP-Link offers the software version free, and you can move to a hardware controller later.",
      ],
      models: [
        ["sg3452p", "The main switch for a large office or school."],
        ["sg3428mp", "24 powered ports with more watts for each."],
        ["es205gp", "Edge points with three or four cameras."],
        ["eap610", "Classrooms and offices."],
        ["eap670", "Libraries and halls with many devices."],
        ["er7206", "Offices with several internet lines and VPN users."],
      ],
    },
    {
      brand: "ruijie-reyee",
      short: "Ruijie Reyee",
      title: "Ruijie Reyee in Uganda: cloud Wi-Fi and switching",
      text: [
        "Here is a small-office kit that works out of three boxes: an EG105G-P router that powers up to four devices, two RAP2260(G) access points and an ES205GC-P switch at the far end for cameras. All of it appears in one Ruijie Cloud account.",
        "To get cameras back from a gate or second building, the EST310 bridge pair comes already matched, so you mount both ends and point them at each other.",
      ],
      models: [
        ["eg105gp", "Router and power for a small office."],
        ["rap2260g", "Everyday Wi-Fi 6 for staff and visitors."],
        ["rap2260h", "Lecture theatres and event halls."],
        ["rap72pro", "New offices moving straight to Wi-Fi 7."],
        ["es205gc", "Four cameras at the edge."],
        ["est310", "Camera video from a gate or barn, about 1 km away."],
      ],
    },
    {
      brand: "grandstream",
      short: "Grandstream",
      title: "Grandstream in Uganda: business phones and PoE switches",
      text: [
        "An IP phone needs one cable if the switch supplies the power, so quote the two together. A GWN7801P runs eight desks. The GWN7803P runs a floor of 24 with 370 W behind it.",
        "Small teams can skip the separate PBX. The GCC6011 already has one inside, set for 24 users, along with the router and firewall.",
      ],
      models: [
        ["gcc6011", "New offices with up to 24 phone users."],
        ["ucm6302a", "Schools, hospitals and NGOs with more extensions."],
        ["gwn7801p", "Eight phones or access points."],
        ["gwn7803p", "A full floor of phones."],
        ["grp2602p", "Standard desk phone."],
        ["dp750", "Staff who walk around: wards, stores and workshops."],
      ],
    },
  ],
}

export const countryRanges = (slug: string): CountryRange[] => COUNTRY_RANGES[slug] ?? []
