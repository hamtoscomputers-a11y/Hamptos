/**
 * Ruijie Reyee brand page (/brand/ruijie-reyee) and its 30 model pages
 * (/brand/ruijie-reyee/<model>). Ruijie has no products in the ERP, so this
 * range is static content, supplied on quotation only.
 *
 * Source: the Ruijie Reyee product list Ikshama uploaded on 14 Dec 2026, with
 * every spec checked against the model's official page on reyee.ruijie.com
 * (linked per model in `source`) on 14 Dec 2026. Corrections made to that
 * list are recorded in the project folder 04_Product_SEO/ruijie_reyee/.
 * Copy written to the nerain-content style. No prices, stock or delivery
 * promises per model; HamtoS is an authorized partner (confirmed 9 Dec 2026).
 *
 * Images: Ruijie's official product photos, loaded from Ruijie's own CDN
 * (eo-sgp-cos.ruijie.com), as used by Ruijie partners. Ikshama approved
 * product photos from another source on 14 Dec 2026.
 *
 * Generated from HamtoS_Ruijie_Reyee_Product_Copy_2026-12-14.xlsx. Keep the
 * URL list in scripts/generate-sitemap.mjs (RUIJIE_URLS) in step.
 */

export interface ReyeeProduct {
  sku: string;
  slug: string;
  /** H1 and product name. */
  name: string;
  /** Site category hub this model belongs to. */
  hub: string;
  /** Group on the brand page. */
  group: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  short: string;
  description: string[];
  specs: string[];
  alt: string;
  image: string;
  /** Official Ruijie page the specs were checked against. */
  source: string;
}

export const RUIJIE_SLUG = "ruijie-reyee";
export const RUIJIE_PATH = `/brand/${RUIJIE_SLUG}`;
export const reyeePath = (p: Pick<ReyeeProduct, "slug">) =>
  `${RUIJIE_PATH}/${p.slug}`;
export const reyeeQuoteHref = (what: string) =>
  `/get-quote?source=ruijie-reyee&productName=${encodeURIComponent(what)}`;

