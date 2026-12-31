/**
 * Category hub pages (/category/<hub>) and their subcategory listings
 * (/category/<hub>/<sub>), laid out like a department store's category hubs:
 * subcategory tiles first, then the products.
 *
 * The ERP files almost the whole catalogue under "Networking", so these
 * groupings come from the master product catalogue ("5. Product Categories")
 * and are assigned per product in categoryProducts.json. Copy states only
 * what HamtoS has confirmed: Dubai-based, delivery to the UAE and Africa,
 * authorized partner of the brands it sells, quotations for bulk orders.
 *
 * Keep the hub and subcategory slugs in step with CATEGORY_URLS in
 * scripts/generate-sitemap.mjs.
 */
import data from "./categoryProducts.json"
import type { PriceNote } from "./priceNote"
import { brandDisplayName, BRAND_SLUGS, displayProductName } from "@/lib/brands"

export interface CategoryProduct {
  id: number
  name: string
  slug: string
  image: string
  brandId: number | null
  cats: string[]
}

export interface SubCategory {
  slug: string
  name: string
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string
  /** Optional "What to check before you buy" points: general buying advice only, no product claims. */
  guide?: string[]
  /** Optional block for price and quote searches. */
  priceNote?: PriceNote
}

export interface CategoryHub {
  slug: string
  /** Menu and breadcrumb label. */
  name: string
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string[]
  /** Optional "What to check before you buy" points: general buying advice only, no product claims. */
  guide?: string[]
  /** Optional block for price and quote searches. */
  priceNote?: PriceNote
  subs: SubCategory[]
}

const ERP_BRAND_NAMES: Record<string, string> = {
  "21": "D-Link",
  "26": "TP-Link",
  "27": "Ubiquiti",
  "28": "MikroTik",
  "29": "Grandstream",
  "30": "Dahua",
  "31": "Hikvision",
  "32": "Fanvil",
  "33": "Huawei",
}

export const CATEGORY_PRODUCTS: CategoryProduct[] = (data.products as unknown as [number, string, string, string, number | null, string[]][]).map(
  // Display spelling only (TPLink -> TP-Link); `slug` stays the ERP slug.
  ([id, name, slug, image, brandId, cats]) => ({ id, name: displayProductName(name), slug, image, brandId, cats }),
)

export const brandNameOf = (id: number | null) => (id == null ? "" : brandDisplayName(ERP_BRAND_NAMES[String(id)] ?? ""))
export const brandHrefOf = (id: number | null) => (id != null && BRAND_SLUGS[String(id)] ? `/brand/${BRAND_SLUGS[String(id)]}` : null)