export const RUIJIE_BRAND = {
  metaTitle: "Ruijie Reyee Access Points, PoE Switches & Routers | HamtoS",
  metaDescription:
    "Ruijie Reyee Wi-Fi 6 and Wi-Fi 7 access points, cloud PoE switches, routers and wireless bridges. Ask HamtoS for a quotation for your project.",
  h1: "Ruijie Reyee networking equipment",
  lines:
    "Reyee access points, PoE switches, cloud routers and wireless bridges",
  intro: [
    "Reyee is Ruijie Networks' range for small and mid-sized networks: ceiling and outdoor access points, PoE switches built for CCTV, cloud-managed routers and point-to-point wireless links. Everything in the range is set up and monitored from the Ruijie Cloud app, and Ruijie does not charge for that cloud management.",
    "HamtoS is an authorized Ruijie partner. We supply Reyee equipment to installers, IT teams and resellers in Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda. Send us your list of models and quantities and we'll come back with a quotation. Bulk and project orders get project pricing.",
  ],
  sections: [
    {
      id: "access-points",
      title: "Reyee access points",
      groups: [
        "Indoor access points",
        "Wall plate access points",
        "Outdoor access points",
      ],
      category: {
        label: "All access points",
        href: "/category/wireless/access-points",
      },
      text: [
        "The RAP2200(E) and RAP2200(F) are dual-band Wi-Fi 5 ceiling units for offices and small hotels. For new installs, most people now pick Wi-Fi 6: the RAP2260(G) (AX1800) for classrooms and offices, the RAP2266 (AX3000) where you need up to 512 clients per AP, and the RAP2260(H) (AX6000, dual 2.5G ports) for halls and lecture theatres. The RAP72Pro brings Wi-Fi 7 (BE5000) to a ceiling AP. Hotel rooms and dorms suit the RAP1200(F), which mounts on a standard wall junction box.",
        "Outdoors, the RAP62-OD (AX3000, IP65) and RAP72Pro-OD (Wi-Fi 7, IP65) mount on a wall or pole. The RAP6262(G) and RAP6260(H) are IP68 omni units for campuses, resorts and car parks.",
      ],
    },
    {
      id: "poe-switches",
      title: "PoE switches for CCTV and Wi-Fi",
      groups: ["PoE switches", "Unmanaged switches"],
      category: {
        label: "All PoE switches",
        href: "/category/network-switches/poe-switches",
      },
      text: [
        "Reyee's smart PoE switches (RG-ES205GC-P up to RG-ES228GS-P) spot IP cameras and NVRs on their ports, raise an alarm when a camera drops offline, and let you reboot a single port from your phone. Extend mode pushes data and power up to 250 m on a port, at 10 Mbps. The ES110GS-P-L and ES118GS-P-L are unmanaged options with 8 and 16 PoE+ ports. For a desk with no PoE, there's the ES05G-L 5-port Gigabit switch.",
      ],
    },
    {
      id: "routers",
      title: "Cloud-managed routers",
      groups: ["Cloud routers"],
      category: {
        label: "All routers",
        href: "/category/routers-firewalls/routers",
      },
      text: [
        "The EG105G-V3 is a 5-port Gigabit router for up to 100 users. Its PoE twin, the EG105G-P-V3, powers 4 devices. The EG210G-P-V3 has 10 ports, 8 with PoE, and is rated for 200 users. For bigger offices, the EG305GH-P-E handles 350 users and 64 VPN tunnels, and the EG406XS adds 2.5G ports, a 10G SFP+ port and 400 users.",
      ],
    },
    {
      id: "wireless-bridges",
      title: "Wireless bridges and PoE injector",
      groups: ["Wireless bridges", "PoE injectors"],
      category: { label: "All wireless products", href: "/category/wireless" },
      text: [
        "The AirMetro460G is a 5 GHz CPE with a 23 dBi antenna, rated for point-to-point links up to 15 km. The AirMetro550G-B base station serves up to 32 CPEs. For a camera on a gate or lift shaft, the EST310 V2 kit comes as a pre-paired pair and covers about 1 km. The RG-POE-AF15 is a passive 52 V injector for powering a single Reyee device where the switch has no PoE.",
      ],
    },
  ],
  cta: "Need a Reyee bill of materials checked? Send the floor plan or the camera count and we'll suggest models and quote for the full list.",
  faq: [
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
};

export const REYEE_PRODUCTS: ReyeeProduct[] = [
  {
    sku: "RG-RAP2260(G)",
    slug: "rg-rap2260g",
    name: "Ruijie Reyee RG-RAP2260(G) Wi-Fi 6 AX1800 Ceiling Access Point",
    hub: "Wireless",
    group: "Indoor access points",
    keyword: "RG-RAP2260(G)",
    metaTitle: "Ruijie RG-RAP2260(G) Wi-Fi 6 AX1800 Ceiling AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP2260(G): dual-band Wi-Fi 6 AX1800 ceiling AP, 2 Gigabit ports, PoE or DC power, Ruijie Cloud managed. Ask HamtoS for a quote.",
    short:
      "Dual-band Wi-Fi 6 (AX1800) ceiling access point with two Gigabit ports and free Ruijie Cloud management.",
    description: [
      "Most offices, classrooms and small hotels don't need a flagship AP. They need something that holds 30 to 60 phones and laptops per room without dropping calls. The RG-RAP2260(G) is Ruijie's Wi-Fi 6 answer to that: AX1800, 2x2 on each band, up to 1201 Mbps on 5 GHz and 573 Mbps on 2.4 GHz.",
      "It has two Gigabit ports, takes power from PoE/PoE+ or a 12 V adapter, and draws 15.5 W at most. Setup runs through the Ruijie Cloud app, where new APs join the network on their own and you can add more units with Reyee Mesh where cabling is awkward.",
    ],
    specs: [
      "Wi-Fi 6, AX1800, 2x2 MU-MIMO on 2.4 GHz and 5 GHz",
      "2 x 10/100/1000BASE-T ports",
      "Power: PoE/PoE+ or 12 V DC, 15.5 W max",
      "Up to 256 associated clients",
      "Ceiling or wall mount, 194 x 194 x 35 mm, IP41",
      "Ruijie Cloud and Reyee app management, Reyee Mesh",
    ],
    alt: "Ruijie Reyee RG-RAP2260(G) Wi-Fi 6 AX1800 Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-18/202251826473299.jpg",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2260g/",
  },
  {
    sku: "RG-RAP2266",
    slug: "rg-rap2266",
    name: "Ruijie Reyee RG-RAP2266 Wi-Fi 6 AX3000 Ceiling Access Point",
    hub: "Wireless",
    group: "Indoor access points",
    keyword: "RG-RAP2266",
    metaTitle: "Ruijie RG-RAP2266 Wi-Fi 6 AX3000 Ceiling AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP2266 AX3000 Wi-Fi 6 ceiling AP: 2401 Mbps on 5 GHz, up to 512 clients, Ruijie Cloud managed. Request a HamtoS quotation.",
    short:
      "Round Wi-Fi 6 AX3000 ceiling AP rated for up to 512 clients, with a single Gigabit port.",
    description: [
      "Busy rooms are where the RG-RAP2266 earns its place. The 5 GHz radio runs at up to 2401 Mbps and the AP is rated for 512 associated clients, which suits conference rooms, restaurants and open-plan floors.",
      "There is one Gigabit port. Power comes from PoE/PoE+ or a 12 V 2 A adapter, with an 18 W maximum draw. Ruijie Cloud and the Reyee app handle setup, roaming (802.11k/v) and remote monitoring, and the round housing mounts on a ceiling or wall.",
    ],
    specs: [
      "Wi-Fi 6, AX3000: 2401 Mbps (5 GHz) + 573 Mbps (2.4 GHz)",
      "1 x 10/100/1000BASE-T port",
      "Power: PoE/PoE+ or 12 V DC, 18 W max",
      "Up to 512 associated clients",
      "Ceiling or wall mount, IP41",
      "Reyee Mesh, 802.11k/v roaming, Ruijie Cloud",
    ],
    alt: "Ruijie Reyee RG-RAP2266 Wi-Fi 6 AX3000 Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-05-16/8d65b49286564d1494012cd0a407a380.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rap2266/",
  },
  {
    sku: "RG-RAP2260(H)",
    slug: "rg-rap2260h",
    name: "Ruijie Reyee RG-RAP2260(H) Wi-Fi 6 AX6000 High-Density Ceiling Access Point",
    hub: "Wireless",
    group: "Indoor access points",
    keyword: "RG-RAP2260(H)",
    metaTitle: "Ruijie RG-RAP2260(H) AX6000 High-Density Wi-Fi 6 AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP2260(H): AX6000 4x4 Wi-Fi 6 ceiling AP with dual 2.5G ports for halls and lecture rooms. Ask HamtoS for project pricing.",
    short:
      "4x4 Wi-Fi 6 AX6000 ceiling AP with two 2.5G ports, made for halls, lecture theatres and event spaces.",
    description: [
      "A lecture theatre with 300 students is a different problem from a 10-desk office. The RG-RAP2260(H) is built for the first one: 4x4 MU-MIMO on both bands, 4803 Mbps on 5 GHz and 1147 Mbps on 2.4 GHz, and up to 512 clients.",
      "Two 2.5G ports feed it, so the wired side won't hold the radios back. It needs PoE+ or PoE++ (40 W max), or a 48 V adapter. Management is through Ruijie Cloud, with self-organizing network setup and Reyee Mesh.",
    ],
    specs: [
      "Wi-Fi 6, AX6000, 8 spatial streams (4x4 + 4x4)",
      "2 x 10/100/1000/2500BASE-T ports",
      "Power: PoE+/PoE++ or 48 V DC, 40 W max",
      "Up to 512 associated clients",
      "230 x 230 x 49.5 mm, ceiling or wall mount",
      "Ruijie Cloud, Reyee Mesh, co-channel roaming",
    ],
    alt: "Ruijie Reyee RG-RAP2260(H) Wi-Fi 6 AX6000 High-Density Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/10-12/2022101229354944.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2260h/",
  },
  {
    sku: "RG-RAP2200(E)",
    slug: "rg-rap2200e",
    name: "Ruijie Reyee RG-RAP2200(E) Wi-Fi 5 Dual-Band Ceiling Access Point",
    hub: "Wireless",
    group: "Indoor access points",
    keyword: "RG-RAP2200(E)",
    metaTitle: "Ruijie RG-RAP2200(E) Wi-Fi 5 1267Mbps Ceiling AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP2200(E) Wi-Fi 5 ceiling AP: 1267 Mbps dual-band, 2 Gigabit ports, PoE or DC, Ruijie Cloud app. Ask HamtoS for a quotation.",
    short:
      "Dual-band Wi-Fi 5 ceiling AP (867 + 400 Mbps) with two Gigabit ports, for small offices and shops.",
    description: [
      "The RG-RAP2200(E) is a plain, dependable Wi-Fi 5 ceiling AP for sites that don't need Wi-Fi 6 yet. It runs 802.11ac Wave 2 at 867 Mbps on 5 GHz and 400 Mbps on 2.4 GHz, and handles up to 110 clients.",
      "You get two Gigabit ports, and it runs on PoE/PoE+ or a 12 V adapter at under 13 W. The Ruijie Cloud app sets it up in a few minutes and has a one-click Wi-Fi optimisation tool for crowded channels.",
    ],
    specs: [
      "Wi-Fi 5 (802.11ac Wave 2), 2x2 on each band, up to 1266 Mbps",
      "2 x 10/100/1000BASE-T ports",
      "Power: PoE/PoE+ or 12 V DC, 12.95 W max",
      "Up to 110 clients",
      "194 x 194 x 35 mm, ceiling or wall mount",
      "Ruijie Cloud, Reyee Mesh",
    ],
    alt: "Ruijie Reyee RG-RAP2200(E) Wi-Fi 5 Dual-Band Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-11-16/e4b7da56a06b48cd899c1a8c2ba13685.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2200e/",
  },
  {
    sku: "RG-RAP2200(F)",
    slug: "rg-rap2200f",
    name: "Ruijie Reyee RG-RAP2200(F) Wi-Fi 5 Dual-Band Ceiling Access Point",
    hub: "Wireless",
    group: "Indoor access points",
    keyword: "RG-RAP2200(F)",
    metaTitle: "Ruijie RG-RAP2200(F) Wi-Fi 5 1267Mbps Ceiling AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP2200(F) Wi-Fi 5 ceiling AP with 2 Fast Ethernet ports, PoE or DC power and Ruijie Cloud management. Request a HamtoS quote.",
    short:
      "Budget Wi-Fi 5 ceiling AP with the same radios as the RAP2200(E) and two Fast Ethernet (100 Mbps) ports.",
    description: [
      "Same radio, smaller wired ports. The RG-RAP2200(F) matches the (E) on Wi-Fi (867 Mbps on 5 GHz, 400 Mbps on 2.4 GHz, 110 clients) but its two ports are 10/100 Fast Ethernet.",
      "That makes it a fit for sites wired with older 100 Mbps switches, or where the internet line is well under 100 Mbps anyway. If your switches are Gigabit, pick the RAP2200(E) instead. Power is PoE/PoE+ or 12 V DC, and it manages up to 150 devices through Ruijie Cloud.",
    ],
    specs: [
      "Wi-Fi 5 (802.11ac Wave 2), up to 1266 Mbps",
      "2 x 10/100BASE-T (Fast Ethernet) ports",
      "Power: PoE/PoE+ or 12 V DC, 12.95 W max",
      "Up to 110 clients",
      "Ceiling or wall mount",
      "Ruijie Cloud and Reyee app",
    ],
    alt: "Ruijie Reyee RG-RAP2200(F) Wi-Fi 5 Dual-Band Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-11-16/5b3f4e7d743f4249be35324f3e3639fd.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2200f/",
  },
  {
    sku: "RG-RAP1200(F)",
    slug: "rg-rap1200f",
    name: "Ruijie Reyee RG-RAP1200(F) Wi-Fi 5 Wall Plate Access Point",
    hub: "Wireless",
    group: "Wall plate access points",
    keyword: "RG-RAP1200(F)",
    metaTitle: "Ruijie RG-RAP1200(F) Wi-Fi 5 Wall Plate AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP1200(F): Wi-Fi 5 wall plate AP for hotel rooms and dorms, fits a junction box, PoE powered, 2 ports. Ask HamtoS for a quote.",
    short:
      "Wi-Fi 5 access point that fits a standard wall junction box, with two 10/100 Ethernet ports, PoE powered.",
    description: [
      "Hotel corridors are a bad place to put the only AP on a floor. Walls and doors eat the signal before it reaches the room. The RG-RAP1200(F) goes inside the room instead, mounted on an 86 mm junction box like a network socket.",
      "It is dual-band Wi-Fi 5 (867 + 400 Mbps) for up to 110 clients, runs on 802.3af PoE only and draws 8 W. It has two 10/100 Fast Ethernet ports. Rooms are added and watched from the Ruijie Cloud app.",
    ],
    specs: [
      "Wi-Fi 5 (802.11ac Wave 2), up to 1266 Mbps",
      "2 x 10/100BASE-T ports",
      "Power: PoE (802.3af) only, 8 W max",
      "86 x 86 x 29.3 mm, junction box mount, IP41",
      "Up to 110 clients",
      "Ruijie Cloud, self-organizing network",
    ],
    alt: "Ruijie Reyee RG-RAP1200(F) Wi-Fi 5 Wall Plate Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/6-23/202262359199673.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-wall-ap/rg-rap1200f/",
  },
  {
    sku: "RG-RAP6262(G)",
    slug: "rg-rap6262g",
    name: "Ruijie Reyee RG-RAP6262(G) Wi-Fi 6 AX1800 Outdoor Omni Access Point",
    hub: "Wireless",
    group: "Outdoor access points",
    keyword: "RG-RAP6262(G)",
    metaTitle: "Ruijie RG-RAP6262(G) Wi-Fi 6 Outdoor Omni AP, IP68 | HamtoS",
    metaDescription:
      "Reyee RG-RAP6262(G) AX1800 outdoor omni AP: IP68, -30 to 65 C, 6 kV lightning protection, wall or pole. Ask HamtoS for pricing.",
    short:
      "IP68 outdoor Wi-Fi 6 (AX1800) omni AP for campuses, resorts and parking areas, wall or pole mounted.",
    description: [
      "Outdoor Wi-Fi has to survive rain, heat and the odd lightning strike before it can be fast. The RG-RAP6262(G) is IP68 rated, works from -30 to +65 C and has 6 kV lightning protection.",
      "On the radio side it is Wi-Fi 6 AX1800 with 256 clients. Ruijie quotes a field-tested radius of 150 m on 2.4 GHz and 400 m on 5 GHz, and says real range depends on the site and the devices. It has two Gigabit ports and takes PoE+ or 12 V DC. Pole clamps come in the box.",
    ],
    specs: [
      "Wi-Fi 6, AX1800 (1201 + 573 Mbps)",
      "2 x 10/100/1000BASE-T ports",
      "Power: PoE+ or 12 V DC, 18 W max",
      "IP68, -30 to +65 C, 6 kV lightning protection",
      "Wall or pole mount, pole clamps included",
      "Ruijie Cloud, Reyee Mesh",
    ],
    alt: "Ruijie Reyee RG-RAP6262(G) Wi-Fi 6 AX1800 Outdoor Omni Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/8-17/202281731822386.jpg",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap6262g/",
  },
  {
    sku: "RG-RAP6260(H)",
    slug: "rg-rap6260h",
    name: "Ruijie Reyee RG-RAP6260(H) Wi-Fi 6 AX6000 High-Density Outdoor Access Point",
    hub: "Wireless",
    group: "Outdoor access points",
    keyword: "RG-RAP6260(H)",
    metaTitle: "Ruijie RG-RAP6260(H) AX6000 Outdoor High-Density AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP6260(H): AX6000 outdoor Wi-Fi 6 AP with 2.5G and SFP uplinks, IP68, 512 clients. Ask HamtoS for project pricing.",
    short:
      "IP68 AX6000 outdoor AP with a 2.5G port and a fibre SFP port, for stadiums, squares and large campuses.",
    description: [
      "Think of a football pitch, a market square or a university quad with hundreds of phones in one spot. The RG-RAP6260(H) runs 4x4 MU-MIMO on both bands (4803 + 1147 Mbps) and is rated for 512 clients.",
      "It has a 2.5G copper port and a 1G SFP port, so you can run fibre to it when the switch is far away. Power is PoE+/PoE++ or 48 V DC, up to 40 W. The housing is IP68 and rated from -40 to +65 C.",
    ],
    specs: [
      "Wi-Fi 6, AX6000, 8 spatial streams",
      "1 x 2.5GBASE-T + 1 x 1G SFP",
      "Power: PoE+/PoE++ or 48 V DC, 40 W max",
      "Up to 512 clients",
      "IP68, -40 to +65 C",
      "Wall or pole mount, Ruijie Cloud, Reyee Mesh",
    ],
    alt: "Ruijie Reyee RG-RAP6260(H) Wi-Fi 6 AX6000 High-Density Outdoor Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2025-04-30/Frame%2010-20250430-102101.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rap6260h/",
  },
  {
    sku: "RG-RAP62-OD",
    slug: "rg-rap62-od",
    name: "Ruijie Reyee RG-RAP62-OD Wi-Fi 6 AX3000 Indoor/Outdoor Access Point",
    hub: "Wireless",
    group: "Outdoor access points",
    keyword: "RG-RAP62-OD",
    metaTitle: "Ruijie RG-RAP62-OD AX3000 Indoor/Outdoor Wi-Fi 6 AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP62-OD: slim AX3000 Wi-Fi 6 AP for indoors or outdoors, IP65, PoE powered, up to 512 clients. Ask HamtoS for a quote.",
    short:
      "Slim AX3000 Wi-Fi 6 access point rated IP65, for terraces, warehouses and building exteriors.",
    description: [
      "The RG-RAP62-OD is a narrow box, 70 x 35 x 200 mm, that works on a terrace wall as well as inside a warehouse. It is AX3000 Wi-Fi 6 (2401 Mbps on 5 GHz) with up to 512 clients.",
      "One Gigabit port carries data and PoE/PoE+ power, with a 16 W maximum draw. It is IP65 rated, works from -30 to +65 C, and has 4 kV lightning and 15 kV ESD protection. Wall and pole mounting are both supported.",
    ],
    specs: [
      "Wi-Fi 6, AX3000 (2401 + 573 Mbps)",
      "1 x 10/100/1000BASE-T port",
      "Power: PoE/PoE+ only, 16 W max",
      "IP65, -30 to +65 C",
      "70 x 35 x 200 mm, wall or pole",
      "Ruijie Cloud, Reyee Mesh",
    ],
    alt: "Ruijie Reyee RG-RAP62-OD Wi-Fi 6 AX3000 Indoor/Outdoor Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-06-14/2e0cbd7b0d3f4199bb095fbe75532f1b.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap62-od/",
  },
  {
    sku: "RG-RAP72Pro",
    slug: "rg-rap72pro",
    name: "Ruijie Reyee RG-RAP72Pro Wi-Fi 7 BE5000 Ceiling Access Point",
    hub: "Wireless",
    group: "Indoor access points",
    keyword: "RG-RAP72Pro",
    metaTitle: "Ruijie RG-RAP72Pro Wi-Fi 7 BE5000 Ceiling AP | HamtoS",
    metaDescription:
      "Reyee RG-RAP72Pro Wi-Fi 7 BE5000 ceiling AP with MLO, a 2.5G port and Ruijie Cloud management. Ask HamtoS for a quotation.",
    short:
      "Dual-band Wi-Fi 7 (BE5000) ceiling AP with MLO, 4K-QAM and a 2.5G uplink.",
    description: [
      "If you are cabling a new office this year and want the APs to last, Wi-Fi 7 is worth a look. The RG-RAP72Pro is Ruijie's dual-band Wi-Fi 7 ceiling unit: 4323 Mbps on 5 GHz (3x3) and 688 Mbps on 2.4 GHz, with multi-link operation and 4K-QAM.",
      "It has one 2.5G port and one Gigabit port, and runs on PoE/PoE+ or a 12 V adapter (30 W max). Note it has no 6 GHz radio. Ruijie Cloud and the Reyee app handle setup, mesh and roaming.",
    ],
    specs: [
      "Wi-Fi 7, BE5000 (4323 + 688 Mbps), dual-band, no 6 GHz",
      "1 x 2.5GBASE-T + 1 x 10/100/1000BASE-T",
      "Power: PoE/PoE+ or 12 V DC, 30 W max",
      "Up to 511 clients",
      "208 x 208 x 40 mm, ceiling or wall, IP41",
      "MLO, 4K-QAM, Ruijie Cloud",
    ],
    alt: "Ruijie Reyee RG-RAP72Pro Wi-Fi 7 BE5000 Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-08-05/ee811436ed1b4ba7abcc31970a65d323.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap72pro/",
  },
  {
    sku: "RG-RAP72Pro-OD",
    slug: "rg-rap72pro-od",
    name: "Ruijie Reyee RG-RAP72Pro-OD Wi-Fi 7 BE5040 Indoor/Outdoor Access Point",
    hub: "Wireless",
    group: "Outdoor access points",
    keyword: "RG-RAP72Pro-OD",
    metaTitle: "Ruijie RG-RAP72Pro-OD Wi-Fi 7 Outdoor Access Point | HamtoS",
    metaDescription:
      "Reyee RG-RAP72Pro-OD: Wi-Fi 7 BE5040 AP for indoor or outdoor use, IP65, 2.5G port, PoE powered. Request a HamtoS quotation.",
    short:
      "IP65 Wi-Fi 7 (BE5040) access point for outdoor dining, retail fronts and courtyards.",
    description: [
      "The RG-RAP72Pro-OD takes the same Wi-Fi 7 radios as the RAP72Pro (4323 Mbps on 5 GHz, 688 Mbps on 2.4 GHz, MLO) and puts them in an IP65 housing for walls and poles.",
      "Power and data come over a single 2.5G port with PoE/PoE+, 21 W maximum. It runs from -30 to +65 C and handles up to 511 clients. Ruijie pitches it at retail sites, and it is managed in Ruijie Cloud alongside indoor Reyee APs.",
    ],
    specs: [
      "Wi-Fi 7, BE5040, dual-band",
      "1 x 10/100/1000/2500BASE-T port",
      "Power: PoE/PoE+ only, 21 W max",
      "IP65, -30 to +65 C",
      "90 x 46 x 239 mm, wall or pole",
      "Up to 511 clients, Reyee Mesh, Ruijie Cloud",
    ],
    alt: "Ruijie Reyee RG-RAP72Pro-OD Wi-Fi 7 BE5040 Indoor/Outdoor Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-11-14/Frame%203-20241114-141614.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap72pro-od/",
  },
  {
    sku: "RG-EG105G-P-V3",
    slug: "rg-eg105g-p-v3",
    name: "Ruijie Reyee RG-EG105G-P-V3 5-Port Gigabit Cloud Managed PoE Router",
    hub: "Routers & Firewalls",
    group: "Cloud routers",
    keyword: "RG-EG105G-P-V3",
    metaTitle: "Ruijie RG-EG105G-P-V3 5-Port Cloud PoE Router | HamtoS",
    metaDescription:
      "Reyee RG-EG105G-P-V3: 5 Gigabit ports, 4 PoE+ (54 W), 100 users, dual WAN, VPN, 3-year warranty. Ask HamtoS for a quotation.",
    short:
      "Small-office router with 5 Gigabit ports, 4 of them PoE+, for up to 100 users.",
    description: [
      "One box for a shop or a 20-person office: the RG-EG105G-P-V3 routes the internet line and powers up to four APs or cameras from its PoE+ ports (54 W total).",
      "Ruijie rates it for 100 concurrent users, 600 Mbps in normal mode and 1000 Mbps in turbo mode. It supports multi-WAN load balancing and failover, IPSec, OpenVPN, PPTP and L2TP VPNs, and a captive portal. Ruijie gives a 3-year warranty.",
    ],
    specs: [
      "5 x 10/100/1000BASE-T (1 WAN, 3 LAN fixed)",
      "4 x PoE+ out, 54 W budget",
      "100 recommended users, up to 1000 Mbps",
      "IPSec, OpenVPN, PPTP, L2TP",
      "Desktop, 206.5 x 108.5 x 28 mm",
      "Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-EG105G-P-V3 5-Port Gigabit Cloud Managed PoE Router",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/232132353c25439d86dd2a3bb9c8ac34.png",
    source:
      "https://reyee.ruijie.com/th-th/products/reyee-router/eg-series/eg105g-p-v3/",
  },
  {
    sku: "RG-EG105G-V3",
    slug: "rg-eg105g-v3",
    name: "Ruijie Reyee RG-EG105G-V3 5-Port Gigabit Cloud Managed Router",
    hub: "Routers & Firewalls",
    group: "Cloud routers",
    keyword: "RG-EG105G-V3",
    metaTitle: "Ruijie RG-EG105G-V3 5-Port Gigabit Cloud Router | HamtoS",
    metaDescription:
      "Reyee RG-EG105G-V3 cloud router: 5 Gigabit ports, 100 users, dual WAN failover, VPN, captive portal, 3-year warranty. Ask HamtoS.",
    short:
      "5-port Gigabit cloud router for up to 100 users, with dual WAN failover and VPN.",
    description: [
      "The RG-EG105G-V3 is the non-PoE version of the EG105G-P-V3. Use it where your APs already get power from a PoE switch.",
      "Two internet lines? It balances traffic across them and fails over when one drops. It supports IPSec, OpenVPN, PPTP and L2TP, blocks apps using an auto-updated app library, and lets you reach an NVR remotely. Rated for 100 users and up to 1000 Mbps, with a 3-year Ruijie warranty.",
    ],
    specs: [
      "5 x 10/100/1000BASE-T (1 WAN, 3 LAN fixed)",
      "100 recommended users",
      "600 Mbps normal, 1000 Mbps turbo",
      "IPSec, OpenVPN, PPTP, L2TP",
      "Desktop, 0.406 kg",
      "Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-EG105G-V3 5-Port Gigabit Cloud Managed Router",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/520e2284a2c74b028c861b66579c935a.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/eg105gv3/",
  },
  {
    sku: "RG-EG210G-P-V3",
    slug: "rg-eg210g-p-v3",
    name: "Ruijie Reyee RG-EG210G-P-V3 10-Port Gigabit Cloud Managed PoE Router",
    hub: "Routers & Firewalls",
    group: "Cloud routers",
    keyword: "RG-EG210G-P-V3",
    metaTitle: "Ruijie RG-EG210G-P-V3 10-Port Cloud PoE Router | HamtoS",
    metaDescription:
      "Reyee RG-EG210G-P-V3: 10 Gigabit ports, 8 PoE+ (110 W), 200 users, VPN, Ruijie Cloud, 3-year warranty. Ask HamtoS for a quote.",
    short:
      "10-port Gigabit router with 8 PoE+ ports and a 110 W budget, for up to 200 users.",
    description: [
      "For a guest house, clinic or school block, the RG-EG210G-P-V3 can be the router and the PoE switch at once. It has 10 Gigabit ports, 8 of them PoE+ with 110 W shared between them.",
      "Ruijie rates it for 200 users. It supports IPSec, OpenVPN, PPTP and L2TP VPNs, and you manage it with your APs in the Ruijie Cloud app. Desktop unit, 3-year warranty.",
    ],
    specs: [
      "10 x 10/100/1000BASE-T (1 WAN, 6 LAN fixed)",
      "8 x PoE+ out, 110 W budget",
      "200 recommended users",
      "600 Mbps normal, 1000 Mbps turbo",
      "Desktop, 202 x 108 x 28 mm",
      "Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-EG210G-P-V3 10-Port Gigabit Cloud Managed PoE Router",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/0c7030d2f7fd4a69a6c65be88da3bada.png",
    source:
      "https://reyee.ruijie.com/es-es/products/reyee-router/eg-series/eg210g-p-v3/",
  },
  {
    sku: "RG-EG305GH-P-E",
    slug: "rg-eg305gh-p-e",
    name: "Ruijie Reyee RG-EG305GH-P-E 5-Port Gigabit High-Performance PoE Router",
    hub: "Routers & Firewalls",
    group: "Cloud routers",
    keyword: "RG-EG305GH-P-E",
    metaTitle: "Ruijie RG-EG305GH-P-E 5-Port PoE Router, 350 Users | HamtoS",
    metaDescription:
      "Reyee RG-EG305GH-P-E: 1.5 Gbps cloud router for 350 users, 4 PoE ports (60 W), 64 VPN tunnels. Ask HamtoS for a quotation.",
    short:
      "Cloud-managed PoE router for up to 350 users, 1.5 Gbps throughput and 64 VPN tunnels.",
    description: [
      "Branch offices that link back to head office need VPN headroom more than raw ports. The RG-EG305GH-P-E supports 64 VPN tunnels and up to 300 VPN users, with OpenVPN, IPSec, L2TP and PPTP.",
      "Ruijie rates it for 350 concurrent users and 1500 Mbps. It has 5 Gigabit ports with PoE on 4 of them (60 W budget), a 1.35 GHz dual-core CPU and 512 MB RAM. Managed from Ruijie Cloud.",
    ],
    specs: [
      "5 x 10/100/1000BASE-T",
      "4 x PoE out, 60 W budget",
      "350 recommended users, 1500 Mbps",
      "64 VPN tunnels, 300 VPN users",
      "Desktop, 202 x 108 x 28 mm",
      "Ruijie Cloud and Reyee app",
    ],
    alt: "Ruijie Reyee RG-EG305GH-P-E 5-Port Gigabit High-Performance PoE Router",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/7-13/202271341372101.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/rg-eg305gh-p-e/",
  },
  {
    sku: "RG-EG406XS",
    slug: "rg-eg406xs",
    name: "Ruijie Reyee RG-EG406XS Multi-Gigabit Cloud Managed Router with 10G SFP+",
    hub: "Routers & Firewalls",
    group: "Cloud routers",
    keyword: "RG-EG406XS",
    metaTitle: "Ruijie RG-EG406XS 2.5G Router with 10G SFP+ | HamtoS",
    metaDescription:
      "Reyee RG-EG406XS: 5 x 2.5G ports plus 10G SFP+, 400 users, 3.5 Gbps, 100 IPsec tunnels, desk or rack. Ask HamtoS for a quote.",
    short:
      "Multi-gigabit cloud router with five 2.5G ports and one 10G SFP+ port, for up to 400 users.",
    description: [
      "Fibre internet above 1 Gbps is no longer rare in business districts, and a Gigabit router wastes it. The RG-EG406XS has five 2.5G copper ports and a 10G SFP+ port, with up to 3500 Mbps throughput in turbo mode.",
      "It is rated for 400 users and 100 IPsec tunnels, balances several WAN lines, and shapes bandwidth by app and by user. Quad-core 2.0 GHz CPU, 1 GB RAM. It sits on a desk or in a 1U rack space.",
    ],
    specs: [
      "5 x 10/100/1000/2500BASE-T + 1 x 10G SFP+",
      "400 recommended users",
      "3500 Mbps turbo, 2500 Mbps normal",
      "100 IPsec VPN tunnels",
      "Desk or 1U rack mount",
      "Ruijie Cloud",
    ],
    alt: "Ruijie Reyee RG-EG406XS Multi-Gigabit Cloud Managed Router with 10G SFP+",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2025-09-09/Frame%201-20250909-100402.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/rg-eg406xs/",
  },
  {
    sku: "RG-ES206GS-P",
    slug: "rg-es206gs-p",
    name: "Ruijie Reyee RG-ES206GS-P 6-Port Gigabit Smart Cloud Managed PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES206GS-P",
    metaTitle: "Ruijie RG-ES206GS-P 6-Port Smart PoE Switch | HamtoS",
    metaDescription:
      "Reyee RG-ES206GS-P: 6-port Gigabit smart switch, 4 PoE+ (54 W), SFP, camera detection, 250 m mode, 3-year warranty. Ask HamtoS.",
    short:
      "Small smart PoE switch with 4 PoE+ ports (54 W), an SFP port and CCTV tools in Ruijie Cloud.",
    description: [
      "Four cameras and an NVR is a common small-site job, and the RG-ES206GS-P is sized for it. Four ports deliver PoE+ (802.3af/at) from a 54 W budget, and an SFP port lets you bring in fibre.",
      "In Ruijie Cloud the switch recognises IP cameras and NVRs, warns you when a camera goes offline and reboots a single port on request. It is fanless and carries a 3-year Ruijie warranty.",
    ],
    specs: [
      "6 Gigabit ports incl. combo, plus 1G SFP",
      "4 x PoE+ (802.3af/at), 54 W budget",
      "12 Gbps switching capacity",
      "Camera/NVR detection, offline alarm, port reboot",
      "Extend mode up to 250 m",
      "Fanless, Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES206GS-P 6-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-08-16/75b3a6fe28f24e829ac863e3b710eb78.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es206gs/",
  },
  {
    sku: "RG-ES209GC-P",
    slug: "rg-es209gc-p",
    name: "Ruijie Reyee RG-ES209GC-P 9-Port Gigabit Smart Cloud Managed PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES209GC-P",
    metaTitle: "Ruijie RG-ES209GC-P 9-Port Smart PoE Switch, 120 W | HamtoS",
    metaDescription:
      "Reyee RG-ES209GC-P: 9 Gigabit ports, 8 PoE+ with 120 W, camera detection, cloud managed, fanless, 3-year warranty. Ask HamtoS.",
    short:
      "9-port Gigabit smart switch with 8 PoE+ ports and a 120 W budget, fanless.",
    description: [
      "Eight cameras or eight APs, one uplink. The RG-ES209GC-P has 8 PoE+ ports sharing 120 W and a ninth Gigabit port for the NVR or the router.",
      "VLANs are set from the Ruijie Cloud app, so you don't need a laptop on site. It detects cameras on its ports, flags any that drop, and has a 250 m extend mode for far-off cameras. Fanless, 3-year warranty.",
    ],
    specs: [
      "9 x 10/100/1000BASE-T",
      "8 x PoE+ (802.3af/at), 120 W budget",
      "18 Gbps switching capacity",
      "Camera/NVR detection, PoE watchdog",
      "Extend mode up to 250 m",
      "Fanless, Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES209GC-P 9-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-10/202251027525239.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es209gc-p/",
  },
  {
    sku: "RG-ES210GS-P",
    slug: "rg-es210gs-p",
    name: "Ruijie Reyee RG-ES210GS-P 10-Port Gigabit Smart Cloud Managed PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES210GS-P",
    metaTitle: "Ruijie RG-ES210GS-P 10-Port Smart PoE Switch, SFP | HamtoS",
    metaDescription:
      "Reyee RG-ES210GS-P: 8 PoE+ ports (120 W), combo and SFP fibre uplink, camera detection, fanless, 3-year warranty. Ask HamtoS.",
    short:
      "10-port smart PoE switch with 8 PoE+ ports (120 W) and an SFP slot for a fibre uplink.",
    description: [
      "Pick the RG-ES210GS-P over the ES209GC-P when the cameras sit far from the server room and you want fibre back to it. It keeps 8 PoE+ ports with 120 W and adds a combo port and a 1G SFP port.",
      "Switching capacity is 20 Gbps. The same CCTV tools apply: camera and NVR recognition, offline alarms, port-by-port reboot and a 250 m extend mode. Fanless, 3-year warranty.",
    ],
    specs: [
      "10 Gigabit RJ45 incl. 1 combo, plus 1 x 1G SFP",
      "8 x PoE+ (802.3af/at), 120 W budget",
      "20 Gbps switching capacity",
      "Camera/NVR detection, IPC offline alarm",
      "Extend mode up to 250 m",
      "Fanless, Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES210GS-P 10-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-08-16/439f2a83f8fe43ce8165a2ed4c6ce29f.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es210gs/",
  },
  {
    sku: "RG-ES205GC-P",
    slug: "rg-es205gc-p",
    name: "Ruijie Reyee RG-ES205GC-P 5-Port Gigabit Smart Cloud Managed PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES205GC-P",
    metaTitle: "Ruijie RG-ES205GC-P 5-Port Smart PoE Switch | HamtoS",
    metaDescription:
      "Reyee RG-ES205GC-P: 5 Gigabit ports, 4 PoE+ (54 W), cloud managed, camera detection, fanless, 3-year warranty. Ask HamtoS.",
    short:
      "Compact 5-port Gigabit smart switch with 4 PoE+ ports and a 54 W budget.",
    description: [
      "The smallest of Reyee's smart PoE switches. The RG-ES205GC-P has 5 Gigabit ports: 4 deliver PoE+ from a 54 W budget and the fifth uplinks to your router.",
      "It fits a shop counter, a reception desk or a ceiling void with two APs and two cameras. You still get Ruijie Cloud management, camera detection and the 250 m extend mode. Fanless, 3-year warranty.",
    ],
    specs: [
      "5 x 10/100/1000BASE-T",
      "4 x PoE+, 54 W budget",
      "10 Gbps switching capacity",
      "Camera/NVR detection, loop prevention",
      "Extend mode up to 250 m",
      "Fanless, Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES205GC-P 5-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-30/20225304963997.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es205gc-p/",
  },
  {
    sku: "RG-ES110GS-P-L",
    slug: "rg-es110gs-p-l",
    name: "Ruijie Reyee RG-ES110GS-P-L 10-Port Gigabit Unmanaged PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES110GS-P-L",
    metaTitle: "Ruijie RG-ES110GS-P-L 8-Port PoE+ Unmanaged Switch | HamtoS",
    metaDescription:
      "Reyee RG-ES110GS-P-L unmanaged switch: 8 PoE+ ports (120 W, 30 W per port), 1 Gigabit uplink, SFP, 3-year warranty. Ask HamtoS.",
    short:
      "Unmanaged Gigabit PoE switch: 8 PoE+ ports (120 W), a Gigabit uplink and an SFP port.",
    description: [
      "No settings, no app. The RG-ES110GS-P-L is a plug-in-and-go PoE switch for installers who just need cameras powered: 8 PoE+ ports at up to 30 W each, 120 W in total.",
      "There is a Gigabit uplink and a 1G SFP port. Extend mode runs a port out to 250 m. It is unmanaged, but Ruijie Cloud can still show it if there is a managed Reyee switch on the same network. 3-year warranty.",
    ],
    specs: [
      "9 x 10/100/1000BASE-T + 1 x 1G SFP",
      "8 x PoE+, 120 W budget, up to 30 W per port",
      "20 Gbps switching capacity",
      "Unmanaged, visible in Ruijie Cloud via a managed switch",
      "Extend mode up to 250 m, PoE auto recovery",
      "Metal case, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES110GS-P-L 10-Port Gigabit Unmanaged PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/d6d29b6b20c541c8990568b1610c0ddb.jpg",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es110gs-p-l/",
  },
  {
    sku: "RG-ES118GS-P-L",
    slug: "rg-es118gs-p-l",
    name: "Ruijie Reyee RG-ES118GS-P-L 18-Port Gigabit Unmanaged PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES118GS-P-L",
    metaTitle: "Ruijie RG-ES118GS-P-L 16-Port PoE+ Unmanaged Switch | HamtoS",
    metaDescription:
      "Reyee RG-ES118GS-P-L: 16 PoE+ ports with 247 W, 2 SFP uplinks, unmanaged, 250 m extend mode, 3-year warranty. Ask HamtoS.",
    short: "Unmanaged switch with 16 PoE+ ports (247 W) and two SFP uplinks.",
    description: [
      "Sixteen cameras on one switch with nothing to configure. The RG-ES118GS-P-L gives 16 PoE+ ports sharing 247 W, plus two 1G SFP ports for fibre runs back to the NVR or core.",
      "Switching capacity is 36 Gbps and it works up to 45 C. Like the 10-port model, it is unmanaged but shows in Ruijie Cloud when a managed Reyee switch is on the network. 3-year warranty.",
    ],
    specs: [
      "16 x PoE+ RJ45 + 2 x 1G SFP",
      "247 W PoE budget",
      "36 Gbps switching capacity",
      "Unmanaged, extend mode up to 250 m",
      "0 to 45 C operating",
      "3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES118GS-P-L 18-Port Gigabit Unmanaged PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/c3b08553b5eb41809612aeca9c68a8dd.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es118gs-p-l/",
  },
  {
    sku: "RG-ES220GS-P",
    slug: "rg-es220gs-p",
    name: "Ruijie Reyee RG-ES220GS-P 20-Port Gigabit Smart Cloud Managed PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES220GS-P",
    metaTitle: "Ruijie RG-ES220GS-P 20-Port Smart PoE Switch, 250 W | HamtoS",
    metaDescription:
      "Reyee RG-ES220GS-P: 16 PoE+ ports (250 W), 2 Gigabit, 2 SFP, cloud managed CCTV switch, 3-year warranty. Ask HamtoS.",
    short:
      "Cloud-managed switch with 16 PoE+ ports (250 W), 2 Gigabit ports and 2 SFP ports.",
    description: [
      "When a 16-camera site needs management, not just power, the RG-ES220GS-P is the step up from the ES118GS-P-L. It has 16 PoE+ ports sharing 250 W, two Gigabit ports and two 1G SFP ports.",
      "In the Ruijie Cloud app you set VLANs, spot a camera that has gone dark, and reboot that one port without a site visit. Switching capacity is 40 Gbps. 3-year warranty.",
    ],
    specs: [
      "16 x PoE+ + 2 x Gigabit RJ45 + 2 x 1G SFP",
      "250 W PoE budget (802.3af/at)",
      "40 Gbps switching capacity",
      "Camera/NVR detection, offline alarm, port reboot",
      "Extend mode up to 250 m",
      "Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES220GS-P 20-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-01-05/ed8ca5c947234a1b84dea5c94b03ba68.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es200gsp/",
  },
  {
    sku: "RG-ES228GS-LP",
    slug: "rg-es228gs-lp",
    name: "Ruijie Reyee RG-ES228GS-LP 28-Port Gigabit Smart Cloud Managed PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES228GS-LP",
    metaTitle: "Ruijie RG-ES228GS-LP 24-Port PoE+ Switch, 250 W | HamtoS",
    metaDescription:
      "Reyee RG-ES228GS-LP: 24 PoE+ ports with 250 W, 2 Gigabit, 2 SFP, cloud managed, 3-year warranty. Ask HamtoS for a quotation.",
    short:
      "24-port PoE+ smart switch with a 250 W budget, two Gigabit ports and two SFP ports.",
    description: [
      "The RG-ES228GS-LP gives you 24 PoE+ ports with a 250 W budget. That is about 10 W per port with all 24 loaded, which suits typical fixed IP cameras and IP phones.",
      "If you plan to run many Wi-Fi 6 APs or PTZ cameras from it, look at the ES228GS-P with 370 W instead. Uplinks are two Gigabit and two 1G SFP ports, switching capacity is 56 Gbps, and Ruijie Cloud handles management. 3-year warranty.",
    ],
    specs: [
      "24 x PoE+ + 2 x Gigabit RJ45 + 2 x 1G SFP",
      "250 W PoE budget",
      "56 Gbps switching capacity",
      "Camera/NVR detection, PoE watchdog",
      "Extend mode up to 250 m (10 Mbps)",
      "Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES228GS-LP 28-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2025-05-15/Frame%201-20250515-092641.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/rg-es228gs-lp/",
  },
  {
    sku: "RG-ES228GS-P",
    slug: "rg-es228gs-p",
    name: "Ruijie Reyee RG-ES228GS-P 28-Port Gigabit Smart Cloud Managed PoE Switch",
    hub: "Network Switches",
    group: "PoE switches",
    keyword: "RG-ES228GS-P",
    metaTitle: "Ruijie RG-ES228GS-P 24-Port PoE+ Switch, 370 W | HamtoS",
    metaDescription:
      "Reyee RG-ES228GS-P: 24 PoE+ ports with 370 W, 2 Gigabit, 2 SFP uplinks, cloud managed, 3-year warranty. Ask HamtoS for pricing.",
    short:
      "24-port PoE+ smart switch with a 370 W budget for larger camera and AP deployments.",
    description: [
      "More power per port is the reason to choose the RG-ES228GS-P over the LP version. Its 24 PoE+ ports share 370 W, so a floor of Wi-Fi 6 APs or a run of PTZ cameras is less likely to hit the limit.",
      "It has two Gigabit ports and two 1G SFP ports for uplinks, 56 Gbps switching capacity, and the full set of Reyee CCTV tools in Ruijie Cloud. 3-year warranty. Ruijie also lists a newer V2 of this model, so we confirm the exact version on your quotation.",
    ],
    specs: [
      "24 x PoE+ + 2 x Gigabit RJ45 + 2 x 1G SFP",
      "370 W PoE budget",
      "56 Gbps switching capacity",
      "Camera/NVR detection, offline alarm, port reboot",
      "Extend mode up to 250 m",
      "Ruijie Cloud, 3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES228GS-P 28-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-01-05/738c0fbe9bfe4118b8fc9c2ee14764eb.png",
    source:
      "https://reyee.ruijie.com/de-de/products/reyee-switch/smart-cctv-switch/es228gsp/",
  },
  {
    sku: "RG-ES05G-L",
    slug: "rg-es05g-l",
    name: "Ruijie Reyee RG-ES05G-L 5-Port Gigabit Unmanaged Desktop Switch",
    hub: "Network Switches",
    group: "Unmanaged switches",
    keyword: "RG-ES05G-L",
    metaTitle: "Ruijie RG-ES05G-L 5-Port Gigabit Desktop Switch | HamtoS",
    metaDescription:
      "Reyee RG-ES05G-L: 5-port Gigabit unmanaged desktop switch, plastic case, 10 Gbps switching, 3-year warranty. Order in bulk from HamtoS.",
    short: "Plug-and-play 5-port Gigabit desktop switch in a plastic case.",
    description: [
      "Sometimes the job is just one cable to a desk and three devices to connect. The RG-ES05G-L is a 5-port Gigabit unmanaged switch with 10 Gbps switching capacity and nothing to set up.",
      "It has no PoE. It comes with a 3-year Ruijie warranty and is a sensible add-on line when you order Reyee APs and routers for a fit-out.",
    ],
    specs: [
      "5 x 10/100/1000BASE-T",
      "Unmanaged, no PoE",
      "10 Gbps switching capacity",
      "Plastic desktop case",
      "0 to 45 C operating",
      "3-year warranty",
    ],
    alt: "Ruijie Reyee RG-ES05G-L 5-Port Gigabit Unmanaged Desktop Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/fc29fc9e69414329afea9ebb1bb549e8.jpg",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es05g-l/",
  },
  {
    sku: "RG-AirMetro460G",
    slug: "rg-airmetro460g",
    name: "Ruijie Reyee RG-AirMetro460G 5GHz Outdoor Wireless Bridge CPE",
    hub: "Wireless",
    group: "Wireless bridges",
    keyword: "RG-AirMetro460G",
    metaTitle: "Ruijie RG-AirMetro460G 5GHz Bridge CPE, 15 km | HamtoS",
    metaDescription:
      "Reyee RG-AirMetro460G: 5 GHz 867 Mbps CPE, 23 dBi antenna, PTP up to 15 km or PTMP client, IP65. Ask HamtoS for a quote.",
    short:
      "5 GHz outdoor CPE with a 23 dBi dish, for point-to-point links up to 15 km or as a PTMP client.",
    description: [
      "Linking two buildings, a farm office or a remote site without trenching is what the RG-AirMetro460G is for. It is a 5 GHz 2x2 CPE (867 Mbps) with a 23 dBi antenna, rated by Ruijie for point-to-point links up to 15 km.",
      "It can also act as a client of the AirMetro550G-B base station. The housing is IP65, survives winds up to 220 km/h and runs from -40 to +70 C. Power is 24 V passive PoE. An alignment tool and spectrum scan in the Reyee app help when aiming the dish.",
    ],
    specs: [
      "5 GHz 2x2 MIMO, 867 Mbps",
      "23 dBi antenna",
      "PTP up to 15 km; PTMP client",
      "1 x Gigabit port, 24 V passive PoE",
      "IP65, -40 to +70 C, 6 kV surge protection",
      "Ruijie Cloud, Reyee app, SNMP",
    ],
    alt: "Ruijie Reyee RG-AirMetro460G 5GHz Outdoor Wireless Bridge CPE",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-06-07/daa9b026d4a7427eba36fb579950b6b4.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/airmetro-series/rg-airmetro460g",
  },
  {
    sku: "RG-AirMetro550G-B",
    slug: "rg-airmetro550g-b",
    name: "Ruijie Reyee RG-AirMetro550G-B 5GHz PTMP Base Station",
    hub: "Wireless",
    group: "Wireless bridges",
    keyword: "RG-AirMetro550G-B",
    metaTitle: "Ruijie RG-AirMetro550G-B 5GHz PTMP Base Station | HamtoS",
    metaDescription:
      "Reyee RG-AirMetro550G-B: 5 GHz PTMP base station for up to 32 CPE links, TDMA, IP55, antennas sold separately. Ask HamtoS.",
    short:
      "5 GHz point-to-multipoint base station for up to 32 CPE links, with antennas sold separately.",
    description: [
      "Wireless ISPs and estates connecting several buildings from one mast use a base station like the RG-AirMetro550G-B. It serves up to 32 CPE links using TDMA, at up to 867 Mbps on 5 GHz.",
      "Antennas are separate. Ruijie lists a 20 dBi 90-degree sector (about 10 km), a 16 dBi 120-degree sector (about 5 km) and a 13 dBi omni (about 2 km). Power is 24 V passive PoE or 12 V DC. It is IP55 rated and works from -40 to +80 C.",
    ],
    specs: [
      "5 GHz 2x2, up to 867 Mbps, TDMA",
      "Up to 32 PTMP links",
      "Antennas sold separately (RG-ANT20S-90, RG-ANT16S-120, RG-ANT13-360)",
      "2 x Gigabit ports",
      "24 V passive PoE or 12 V DC",
      "IP55, -40 to +80 C, Ruijie Cloud",
    ],
    alt: "Ruijie Reyee RG-AirMetro550G-B 5GHz PTMP Base Station",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-06-06/17573b1b7fe14053b5843172b0e985ac.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/airmetro-series/airmetro550g-b-link/",
  },
  {
    sku: "RG-EST310 V2",
    slug: "rg-est310-v2",
    name: "Ruijie Reyee RG-EST310 V2 5GHz Wireless Bridge Kit for CCTV",
    hub: "Wireless",
    group: "Wireless bridges",
    keyword: "RG-EST310 V2",
    metaTitle: "Ruijie RG-EST310 V2 CCTV Wireless Bridge Kit | HamtoS",
    metaDescription:
      "Reyee RG-EST310 V2: pre-paired 5 GHz bridge pair for cameras on lifts, gates and car parks, about 1 km, IP54. Ask HamtoS for a quote.",
    short:
      "Pre-paired pair of 5 GHz bridges for getting camera video across a gap of about 1 km.",
    description: [
      "A camera in a lift car or at a gate across the car park can't easily take a cable. The RG-EST310 V2 is a pair of small 5 GHz bridges, one at the camera end and one at the recorder end, paired at the factory.",
      "Ruijie rates the kit for about 1 km at up to 867 Mbps air rate. Each unit has one Fast Ethernet port, takes 12 V or 24 V non-standard PoE, and is IP54 rated for -30 to +55 C.",
    ],
    specs: [
      "5 GHz 2x2, up to 867 Mbps",
      "Sold as a pre-paired pair",
      "Rated about 1 km",
      "1 x Fast Ethernet port per unit",
      "12 V / 24 V non-standard PoE",
      "IP54, wall or pole mount",
    ],
    alt: "Ruijie Reyee RG-EST310 V2 5GHz Wireless Bridge Kit for CCTV",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2025-05-20/Frame%202-20250520-145953.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/est-series/rg-est310v2/",
  },
  {
    sku: "RG-POE-AF15",
    slug: "rg-poe-af15",
    name: "Ruijie Reyee RG-POE-AF15 Gigabit PoE Injector, 52V 15.6W",
    hub: "Networking Accessories",
    group: "PoE injectors",
    keyword: "RG-POE-AF15",
    metaTitle: "Ruijie RG-POE-AF15 Gigabit PoE Injector 52V 15.6W | HamtoS",
    metaDescription:
      "Reyee RG-POE-AF15: 1-port Gigabit passive PoE injector, 52 V, 15.6 W, for Reyee Wi-Fi 5 and wall APs. Order in bulk from HamtoS.",
    short:
      "Single-port Gigabit passive PoE injector, 52 V DC and 15.6 W, for supported Reyee APs.",
    description: [
      "When an AP sits on a non-PoE switch, the RG-POE-AF15 puts power on the cable. It is a 1-port Gigabit injector that outputs passive 52 V DC at 15.6 W from a 100-240 V supply.",
      "Ruijie lists it for these APs: RAP1200(F), RAP1201, RAP1260, RAP1261, RAP2200(E), RAP2200(E)-V2, RAP2200(F), RAP52-OD, RAP6202(G) and RAP62-Wall-Lite. Check that list before pairing it with other models.",
    ],
    specs: [
      "1 x 1000BASE-T PoE out",
      "Passive PoE, 52 V DC, 15.6 W",
      "Input 100-240 V AC, 50/60 Hz",
      "92.7 x 47.2 x 29.5 mm, 0.095 kg",
      "Compatible with the Reyee APs listed above",
    ],
    alt: "Ruijie Reyee RG-POE-AF15 Gigabit PoE Injector, 52V 15.6W",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-10-28/5199a9370eb749238400957046b55bf8.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-accessories/rgpoeaf15",
  },
];

export const findReyeeProduct = (slug: string | undefined) =>
  REYEE_PRODUCTS.find((p) => p.slug === slug);

/** Other models in the same brand-page group, then the rest of the same hub. */
export function relatedReyee(p: ReyeeProduct, max = 6): ReyeeProduct[] {
  const same = REYEE_PRODUCTS.filter(
    (q) => q.slug !== p.slug && q.group === p.group,
  );
  const hub = REYEE_PRODUCTS.filter(
    (q) => q.slug !== p.slug && q.group !== p.group && q.hub === p.hub,
  );
  return [...same, ...hub].slice(0, max);
}