export const CATEGORY_HUBS: CategoryHub[] = [
  {
    slug: "network-switches",
    name: "Network Switches",
    h1: "Network Switches",
    metaTitle: "Network Switches for Sale: PoE & Managed | HamtoS",
    metaDescription:
      "Buy network switches from a Dubai supplier: PoE, managed and unmanaged, from TP-Link, Huawei and D-Link. Delivery to the UAE and Africa.",
    intro: [
      "Switches connect every wired device on a network, from a few desks in a small office to the core of a campus. HamtoS lists unmanaged desktop switches, smart and fully managed models, PoE switches that power cameras, phones and access points, and aggregation switches with 10G uplinks.",
      "Choose a type below, or filter by brand. For a project with several switches, send your list and we will quote the whole order, with bulk pricing where it applies.",
    ],
    guide: [
      "Count the devices you need to connect now, then add room for growth. Running out of ports a year later is common.",
      "Decide whether you need PoE. Cameras, VoIP phones and access points can take power from the switch instead of separate adapters.",
      "Unmanaged switches suit small, flat networks. Once you need VLANs for guests, cameras or voice, look at smart or managed models.",
      "For a multi-floor or multi-building site, plan the fibre uplinks between switches as well as the access ports.",
    ],
    priceNote: {
      title: "Network switch prices and supply from Dubai",
      text: [
        "HamtoS supplies network switches from Dubai to buyers in the UAE and Africa. Prices are given by quotation, because the figure depends on the model, the quantity and where the order is going.",
        "Four things move the price of a switch most: the number of ports, whether they carry PoE, the uplink speed and how much management it has. A 24-port unmanaged switch and a 24-port managed PoE switch with 10G uplinks look alike in a rack and sit far apart on a price list.",
        "Know the model? Send it with the quantity. If you don't, tell us what has to be connected and we will suggest one.",
      ],
      links: [
        ["PoE switch quotes", "/category/network-switches/poe-switches"],
        ["Managed switch quotes", "/category/network-switches/managed-switches"],
        ["Unmanaged switches", "/category/network-switches/unmanaged-switches"],
        ["Brands we supply", "/partners"],
      ],
    },
    subs: [
      {
        slug: "poe-switches",
        name: "PoE Switches",
        h1: "PoE Switches",
        metaTitle: "PoE Switches: Get a Quote or Bulk Pricing | HamtoS",
        metaDescription:
          "Get a PoE switch quote for cameras, phones or access points. TP-Link, Hikvision, D-Link, Ubiquiti and Huawei models, delivered to the UAE and Africa.",
        intro:
          "A PoE switch sends power and data over the same Ethernet cable, so IP cameras, VoIP phones and access points need no separate power supply. Check the PoE budget (total watts) and the number of PoE ports against the devices you plan to connect.",
        guide: [
          "PoE budget: add up the watts each device draws and compare the total with the switch's PoE budget. A PTZ camera or a Wi-Fi 7 access point can draw far more than a desk phone.",
          "Standard: 802.3af gives up to 15.4 W per port, 802.3at (PoE+) up to 30 W and 802.3bt (PoE++) 60 W or more. Some outdoor radios use passive 24 V PoE, which needs a matching switch or injector.",
          "Managed or unmanaged: a managed PoE switch can restart a frozen camera or access point remotely by turning its port off and on.",
          "For a quote, send the number of cameras, phones and access points, the watts each one draws, the uplink you need (copper or fibre) and the delivery country. If you already have a model number, that and the quantity are enough.",
          "For CCTV, a switch with long-range (extend) mode can reach cameras up to about 250 m away at reduced speed. Check that the model you pick lists this.",
        ],
      },
      {
        slug: "managed-switches",
        name: "Managed Switches",
        h1: "Managed Switches",
        metaTitle: "Managed Switches: Get a Quote, L2 & L3 | HamtoS",
        metaDescription:
          "Get a managed switch quote online. L2, L2+ and L3 models from Huawei, TP-Link Omada, UniFi and D-Link, delivered to the UAE and Africa.",
        intro:
          "Managed switches add VLANs, QoS, link aggregation, monitoring and, on Layer 3 models, routing between networks. They suit offices, hotels, schools and any network that needs separating traffic or central management.",
        guide: [
          "Layer 2 or Layer 3: Layer 2 switches handle VLANs and QoS, while Layer 3 models can also route between VLANs, which saves a separate router in larger offices and campuses.",
          "Uplinks and stacking: check the number and speed of SFP or SFP+ uplink ports, and whether the model stacks if you expect to add switches later.",
          "Management platform: Omada, UniFi and Huawei switches can be run from their own controller or cloud along with the rest of the network. Pick the family that matches the access points and gateways on the site.",
          "Power: PoE versions of the same switch cost more, so choose them only where cameras, phones or access points connect.",
        ],
        priceNote: {
          title: "How to get a managed switch quote",
          text: [
            "You can buy managed switches from HamtoS by sending a request online. There is no cart: you send the model and quantity, and the sales team replies with pricing.",
            "No model yet? Give us the number of wired devices, how many of them need PoE, the uplink speed you want and whether the switch has to route between VLANs. Those four answers rule out most of the list.",
            "Buying a full set for one site, such as a core switch and six access switches? Ask for one quote. Bulk quantities are priced lower than single units.",
          ],
          links: [
            ["Managed switches with PoE", "/category/network-switches/poe-switches"],
            ["Core and 10G switches", "/category/network-switches/core-aggregation-switches"],
            ["Huawei switches", "/brand/huawei"],
            ["TP-Link Omada switches", "/brand/tp-link"],
          ],
        },
      },
      {
        slug: "smart-switches",
        name: "Smart Switches",
        h1: "Smart & Easy Smart Switches",
        metaTitle: "Smart & Easy Smart Switches | HamtoS",
        metaDescription:
          "Smart and easy smart switches with basic VLAN, QoS and monitoring through a web interface, from TP-Link, D-Link and Hikvision.",
        intro:
          "Smart switches sit between unmanaged and fully managed models: a web interface gives you VLANs, QoS and port monitoring without the full feature set, or cost, of an enterprise switch.",
        guide: [
          "Features: compare the VLAN, QoS and link aggregation support listed for each model. Smart switches cover the basics, and the exact list differs by brand and series.",
          "Management: most are set up through a web page on the switch itself. Some, such as TP-Link Omada smart switches, can also be run from a controller together with the access points.",
          "Uplinks: an SFP slot lets you link the switch to another building or a server room over fibre.",
        ],
      },
      {
        slug: "unmanaged-switches",
        name: "Unmanaged Switches",
        h1: "Unmanaged Switches",
        metaTitle: "Unmanaged Desktop & Rackmount Switches | HamtoS",
        metaDescription:
          "Plug-and-play unmanaged switches, 5 to 48 ports, Fast Ethernet and Gigabit, desktop and rackmount, from TP-Link, D-Link, Hikvision and more.",
        intro:
          "Unmanaged switches are plug and play: no setup, no configuration. They are the simple way to add ports in a home office, a shop or a small business network.",
        guide: [
          "Ports and speed: count the devices you will plug in and leave a few spare. Gigabit is the normal choice now; Fast Ethernet (10/100) models suit only printers, phones and other slow devices.",
          "Desktop or rackmount: switches with up to 8 or 16 ports usually sit on a desk or shelf, while 24 and 48 port models fit a 19-inch rack.",
          "An unmanaged switch has no VLANs and no monitoring. If cameras, guest Wi-Fi and office PCs share it, a smart or managed switch lets you keep that traffic apart.",
        ],
      },
      {
        slug: "core-aggregation-switches",
        name: "Core & 10G Switches",
        h1: "Core, Aggregation & 10G Switches",
        metaTitle: "Core, Aggregation & 10G Switches | HamtoS",
        metaDescription:
          "Core and aggregation switches with 10G SFP+ ports for backbones, server rooms and campus networks. Delivery to the UAE and Africa, bulk quotes.",
        intro:
          "Aggregation and core switches link access switches together and carry traffic to servers and the internet, usually over 10G SFP+ fibre or copper ports.",
        guide: [
          "Port mix: count the access switches, servers and storage that will connect, and the speed each needs, 1G, 10G or 25G.",
          "Fibre or copper: SFP+ ports need modules or DAC cables that match the switch and the far end. Copper 10G ports use Cat6a cable over shorter runs.",
          "Redundancy: dual power supplies, stacking or MLAG keep the network up when one unit fails. Not every model has these.",
          "Layer 3 routing between VLANs is standard on most core switches; check the routing features if you plan to run OSPF or connect several sites.",
        ],
      },
      {
        slug: "cloud-router-switches",
        name: "Cloud Router Switches",
        h1: "MikroTik Cloud Router Switches",
        metaTitle: "MikroTik Cloud Router Switches (CRS) | HamtoS",
        metaDescription:
          "MikroTik CRS Cloud Router Switches, from compact 10G models to 25G and 100G rackmount units. Delivery to the UAE and Africa, bulk orders on quote.",
        intro:
          "MikroTik's Cloud Router Switch (CRS) range combines switching with RouterOS features. Models run from small 10G switches to rackmount 25G and 100G units for ISP and data-centre work.",
        guide: [
          "RouterOS or SwOS: many CRS models can boot either. SwOS is simpler for plain switching; RouterOS gives the full feature set but takes more configuration.",
          "Routing load: switching runs at full speed on the switch chip, but routing that the chip cannot offload falls back to the CPU and is much slower. For heavy routing, pair the CRS with a MikroTik router.",
          "SFP modules: check which SFP, SFP+ or QSFP modules and DAC cables you need for each port before you order.",
        ],
      },
    ],
  },
  {
    slug: "routers-firewalls",
    name: "Routers & Firewalls",
    h1: "Routers, Gateways & Firewalls",
    metaTitle: "Routers, Gateways & Firewalls | HamtoS",
    metaDescription:
      "Business routers, security gateways and next-generation firewalls from MikroTik, Ubiquiti, Huawei, D-Link and Grandstream.",
    intro: [
      "Routers and gateways connect your network to the internet and to other sites; firewalls protect it. HamtoS lists MikroTik Cloud Core Routers and RouterBOARD units, Ubiquiti UniFi gateways and EdgeRouters, and Huawei USG6000E firewalls. TP-Link covers the smaller end, with Archer Wi-Fi routers, 4G and 5G routers with a SIM slot, and Omada gateways.",
      "Pick a type below. If you need help sizing a gateway or firewall for your number of users, request a quotation and tell us about the site.",
    ],
    guide: [
      "Internet lines: count your WAN connections. Two lines need a router or gateway with dual WAN and failover.",
      "Users and throughput: the number of users and the speed of your internet line decide the size of gateway or firewall. Firewall throughput drops when inspection features are turned on, so compare those figures, not only the headline speed.",
      "Licences: next-generation firewalls often need subscriptions for threat protection, URL filtering or support. Ask for these on the same quote.",
      "Several sites: check the VPN features if branches need to connect to the head office.",
    ],
    subs: [
      {
        slug: "routers",
        name: "Routers",
        h1: "Business Routers",
        metaTitle: "Business Routers: MikroTik & EdgeRouter Quotes | HamtoS",
        metaDescription:
          "Router distributor in Dubai for the UAE and Africa: MikroTik Cloud Core and RouterBOARD, Ubiquiti EdgeRouter and UISP, and D-Link. Get a quote.",
        intro:
          "Routers for offices, branch sites and service providers, from compact five-port units to rackmount Cloud Core Routers with SFP+ ports. A few small MikroTik models, such as the hAP lite and RB951, have Wi-Fi built in.",
        guide: [
          "Throughput with your real settings: firewall rules, NAT, VPN and traffic shaping all lower the speed a router can route, so compare the figures for the features you will switch on.",
          "WAN and uplink ports: the number of internet connections you need for load balancing or failover, and whether your link is copper or fibre (SFP/SFP+).",
          "VPN needs: how many branch offices or remote users will connect, and which VPN protocols your other sites use.",
          "Management: a local web interface, a command line, or a cloud controller shared with your switches and access points.",
        ],
        priceNote: {
          title: "Router prices and distribution",
          text: [
            "HamtoS supplies MikroTik, Ubiquiti and D-Link routers from Dubai to the UAE and six African markets. Installers and ISPs can put several models on one request and get one price for the lot.",
            "A five-port RouterBOARD for a branch office and a rackmount Cloud Core Router for an ISP are priced for very different traffic loads. Tell us your internet speed, the number of WAN lines and how many VPN tunnels you run, and we will quote a router sized for that.",
          ],
          links: [
            ["MikroTik routers", "/brand/mikrotik"],
            ["Ubiquiti EdgeRouter and UniFi gateways", "/brand/ubiquiti"],
          ],
        },
      },
      {
        slug: "gateways",
        name: "Gateways",
        h1: "Cloud & Security Gateways",
        metaTitle: "Cloud & Security Gateways | HamtoS",
        metaDescription:
          "UniFi cloud gateways, D-Link Nuclias SD-WAN, Huawei multi-service gateways and Grandstream GCC convergence devices.",
        intro:
          "Gateways combine routing, firewall and network management in one device. UniFi Dream Machine models also run the UniFi Network application that manages your UniFi switches and access points.",
        guide: [
          "The ecosystem you already use: a gateway from the same family as your switches and access points lets you manage the whole network from one place.",
          "Number of users and internet speed: pick a gateway whose routing throughput, with security features on, stays above your internet line speed.",
          "Ports: how many WAN links you need, whether you need built-in LAN or PoE ports, and SFP for a fibre connection.",
          "Remote access and site-to-site VPN if you link branches or let staff work from home.",
        ],
      },
      {
        slug: "firewalls",
        name: "Firewalls",
        h1: "Firewalls",
        metaTitle: "Firewall Supplier: Huawei USG6000E Quotes | HamtoS",
        metaDescription:
          "Buy Huawei USG6000E firewalls from a Dubai supplier. Send your part number or user count for a price, with delivery to the UAE and Africa.",
        intro:
          "Next-generation firewalls inspect and control traffic between your network and the internet. Each Huawei USG6000E listing is a distinct part number, so check the part number on your bill of materials.",
        guide: [
          "Sizing: plan on the throughput with intrusion prevention and antivirus enabled, not the plain firewall figure, and leave room for growth in users and bandwidth.",
          "Licences: security services such as threat signatures and URL filtering usually need a subscription; confirm what your project requires before ordering.",
          "Interfaces: the number of copper and SFP ports, and whether you need a second unit for high availability.",
        ],
        priceNote: {
          title: "Firewall prices: what changes the quote",
          text: [
            "The part number matters more here than in any other category. Two USG6000E listings can share a model name and still be different part numbers, so copy the full number from your bill of materials when you ask for a price.",
            "For the USG6000E-S03, part number 02355YXH is the AC-powered unit itself. Huawei rates it at 5 Gbit/s as a plain firewall and 650 Mbit/s with application control, intrusion prevention and antivirus all switched on. Size it on the second figure.",
            "If you only know the site, send the number of users, the internet speed and whether you need site-to-site VPN. Ask for licences on the same quote.",
          ],
          links: [
            ["Huawei USG6000E-S03 (02355YXH)", "/product/huawei-usg6000e-s03-ekitengine-firewall-switch-02355yxh"],
            ["All Huawei products", "/brand/huawei"],
            ["Security gateways from other brands", "/category/routers-firewalls/gateways"],
          ],
        },
      },
      {
        slug: "wifi-routers",
        name: "Wi-Fi Routers",
        h1: "Wi-Fi Routers for Home and Small Office",
        metaTitle: "TP-Link Archer Wi-Fi Routers: Price on Quote | HamtoS",
        metaDescription:
          "TP-Link Archer Wi-Fi 5, Wi-Fi 6 and Wi-Fi 7 routers, gaming, travel and VDSL models. Ask HamtoS for a price, with delivery to Africa.",
        intro:
          "One box that shares an internet line over Wi-Fi and cable. The list runs from basic Archer models for a flat to Wi-Fi 7 units with 10G ports, plus DSL modem routers for telephone lines.",
        guide: [
          "Your internet line: fibre and cable services arrive on an Ethernet port, so a plain router works. A telephone line needs a DSL modem router, and a SIM card needs a 4G or 5G model.",
          "Speed on the label: AX3000 or BE9300 adds up every band. One phone uses one band, and it will see a good deal less than the headline figure.",
          "Ports: a line faster than 1 Gbps needs a 2.5G or 10G WAN port on the router, or the extra speed is lost.",
          "House size: a thick-walled or two-storey house often does better with a mesh system than with one powerful router.",
          "Office use: if you need VLANs, several internet lines or central management, look at the gateways instead.",
        ],
      },
      {
        slug: "mobile-routers",
        name: "4G & 5G Routers",
        h1: "4G and 5G Routers with SIM Slot",
        metaTitle: "4G & 5G Routers and Mobile Hotspots | HamtoS",
        metaDescription:
          "SIM-slot 4G and 5G routers, outdoor units and pocket hotspots from TP-Link. Send your country and network for a quotation and delivery time.",
        intro:
          "Internet from a SIM card, for places the fibre has not reached or as a backup when it goes down. Desktop routers, weatherproof outdoor units and battery hotspots are all here.",
        guide: [
          "Bands first: a 4G or 5G router only works on the frequency bands your operator uses. Tell us the country and the network, and we check the band list before quoting.",
          "LTE category: Cat4 tops out at 150 Mbps download, Cat6 at 300 Mbps. The signal at your site usually matters more than the category.",
          "Weak signal: a unit with external antenna connectors, or an outdoor model fixed to the wall or mast, picks up a distant tower better than one on a desk.",
          "Backup line: several models also take a normal WAN cable, so the SIM can step in when the main line fails.",
          "On the road: pocket hotspots run on a battery and serve a small team. They are not meant to carry an office.",
        ],
      },
    ],
  },
  {
    slug: "wireless",
    name: "Wireless",
    h1: "Wireless Access Points & Controllers",
    metaTitle: "Wireless Access Points & Controllers | HamtoS",
    metaDescription:
      "Access points and controllers from TP-Link Omada, UniFi, Grandstream and Ruijie, plus Deco mesh Wi-Fi, extenders and wireless bridges. Quotes from HamtoS.",
    intro: [
      "Business Wi-Fi needs access points placed for coverage and, on larger sites, a controller to manage them together. For a house, look at mesh systems and range extenders; to link two buildings, look at wireless bridges.",
      "The list covers TP-Link Omada, Ubiquiti UniFi, Grandstream, D-Link and Ruijie Reyee. If a model is missing, send us its number or the size of the site.",
    ],
    guide: [
      "Plan by area and users: each access point serves a limited number of devices well, so busy rooms may need more than one.",
      "Keep one family for the whole site so access points, controller and switches can be managed together.",
      "Check PoE power on your switches for every access point you add.",
    ],
    subs: [
      {
        slug: "access-points",
        name: "Access Points",
        h1: "Wireless Access Points",
        metaTitle: "Wireless Access Points for Business | HamtoS",
        metaDescription:
          "Business Wi-Fi access points. Ubiquiti UniFi, TP-Link Omada, Grandstream and Ruijie models are also available on quotation.",
        intro:
          "Ceiling, wall and desk access points for offices, hotels and shops. If the model you need is not listed, request a quotation.",
        guide: [
          "Wi-Fi standard: Wi-Fi 6 (802.11ax) handles many devices at once better than Wi-Fi 5; Wi-Fi 6E and Wi-Fi 7 add more channels where local rules allow them.",
          "Indoor or outdoor: outdoor models are weatherproof and usually need a different mounting kit.",
          "Power: most business access points take PoE, so check the PoE standard (802.3af, at or bt) against your switch or injector.",
          "Management: choose access points from the same family as your controller or gateway so they can be managed together.",
          "Coverage: walls, floors and the number of users decide how many access points a site needs; share your floor plan when you request a quotation.",
        ],
      },
      {
        slug: "controllers",
        name: "Controllers",
        h1: "Network & Wireless Controllers",
        metaTitle: "Network & Wireless Controllers | HamtoS",
        metaDescription:
          "Hardware controllers that manage access points and switches from one place, including the TP-Link Omada OC400 and Huawei AC650.",
        intro:
          "A hardware controller manages many access points, and on Omada also switches and gateways, from one interface, without a server or cloud subscription.",
        guide: [
          "Compatibility: a controller only manages devices from its own family, so match it to the access points, switches and gateways on the site.",
          "Capacity: check how many devices the controller can manage and allow for future access points.",
          "Hardware or software: a hardware controller runs on site without a PC or server; some families also offer software or cloud controllers.",
          "What happens if it goes offline: on many systems the access points keep passing traffic, but guest login pages and reports can stop. Ask about this if the site has no IT staff.",
          "Several branches: one controller can often look after more than one site. Tell us how many branches you run and how they connect, and we will quote for that layout.",
        ],
      },
      {
        slug: "mesh-wifi",
        name: "Mesh Wi-Fi",
        h1: "Mesh Wi-Fi Systems",
        metaTitle: "TP-Link Deco Mesh Wi-Fi Systems | HamtoS",
        metaDescription:
          "TP-Link Deco mesh Wi-Fi in Wi-Fi 5, 6 and 7, with single units and multi-packs for large homes. Ask HamtoS for a price and delivery.",
        intro:
          "Two or three Deco units share one network name, so a phone stays connected from the gate to the back bedroom. Each page gives the coverage TP-Link states for every pack size.",
        guide: [
          "Count the walls: concrete and brick cut the signal hard. Plan one unit per floor, and more for a long house.",
          "Tri-band or dual-band: tri-band units have more room for the traffic between units, which helps where no cable joins them.",
          "Cable between units: if you can run Ethernet to each unit, do it. The Wi-Fi is then kept for your devices.",
          "Pack size: some models come as one, two or three units. Say which pack you want in the request.",
          "Hotels and offices: ceiling access points with a controller suit these better than a home mesh kit.",
        ],
      },
      {
        slug: "range-extenders",
        name: "Range Extenders",
        h1: "Wi-Fi Range Extenders & Powerline Kits",
        metaTitle: "Wi-Fi Range Extenders & Powerline Kits | HamtoS",
        metaDescription:
          "TP-Link RE range extenders and powerline kits that carry your network to a dead corner of the house. Prices on quotation from HamtoS.",
        intro:
          "For the one room the router does not reach. An extender repeats the Wi-Fi from a wall socket, and a powerline kit carries the network over the electrical wiring.",
        guide: [
          "Where to plug it: halfway between the router and the weak room, where the signal is still good. In the dead spot itself there is nothing to repeat.",
          "Match the router: a dual-band Wi-Fi 6 extender on an old single-band router gives you the old router's speed.",
          "Powerline kits: both adapters need to be on the same electrical circuit, plugged into the wall and not into an extension lead or surge protector.",
          "More than one weak room: a mesh system is usually simpler than two or three extenders.",
        ],
      },
      {
        slug: "wifi-adapters",
        name: "Wi-Fi Adapters",
        h1: "Wi-Fi & Bluetooth Adapters",
        metaTitle: "USB Wi-Fi & Bluetooth Adapters | HamtoS",
        metaDescription:
          "USB Wi-Fi adapters and Bluetooth dongles from TP-Link for PCs and laptops, single or in bulk. Check the band and driver notes, then ask for a price.",
        intro:
          "Add Wi-Fi or Bluetooth to a computer that lacks it, or replace a slow built-in card. Nano sizes stay in the laptop; the models with an antenna reach further.",
        guide: [
          "USB port: the faster adapters want a USB 3.0 port. On USB 2.0 they work, only slower.",
          "Operating system: check the systems listed on the product page. Mac and Linux support differs from model to model.",
          "Band: a 2.4 GHz only adapter is cheap and reaches far, but cannot join a 5 GHz network.",
          "Orders for a whole office: send the PC models and the quantity, and we quote one adapter that suits them all.",
        ],
      },
      {
        slug: "wireless-bridges",
        name: "Wireless Bridges",
        h1: "Wireless Bridges and Outdoor CPE",
        metaTitle: "Point-to-Point Wireless Bridges & CPE | HamtoS",
        metaDescription:
          "Outdoor wireless bridges and CPE from TP-Link, Ubiquiti and D-Link to link buildings, farms and cameras without a trench. Price on quotation.",
        intro:
          "Link two buildings, a gatehouse or a far camera without digging a trench. Kits come as a ready pair, and single units suit one-to-many layouts.",
        guide: [
          "Line of sight: the two ends must see each other. Trees, tanks and new buildings in the path cut the link.",
          "Distance: makers state the range for a clear path at a set speed. Leave a margin, above all at the far end of the rating.",
          "Mounting height: over a few hundred metres the path needs clearance above the ground too, so plan for a mast or a roof.",
          "Power: most units take PoE over the network cable. Check which kind, since passive PoE and 802.3af are not interchangeable.",
          "Local rules: outdoor use of some 5 GHz channels is regulated, so set the correct country on both ends.",
        ],
      },
    ],
  },
  {
    slug: "ip-telephony",
    name: "IP Telephony",
    h1: "IP Telephony & VoIP",
    metaTitle: "IP PBX & VoIP Gateways | HamtoS",
    metaDescription:
      "IP PBX systems and VoIP gateways for business phone systems. Grandstream IP phones and PBXs available on quotation.",
    intro: [
      "An IP phone system runs calls over your data network: an IP PBX handles extensions and lines, and VoIP gateways connect it to existing phone lines.",
      "Grandstream IP phones, DECT phones and UCM IP PBXs are available on quotation. Send your extension count and we will propose a system.",
    ],
    guide: [
      "Start with the number of extensions, the lines from your phone provider and any branch offices; these decide the PBX and gateway.",
      "Check that your network switches can power the phones over PoE and that voice traffic can be prioritised with QoS or a voice VLAN.",
    ],
    subs: [
      {
        slug: "ip-phones",
        name: "IP Phones",
        h1: "IP Phones: Desk and Cordless",
        metaTitle: "IP Phones: Grandstream Desk & DECT Phones | HamtoS",
        metaDescription:
          "Grandstream IP phones from 2 to 12 lines, plus DECT cordless handsets and base stations. Price on quotation, delivery to the UAE and Africa.",
        intro:
          "Grandstream desk phones, from the two-line GRP2602P to the twelve-line GRP2670 with a 7-inch touchscreen, and the DP720 cordless handset with its DP750 base station.",
        guide: [
          "Lines, not people: a two-line phone is enough for most desks. Reception and dispatch, where several calls wait at once, need eight or more.",
          "Power: every desk phone in this list can take PoE from the network switch, so one cable does both jobs. Without a PoE switch, ask us to add power supplies to the quote.",
          "Wi-Fi: the GRP2615, GRP2624 and GRP2670 connect over Wi-Fi as well, which helps where there is no socket at the desk.",
          "Walking around: a cordless phone needs a base station. One DP750 handles up to five DP720 handsets.",
          "What they connect to: the phones register to an IP PBX or to your provider's SIP service. If you have neither yet, look at the PBX page or tell us the number of extensions.",
          "Ordering for Ethiopia: INSA lists IP phones, VoIP and PBX as restricted technology that needs its clearance permit. Check with INSA before you order.",
        ],
        priceNote: {
          title: "IP phone prices",
          text: [
            "The number of lines and the screen decide most of the price. A two-line phone with a plain display costs far less than a touchscreen model, so few offices need the same phone on every desk.",
            "Send two numbers: how many ordinary desks, and how many people who handle calls all day. We will quote a model for each group, with the PBX and PoE switch on the same quotation if you need them.",
          ],
          links: [
            ["IP PBX and VoIP gateways", "/category/ip-telephony/ip-pbx-voip-gateways"],
            ["PoE switches", "/category/network-switches/poe-switches"],
            ["Grandstream", "/brand/grandstream"],
          ],
        },
      },
      {
        slug: "ip-pbx-voip-gateways",
        name: "IP PBX & VoIP Gateways",
        h1: "IP PBX & VoIP Gateways",
        metaTitle: "IP PBX Systems & VoIP Gateways | HamtoS",
        metaDescription: "D-Link IP PBX systems, PRI modules and VoIP trunk gateways for business phone systems. Delivery to the UAE and Africa; bulk orders on quotation.",
        intro: "IP PBX systems and the gateways and modules that connect them to phone lines.",
        guide: [
          "Extensions and concurrent calls: count the phones you need today and the number of calls that may run at the same time.",
          "Lines: the type of connection from your provider (SIP trunk, analogue lines or ISDN PRI) decides which gateway or module you need.",
          "Phones: confirm the IP phones you plan to use work with the PBX and that your switch can power them over PoE.",
          "Features: voicemail, call recording, IVR menus and branch-office links vary by model.",
          "ISDN capacity: one E1 PRI line carries up to 30 calls at once, so a single line covers a busy front desk but may not cover a call centre.",
          "Keeping old handsets: analogue phones and fax machines need FXS ports, on the PBX itself or on a separate gateway. Count them before you order.",
          "Power cuts: put the PBX, the PoE switch and the router on the same UPS. If one of them drops, the phones stop.",
        ],
      },
    ],
  },
  {
    slug: "networking-accessories",
    name: "Accessories",
    h1: "Networking Accessories",
    metaTitle: "Networking Accessories: PoE Injectors & more | HamtoS",
    metaDescription:
      "PoE injectors and adapters, power supplies, media converters and other networking accessories from TP-Link, Ubiquiti and D-Link.",
    intro: [
      "The parts that complete an installation: PoE injectors and power supplies, fibre modules and media converters, USB hubs and network adapters, mounts and rack kits.",
    ],
    guide: [
      "Match PoE injectors to the PoE standard of the device they power.",
      "Match fibre converters and modules to the fibre type (single-mode or multi-mode), connector and speed at both ends.",
      "Send your bill of materials for one quotation covering the main equipment and the accessories.",
    ],
    subs: [
      {
        slug: "poe-injectors-power",
        name: "PoE Injectors & Power",
        h1: "PoE Injectors, Adapters & Power Supplies",
        metaTitle: "PoE Injectors & Adapters: Get a Price | HamtoS",
        metaDescription: "PoE injectors and adapters to power one access point, camera or radio, plus EdgePower supplies. Delivery to the UAE and Africa.",
        intro: "Power a single PoE device where there is no PoE switch, or add power to a cabinet.",
        guide: [
          "PoE standard: match the injector to the device, 802.3af (up to 15.4 W), 802.3at PoE+ (30 W) or 802.3bt (60 W and more). Some devices use passive 24 V PoE instead, which is not compatible with the 802.3 standards.",
          "Speed: use a Gigabit injector for Gigabit devices such as access points, otherwise the link drops to 100 Mbps.",
          "Several powered devices on one site are usually easier to run from a PoE switch than from separate injectors.",
        ],
        priceNote: {
          title: "PoE injector prices",
          text: [
            "Wattage and port speed set the price of an injector. A 15 W unit for one IP phone sits at the low end, and a 60 W unit for a PTZ camera costs more.",
            "Send the model of the device you want to power and the quantity. We will match the injector to it and price the batch.",
            "Powering five or more devices in the same room? Ask us to quote a small PoE switch next to the injectors, so you can compare the two.",
          ],
          links: [["PoE switches", "/category/network-switches/poe-switches"]],
        },
      },
      {
        slug: "sfp-modules",
        name: "SFP Modules & Cables",
        h1: "SFP Modules and Direct Attach Cables",
        metaTitle: "SFP Modules: 1G SFP to 100G QSFP28 | HamtoS",
        metaDescription:
          "SFP, SFP+, SFP28 and QSFP28 modules and direct attach cables from TP-Link Omada, Ubiquiti and D-Link. Price on quotation, delivery to Africa.",
        intro:
          "The module that turns an empty slot on your switch into a fibre or copper port. The range runs from 1G SFP to 100G QSFP28, for single-mode and multi-mode fibre, with direct attach cables for switches in the same rack.",
        guide: [
          "Fibre in the ground first: LX and LR modules work on single-mode fibre, SX and SR on multi-mode. The wrong pair will not link.",
          "Both ends: a fibre link needs a module on each side, at the same speed. Single-strand (WDM or BiDi) modules come as an A and a B, and you need one of each.",
          "Slot speed: an SFP+ module needs an SFP+ slot. Many SFP+ slots also take 1G modules, but check the switch datasheet before you order.",
          "Short hops: between two switches in one rack, a direct attach cable does the job of two modules and a patch cord.",
          "Copper: RJ45 modules let you use existing Cat6 on a switch that has only SFP slots. At 10G the cable decides the distance: Cat6A gets the full 100 metres, older cable less.",
          "Mixed brands: some switches accept only their own maker's modules. Send us the switch model with the order and we check the match.",
        ],
        priceNote: {
          title: "SFP module prices",
          text: [
            "Speed and distance set the price. A 1G multi-mode module for a run inside one building is the cheapest kind, and 25G and 100G modules sit at the other end.",
            "For a quote we need the switch model at each end, the fibre type and the length of the run. If you do not know the fibre type, send a photo of the printing on the cable.",
          ],
          links: [
            ["Fibre and media converters", "/category/networking-accessories/fiber-media-converters"],
            ["Core and 10G switches", "/category/network-switches/core-aggregation-switches"],
          ],
        },
      },
      {
        slug: "fiber-media-converters",
        name: "Fibre & Media Converters",
        h1: "Fibre & Media Converters",
        metaTitle: "Fibre Media Converters & Chassis | HamtoS",
        metaDescription: "Media converters from 10/100 Mbps to 10G, with rackmount chassis, to link copper Ethernet to fibre. Delivery to the UAE and Africa; bulk orders on quotation.",
        intro: "Convert copper Ethernet to fibre for longer runs between buildings or floors. If your switch already has SFP slots, you need a module instead of a converter: see SFP modules.",
        guide: [
          "Fibre type: single-mode fibre covers long distances, multi-mode suits shorter runs inside a building; the converter or SFP module must match the cable.",
          "Distance and connector: check the rated distance and the connector type (for example LC or SC) against your link.",
          "Speed: use converters with the same speed at both ends of the link, Fast Ethernet or Gigabit.",
        ],
      },
      {
        slug: "usb-hubs-adapters",
        name: "USB Hubs & Adapters",
        h1: "USB Hubs and USB Network Adapters",
        metaTitle: "USB Hubs & USB to Ethernet Adapters | HamtoS",
        metaDescription:
          "USB hubs, USB-C hubs and USB to Ethernet adapters from TP-Link and D-Link for laptops and desks. Single units or bulk, priced on quotation.",
        intro:
          "More ports for a laptop, or a wired network socket for one that has none. The list covers desktop USB hubs with their own power supply, USB-C multiport hubs and USB to Ethernet adapters.",
        guide: [
          "USB-C is a shape, not a promise: check that the laptop's port carries video and charging before you order a hub for a screen.",
          "Shared speed: everything plugged into a hub uses the one cable back to the laptop, so run large copies from a direct port when you can.",
          "Own power supply: external drives and several chargers need a powered hub. A small hub that runs off the laptop is fine for a mouse and a memory stick.",
          "Network speed: adapters come in 100 Mbps, Gigabit and 2.5G versions. Gigabit suits most desks.",
          "For an office order, send the laptop models with the quantity and we check the hub against them first.",
        ],
      },
      {
        slug: "other-accessories",
        name: "Other Accessories",
        h1: "Other Networking Accessories",
        metaTitle: "Other Networking Accessories | HamtoS",
        metaDescription:
          "Rack kits, access point mounts, antenna extensions and other small parts that finish a network installation. Priced on quotation by HamtoS.",
        intro:
          "Mounts, rack kits, antenna leads and the other small parts that finish an installation. The range here is short, so if the part you need is not listed, send the model number and we will quote it.",
        guide: [
          "Mounts and rack kits are made for certain models. Send the model of the switch or access point and we check the fit.",
          "Antenna leads: match the connector at both ends, and keep the lead short, since every metre costs signal.",
          "Order the small parts with the main equipment. A missing bracket can hold up an installation for a week.",
          "If you cannot find a part for your installation, send the model or a description and we will quote it.",
        ],
      },
    ],
  },
  {
    slug: "smart-home-security",
    name: "Cameras & Smart Home",
    h1: "Security Cameras & Smart Home",
    metaTitle: "Security Cameras, NVRs & Smart Home | HamtoS",
    metaDescription:
      "TP-Link Tapo and VIGI cameras, NVRs, solar kits, smart plugs, lights and robot vacuums. Prices on quotation, with delivery to Africa.",
    intro: [
      "Cameras, recorders and smart devices from TP-Link: Tapo for homes and small shops, VIGI for sites that need a recorder and many cameras.",
      "Planning a site? Send the number of cameras, how many days of footage you want to keep and whether there is mains power at each point. We quote cameras, recorder, switch and disks together.",
    ],
    guide: [
      "Start with the job: watching a shop from your phone, or keeping evidence for a month. The first needs a Wi-Fi camera and a card, the second a recorder.",
      "Power at the spot: mains, PoE over the network cable, battery or solar. This rules out more models than resolution does.",
      "Internet use: a camera that uploads all day can fill a slow or metered line. Record on site and view when you need to.",
      "Privacy: put up a sign and keep cameras off neighbouring property. Rules on recording people differ by country.",
    ],
    subs: [
      {
        slug: "security-cameras",
        name: "Security Cameras",
        h1: "Security Cameras and Video Doorbells",
        metaTitle: "Security Cameras: Tapo & VIGI Prices | HamtoS",
        metaDescription:
          "TP-Link Tapo Wi-Fi cameras, solar kits, doorbells and VIGI PoE cameras for homes, shops and sites. Ask HamtoS for a price, single or bulk.",
        intro:
          "Two families from TP-Link. Tapo cameras join your Wi-Fi and record to a microSD card, with solar and battery models for places without a socket. VIGI cameras are wired for the most part and record to an NVR.",
        guide: [
          "Tapo or VIGI: Tapo suits a home or a small shop that watches from a phone. For more than a few cameras, or footage kept for weeks, plan on VIGI with a recorder.",
          "Lens: a 2.8 mm lens sees a wide room, a 4 mm or 6 mm lens sees further and narrower. Use the wide one for a counter and the longer one for a gate.",
          "Night: infrared gives black and white pictures. Models with a white light or a starlight sensor can keep colour after dark.",
          "Outdoors: look for IP65 or higher, and check the temperature range against your site.",
          "Power: a PoE camera needs one network cable for power and picture. Add up the watts and check them against the switch or recorder.",
          "Storage: resolution, frame rate and days kept decide the disk size. Send us those three numbers and we will work it out.",
        ],
      },
      {
        slug: "video-recorders",
        name: "Video Recorders",
        h1: "Network Video Recorders (NVR)",
        metaTitle: "NVR Recorders: VIGI & Hikvision Prices | HamtoS",
        metaDescription:
          "Network video recorders for 4 to 64 cameras: TP-Link VIGI with or without PoE ports, camera kits and a 64-channel Hikvision NVR. Priced on quotation.",
        intro:
          "The recorder keeps the footage and shows every camera on one screen. Models with PoE ports power the cameras directly, and some come with a disk fitted. Most of the list is TP-Link VIGI; the Hikvision DS-9664NI-M8 is the one for large sites with RAID storage.",
        guide: [
          "Channels: buy for the cameras you will have in two years. A full 8-channel recorder has to be replaced to add camera nine.",
          "PoE ports: a recorder with PoE saves a switch on a small site. Where cameras are spread over a building, use a PoE switch near them.",
          "Incoming bandwidth: 4K cameras fill the recorder's limit faster than 2 MP ones. Compare the figure with your camera list.",
          "Disks: check the number of bays and the largest disk each one takes, and whether the model you picked includes one.",
          "Other makes: ONVIF lets many cameras from other brands record here, though some smart functions stay with VIGI cameras.",
        ],
      },
      {
        slug: "smart-home-devices",
        name: "Smart Home",
        h1: "Smart Home Devices: Plugs, Lights & Sensors",
        metaTitle: "Tapo Smart Plugs, Lights & Sensors | HamtoS",
        metaDescription:
          "TP-Link Tapo smart plugs, bulbs, light strips, switches, sensors and hubs. Check the plug type for your country, then ask HamtoS for a quote.",
        intro:
          "Tapo plugs, bulbs, switches and sensors, all run from the same phone app as the Tapo cameras. Plugs and bulbs join the Wi-Fi themselves, while sensors and buttons need a Tapo hub.",
        guide: [
          "Plug type and voltage: the same model is sold with different plugs. Tell us the country so we quote the right version.",
          "Bulb base: E27 is the large screw, E14 the small one, B22 the bayonet and GU10 the spotlight. Look at the old bulb before ordering.",
          "Hub: sensors, buttons and radiator valves talk to a hub, so put one on the same order if you do not own one.",
          "Load: a smart plug has a maximum current. Heaters, kettles and air conditioners can go past it.",
          "Wi-Fi: these devices use the 2.4 GHz band, so keep it switched on in the router.",
        ],
      },
      {
        slug: "robot-vacuums",
        name: "Robot Vacuums",
        h1: "Robot Vacuums and Spare Parts",
        metaTitle: "Tapo Robot Vacuums & Spare Parts | HamtoS",
        metaDescription:
          "TP-Link Tapo robot vacuum and mop models with the brushes, filters, bags and mop cloths that fit them. Prices on quotation from HamtoS.",
        intro:
          "Tapo robots that vacuum and mop from an app, and the brushes, filters, dust bags and mop cloths that keep them running.",
        guide: [
          "Dock: the Plus models empty themselves into a bag at the dock. The others have a dustbin to empty by hand.",
          "Floors: a robot suits tile, wood and short carpet. Loose rugs, cables and thresholds are what stop it.",
          "Parts: brushes and filters are made for certain robots. Each part page names the models it fits.",
          "Stock for a year: filters and side brushes wear out first, so order a few with the robot.",
        ],
      },
      {
        slug: "camera-accessories",
        name: "Camera Accessories",
        h1: "Camera Mounts, Solar Panels & Power",
        metaTitle: "Camera Mounts & Solar Panels for CCTV | HamtoS",
        metaDescription:
          "Junction boxes, brackets, solar panels and battery units for TP-Link Tapo and VIGI cameras. Send your camera model and we quote the parts to match.",
        intro:
          "The boxes, brackets and solar panels that put a camera where you need it, including battery and panel sets for sites with no mains supply.",
        guide: [
          "Fit: a junction box or bracket matches certain camera bodies. Send the camera model and we check it.",
          "Solar sizing: the camera's power draw, the hours of sun and the cloudy days you want to cover decide the panel and the battery.",
          "Placing the panel: full sun for most of the day matters more than an extra watt on the label.",
        ],
      },
    ],
  },
]

export const findHub = (slug: string | undefined) => CATEGORY_HUBS.find((h) => h.slug === slug)

export const hubPath = (hub: CategoryHub) => `/category/${hub.slug}`
export const subPath = (hub: CategoryHub, sub: SubCategory) => `/category/${hub.slug}/${sub.slug}`

export const productsInSub = (hub: CategoryHub, sub: SubCategory) =>
  CATEGORY_PRODUCTS.filter((p) => p.cats.includes(`${hub.slug}/${sub.slug}`))

export const productsInHub = (hub: CategoryHub) =>
  CATEGORY_PRODUCTS.filter((p) => p.cats.some((c) => c.startsWith(`${hub.slug}/`)))

/**
 * Breadcrumb trail (hub, then subcategory) for a product, from its first
 * category in categoryProducts.json. Empty when the product is not listed
 * there, so callers can fall back to the ERP category.
 */
export function categoryTrailFor(productId: string | number | undefined): { name: string; path: string }[] {
  if (productId == null || productId === "") return []
  const row = CATEGORY_PRODUCTS.find((p) => String(p.id) === String(productId))
  const first = row?.cats[0]
  if (!first) return []
  const [hubSlug, subSlug] = first.split("/")
  const hub = findHub(hubSlug)
  if (!hub) return []
  const trail = [{ name: hub.name, path: hubPath(hub) }]
  const sub = hub.subs.find((s) => s.slug === subSlug)
  if (sub) trail.push({ name: sub.name, path: subPath(hub, sub) })
  return trail
}

/**
 * Up to `limit` other products from the same subcategory as the product's
 * first category, taken in list order starting just after the product and
 * wrapping round, so every product in a subcategory receives links from its
 * neighbours (raw-HTML "Related products" on prerendered product pages,
 * mirroring the related-products rail the product page shows).
 */
export function relatedProductsFor(productId: string | number | undefined, limit = 8): CategoryProduct[] {
  if (productId == null || productId === "") return []
  const row = CATEGORY_PRODUCTS.find((p) => String(p.id) === String(productId))
  const first = row?.cats[0]
  if (!row || !first) return []
  const pool = CATEGORY_PRODUCTS.filter((p) => p.cats.includes(first))
  const at = pool.findIndex((p) => p.id === row.id)
  const out: CategoryProduct[] = []
  for (let k = 1; k < pool.length && out.length < limit; k++) {
    const p = pool[(at + k) % pool.length]
    if (p.id !== row.id && p.slug !== row.slug) out.push(p)
  }
  return out
}

/** Brands with products in a list, most products first. */
export function brandsIn(products: CategoryProduct[]) {
  const counts = new Map<number, number>()
  for (const p of products) if (p.brandId != null) counts.set(p.brandId, (counts.get(p.brandId) ?? 0) + 1)
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id, count]) => ({ id, name: brandNameOf(id), href: brandHrefOf(id), count }))
}

/** Every hub and subcategory path, for routes, sitemap and prerender. */
export const CATEGORY_PATHS = CATEGORY_HUBS.flatMap((hub) => [hubPath(hub), ...hub.subs.map((sub) => subPath(hub, sub))])
