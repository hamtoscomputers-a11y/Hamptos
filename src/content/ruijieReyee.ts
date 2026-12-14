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
 * Spec tables, features and FAQs (added 14 Dec 2026): facts from each model's
 * official page, stored in 04_Product_SEO/ruijie_reyee/official_specs/.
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
  /** Where the model fits, shown under the H1. */
  use: string;
  features: { title: string; text: string }[];
  /** Spec tables, [parameter, value], from Ruijie's official page. */
  productInfo: [string, string][];
  hardware: [string, string][];
  software: [string, string][];
  /** Box contents where Ruijie lists them, [item, quantity]. */
  inBox: [string, string][];
  faqs: { q: string; a: string }[];
  /** Official Ruijie links for this model. */
  resources: { label: string; href: string }[];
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

/**
 * Buying sections shared by every model page. Quotation-only: no price is
 * promised, only how pricing works.
 */
export const REYEE_BUYING = {
  bulk: {
    title: "Bulk order discounts",
    text: [
      "Ordering for a whole building, a chain of shops or a reseller stock run? Send the model list with quantities and we price the order as one project. Larger quantities get lower unit prices.",
      "Mixed orders are fine: access points, PoE switches, routers and bridges can go on one quotation.",
    ],
  },
  price: {
    title: "Best price for Ruijie Reyee products",
    text: [
      "Prices for networking gear move with supply and exchange rates, so we quote each order rather than list a fixed price. You get the current price, availability and lead time in one reply.",
      "Tell us the models, quantities and delivery country, and we reply with one quotation covering the whole order.",
    ],
  },
  partner: {
    title: "Authorized partner for Ruijie",
    text: [
      "HamtoS Computers is an authorized Ruijie partner. Every unit comes new, in its original packaging, with Ruijie's documentation.",
      "We ship from Dubai to Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda, with delivery in 2–6 business days.",
    ],
  },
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
    alt: "Ruijie Reyee RG-RAP2260(G) Wi-Fi 6 AX1800 Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-18/202251826473299.jpg",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2260g/",
    use: "Offices, classrooms, clinics and small hotels",
    features: [
      {
        title: "Wi-Fi 6 at AX1800",
        text: "Up to 1201 Mbps on 5 GHz and 573 Mbps on 2.4 GHz, with 2x2 MU-MIMO on both bands.",
      },
      {
        title: "Two Gigabit ports",
        text: "Two 10/100/1000 ports on a compact ceiling unit.",
      },
      {
        title: "256 clients per AP",
        text: "Enough headroom for a busy classroom or an open-plan floor full of phones and laptops.",
      },
      {
        title: "PoE or a 12 V adapter",
        text: "Runs from any 802.3af/at switch, or from a DC adapter where there is no PoE.",
      },
      {
        title: "Set up from your phone",
        text: "New APs join the network in the Ruijie Cloud app, and Reyee Mesh adds an AP where pulling cable is hard.",
      },
    ],
    productInfo: [
      ["Product type", "Ceiling access point"],
      ["Ports", "2 x 10/100/1000BASE-T"],
      [
        "Power input",
        "PoE/PoE+ or 12 V 1.5 A DC adapter (DC preferred when both are connected)",
      ],
      ["Max power consumption", "15.5 W"],
      ["Dimensions", "194 x 194 x 35 mm (without bracket)"],
      ["Weight", "0.55 kg or less"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Ceiling or wall"],
      ["IP rating", "IP41"],
      ["Colour", "White"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 6 (802.11ax), AX1800"],
      [
        "Radio design",
        "Dual radio, 4 spatial streams: 2x2 MU-MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "1774 Mbps"],
      ["5 GHz data rate", "1201 Mbps"],
      ["2.4 GHz data rate", "573 Mbps"],
      ["Antennas", "2 built-in omni antennas per band"],
    ],
    software: [
      ["Max associated clients", "256 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "Yes"],
      ["Max managed devices in one network", "300"],
      ["IPv6", "Yes"],
      [
        "Management",
        "Ruijie Cloud and Reyee app, self-organizing network, Reyee Mesh",
      ],
    ],
    inBox: [
      ["Mounting bracket", "1"],
      ["Screws", "2"],
      ["Wall anchors", "2"],
      ["Quick start guide", "1"],
      ["Warranty card", "1"],
    ],
    faqs: [
      {
        q: "How many RG-RAP2260(G) units do I need for an office?",
        a: "It depends on walls and users more than floor area. As a rough start, plan one AP per large room or per 20 to 40 active users, then send us the floor plan and we will check the count.",
      },
      {
        q: "Is the RAP2260(G) the same as the RAP2260(H)?",
        a: "No. The (G) is a 2x2 AX1800 AP with Gigabit ports. The (H) is a 4x4 AX6000 model with two 2.5G ports, built for halls and high-density rooms.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2260g/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP2260%28G%29%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP2260%28G%29%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP2266 Wi-Fi 6 AX3000 Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-05-16/8d65b49286564d1494012cd0a407a380.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rap2266/",
    use: "Conference rooms, restaurants, hotel lobbies and open-plan floors",
    features: [
      {
        title: "AX3000 on a 2x2 radio",
        text: "Up to 2401 Mbps on 5 GHz and 573 Mbps on 2.4 GHz.",
      },
      {
        title: "Rated for 512 clients",
        text: "Suits rooms that fill up fast, like meeting rooms and dining areas.",
      },
      {
        title: "Round housing",
        text: "Looks closer to a smoke detector than to network gear, so it sits quietly on hotel and restaurant ceilings.",
      },
      {
        title: "Rotate-to-lock mounting",
        text: "The AP twists onto its bracket, so installers spend less time up a ladder.",
      },
      {
        title: "Roaming with 802.11k/v",
        text: "Phones are steered to the best AP as guests move between rooms.",
      },
    ],
    productInfo: [
      ["Product type", "Round ceiling access point"],
      ["Ports", "1 x 10/100/1000BASE-T"],
      [
        "Power input",
        "PoE/PoE+ or 12 V 2 A DC adapter (DC preferred when both are connected)",
      ],
      ["Max power consumption", "18 W"],
      ["Dimensions", "Ø220 x 52.6 mm (without bracket)"],
      ["Weight", "0.5 kg or less"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Ceiling or wall, rotate-to-lock"],
      ["IP rating", "IP41"],
      ["Colour", "White"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 6 (802.11ax), AX3000"],
      [
        "Radio design",
        "Dual radio, 4 spatial streams: 2x2 MU-MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "2974 Mbps"],
      ["5 GHz data rate", "2401 Mbps"],
      ["2.4 GHz data rate", "573 Mbps"],
      ["Antennas", "2.4 GHz: 2 built-in omni; 5 GHz: 3 built-in omni"],
    ],
    software: [
      ["Max associated clients", "512 (64 on 2.4 GHz)"],
      ["Roaming", "802.11k/v, co-channel roaming"],
      ["Max managed devices in one network", "300"],
      ["IPv6", "Yes"],
      [
        "Management",
        "Ruijie Cloud and Reyee app, Reyee Mesh, free DDNS, cloud firmware upgrades",
      ],
    ],
    inBox: [],
    faqs: [
      {
        q: "Does the RG-RAP2266 have two Ethernet ports?",
        a: "No, it has one Gigabit port. If you need a pass-through port for another device, look at the RG-RAP2260(G).",
      },
      {
        q: "Can it run on a non-Reyee PoE switch?",
        a: "Yes. It takes standard PoE/PoE+ or a 12 V 2 A adapter.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rap2266/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP2266%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP2266%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP2260(H) Wi-Fi 6 AX6000 High-Density Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/10-12/2022101229354944.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2260h/",
    use: "Lecture theatres, event halls, malls, stations and large meeting rooms",
    features: [
      {
        title: "AX6000, 4x4 on both bands",
        text: "Up to 4803 Mbps on 5 GHz and 1147 Mbps on 2.4 GHz, 8 spatial streams in total.",
      },
      {
        title: "Two 2.5G ports",
        text: "Dual 2.5GE uplinks give up to 5 Gbps of wired capacity, so the cable is not the bottleneck.",
      },
      {
        title: "512 clients",
        text: "Made for rooms where hundreds of people connect at once.",
      },
      {
        title: "Captive portal on the AP",
        text: "Guest login pages can run from the AP itself with Ruijie Cloud, without a separate controller.",
      },
      {
        title: "Reyee Mesh",
        text: "Add an extra AP without running new cable when a room needs more coverage.",
      },
    ],
    productInfo: [
      ["Product type", "Ceiling access point"],
      ["Ports", "2 x 10/100/1000/2500BASE-T"],
      [
        "Power input",
        "PoE+/PoE++ or 48 V 1 A DC adapter (DC preferred when both are connected)",
      ],
      ["Max power consumption", "40 W"],
      ["Dimensions", "230 x 230 x 49.5 mm (without bracket)"],
      ["Weight", "1.36 kg or less"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Ceiling or wall"],
      ["Colour", "White"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 6 (802.11ax), AX6000"],
      [
        "Radio design",
        "Dual radio, 8 spatial streams: 4x4 MU-MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "5950 Mbps"],
      ["5 GHz data rate", "4803 Mbps"],
      ["2.4 GHz data rate", "1147 Mbps"],
      ["Antennas", "4 built-in omni antennas per band"],
    ],
    software: [
      ["Max associated clients", "512 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "Yes"],
      ["Max managed devices in one network", "300"],
      ["IPv6", "Yes"],
      [
        "Management",
        "Ruijie Cloud and Reyee app, self-organizing network, Reyee Mesh",
      ],
      ["Captive portal", "Standalone captive portal with Ruijie Cloud"],
    ],
    inBox: [
      ["Access point", "1"],
      ["Mounting bracket", "1"],
      ["Screws and wall anchors", "1 set"],
      ["User manual", "1"],
    ],
    faqs: [
      {
        q: "What switch should I pair with the RAP2260(H)?",
        a: "It draws up to 40 W, so plan for PoE++ or the 48 V adapter, and a switch with 2.5G ports if you want the full uplink speed. Ask us and we will match a switch to it.",
      },
      {
        q: "Is it overkill for a normal office?",
        a: "Usually, yes. Most offices are well served by the RG-RAP2260(G). The (H) pays off where a single room holds 100 or more active users.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2260h/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP2260%28H%29%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP2260%28H%29%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP2200(E) Wi-Fi 5 Dual-Band Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-11-16/e4b7da56a06b48cd899c1a8c2ba13685.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2200e/",
    use: "Small offices, shops, cafés and guest houses",
    features: [
      {
        title: "Dual-band Wi-Fi 5",
        text: "802.11ac Wave 2: 866 Mbps on 5 GHz and 400 Mbps on 2.4 GHz.",
      },
      {
        title: "Two Gigabit ports",
        text: "Gigabit uplink plus a second port for a nearby wired device.",
      },
      {
        title: "Low power draw",
        text: "12.95 W at most, from PoE/PoE+ or a 12 V adapter.",
      },
      {
        title: "Cloud managed",
        text: "Set up and watched from the Ruijie Cloud app, free of charge.",
      },
    ],
    productInfo: [
      ["Product type", "Ceiling access point"],
      ["Ports", "2 x 10/100/1000BASE-T"],
      ["Power input", "PoE/PoE+ or 12 V 1.5 A DC adapter"],
      ["Max power consumption", "12.95 W"],
      ["Dimensions", "194 x 194 x 35 mm (without bracket)"],
      ["Weight", "0.45 kg or less"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Ceiling or wall"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 5 (802.11ac Wave 2)"],
      [
        "Radio design",
        "Dual radio, 4 spatial streams: 2x2 MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "1266 Mbps"],
      ["5 GHz data rate", "866 Mbps"],
      ["2.4 GHz data rate", "400 Mbps"],
      ["Antennas", "2 built-in omni antennas per band"],
    ],
    software: [
      ["Max associated clients", "110 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "No (Layer 3 roaming supported)"],
      ["IPv6", "Hardware V2.00 and later"],
      ["Management", "Ruijie Cloud and Reyee app, self-organizing network"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Should I buy Wi-Fi 5 or Wi-Fi 6 today?",
        a: "For a new building, Wi-Fi 6 (RG-RAP2260(G)) is the better long-term buy. The RAP2200(E) makes sense for small sites with older devices and a tight budget, or for adding APs to an existing Wi-Fi 5 network.",
      },
      {
        q: "What is the difference between the RAP2200(E) and RAP2200(F)?",
        a: "Same radios. The (E) has Gigabit ports, the (F) has 10/100 Fast Ethernet ports and a lower price.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2200e/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP2200%28E%29%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP2200%28E%29%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP2200(F) Wi-Fi 5 Dual-Band Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-11-16/5b3f4e7d743f4249be35324f3e3639fd.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2200f/",
    use: "Small shops, guest houses and rooms with modest internet lines",
    features: [
      {
        title: "Dual-band Wi-Fi 5",
        text: "866 Mbps on 5 GHz and 400 Mbps on 2.4 GHz from the same radios as the RAP2200(E).",
      },
      {
        title: "Fast Ethernet ports",
        text: "Two 10/100 ports. Fine when the internet line is under 100 Mbps.",
      },
      {
        title: "PoE or 12 V",
        text: "Powered by PoE/PoE+ or a DC adapter, 12.95 W maximum.",
      },
      {
        title: "Free cloud management",
        text: "Ruijie Cloud and the Reyee app, with cloud portal login for guests.",
      },
    ],
    productInfo: [
      ["Product type", "Ceiling access point"],
      ["Ports", "2 x 10/100BASE-T"],
      [
        "Power input",
        "PoE/PoE+ or 12 V 1.5 A DC adapter (DC preferred when both are connected)",
      ],
      ["Max power consumption", "12.95 W"],
      ["Dimensions", "194 x 194 x 35 mm (without bracket)"],
      ["Weight", "0.45 kg or less"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Ceiling or wall"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 5 (802.11ac Wave 2)"],
      [
        "Radio design",
        "Dual radio, 4 spatial streams: 2x2 MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "1266 Mbps"],
      ["5 GHz data rate", "866 Mbps"],
      ["2.4 GHz data rate", "400 Mbps"],
      ["Antennas", "2 built-in omni antennas per band"],
    ],
    software: [
      ["Max associated clients", "110 (64 on 2.4 GHz)"],
      ["Roaming", "Layer 3 roaming; no co-channel roaming"],
      ["Max managed devices in one network", "150"],
      ["IPv6", "No"],
      ["Management", "Ruijie Cloud and Reyee app, cloud portal authentication"],
    ],
    inBox: [
      ["Mounting bracket", "1"],
      ["Screws", "2"],
      ["Wall anchors", "2"],
      ["Quick start guide", "1"],
      ["Warranty card", "1"],
    ],
    faqs: [
      {
        q: "Will the 100 Mbps ports slow down my Wi-Fi?",
        a: "Only if your internet line or local traffic is faster than 100 Mbps. For faster lines, choose the RG-RAP2200(E) with Gigabit ports.",
      },
      {
        q: "How many users can connect?",
        a: "Ruijie rates it at 110 associated clients.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap2200f/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP2200%28F%29%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP2200%28F%29%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP1200(F) Wi-Fi 5 Wall Plate Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/6-23/202262359199673.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-wall-ap/rg-rap1200f/",
    use: "Hotel rooms, student rooms, hospital wards and apartments",
    features: [
      {
        title: "Fits a wall socket box",
        text: "Mounts on a standard 86 mm junction box, so it replaces a network socket instead of hanging from the ceiling.",
      },
      {
        title: "Two Ethernet ports on the front",
        text: "Plug in a TV, IP phone or desk PC in the room.",
      },
      {
        title: "Wi-Fi 5, dual band",
        text: "Up to 1266 Mbps combined.",
      },
      {
        title: "PoE powered",
        text: "Draws 8 W at most and has no DC input, so it needs a PoE switch or injector.",
      },
    ],
    productInfo: [
      ["Product type", "Wall plate access point"],
      ["Ports", "2 x 10/100BASE-T"],
      ["Power input", "PoE only (no DC input)"],
      ["Max power consumption", "8 W"],
      ["Dimensions", "86 x 86 x 29.3 mm"],
      ["Weight", "0.14 kg or less"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "86 mm wall junction box"],
      ["IP rating", "IP41"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 5 (802.11ac Wave 2)"],
      [
        "Radio design",
        "Dual radio, 4 spatial streams: 2x2 MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "1266 Mbps"],
      ["5 GHz data rate", "866 Mbps"],
      ["2.4 GHz data rate", "400 Mbps"],
      ["Antennas", "2 built-in omni antennas shared by both bands"],
    ],
    software: [
      ["Max associated clients", "110 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "No"],
      ["Max managed devices in one network", "150"],
      ["IPv6", "No"],
      ["Management", "Ruijie Cloud and Reyee app, cloud portal authentication"],
    ],
    inBox: [
      ["Mounting screws", "2"],
      ["Quick start guide", "1"],
      ["Warranty card", "1"],
    ],
    faqs: [
      {
        q: "Why put an AP in every room instead of the corridor?",
        a: "Room walls and doors cut the signal from corridor APs. A wall plate AP inside each room gives every guest a strong signal and keeps neighbouring rooms on separate APs.",
      },
      {
        q: "Which PoE injector works with it?",
        a: "The RG-POE-AF15 is on Ruijie's compatibility list for this AP. Any 802.3af/at PoE switch also works.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-wall-ap/rg-rap1200f/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP1200%28F%29%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP1200%28F%29%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP6262(G) Wi-Fi 6 AX1800 Outdoor Omni Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/8-17/202281731822386.jpg",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap6262g/",
    use: "Campuses, resorts, pool decks, car parks and stadium concourses",
    features: [
      {
        title: "IP68 omni housing",
        text: "Rated IP68 and -30°C to 65°C, with 6 kV lightning protection.",
      },
      {
        title: "Wi-Fi 6 AX1800",
        text: "1201 Mbps on 5 GHz plus 573 Mbps on 2.4 GHz, 256 clients.",
      },
      {
        title: "Two Gigabit ports",
        text: "Two 10/100/1000 ports on the unit itself.",
      },
      {
        title: "Wall or pole",
        text: "Pole clamps and a wall plate come in the box.",
      },
      {
        title: "Reyee Mesh outdoors",
        text: "Link an extra outdoor AP wirelessly where trenching cable is not practical.",
      },
    ],
    productInfo: [
      ["Product type", "Outdoor omni access point"],
      ["Ports", "2 x 10/100/1000BASE-T"],
      [
        "Power input",
        "PoE+ or 12 V 2 A DC adapter (DC preferred when both are connected)",
      ],
      ["Max power consumption", "18 W"],
      ["Dimensions", "Ø200 x 166 mm (without bracket)"],
      ["Weight", "1.2 kg or less"],
      ["Operating temperature", "-30°C to 65°C"],
      ["Mounting", "Wall or pole"],
      ["IP rating", "IP68"],
      ["Lightning protection", "6 kV"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 6 (802.11ax), AX1800"],
      [
        "Radio design",
        "Dual radio, 4 spatial streams: 2x2 MU-MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "1774 Mbps"],
      ["5 GHz data rate", "1201 Mbps"],
      ["2.4 GHz data rate", "573 Mbps"],
      ["Antennas", "Built-in omni antennas"],
    ],
    software: [
      ["Max associated clients", "256 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "Yes"],
      ["Max managed devices in one network", "300"],
      ["IPv6", "Yes"],
      [
        "Management",
        "Ruijie Cloud and Reyee app, Reyee Mesh, remote monitoring",
      ],
    ],
    inBox: [
      ["Access point", "1"],
      ["Pole clamps", "2"],
      ["Mounting plate", "1"],
      ["M8 x 60 expansion bolts", "4"],
      ["M8 x 20 screws", "2"],
      ["Cable glands (fitted)", "2"],
      ["User manual", "1"],
      ["Warranty card", "1"],
    ],
    faqs: [
      {
        q: "Can the RAP6262(G) survive heavy rain?",
        a: "It is rated IP68 for dust and water. Use the supplied cable glands and drip loops on the cables.",
      },
      {
        q: "What powers it on a pole?",
        a: "PoE+ from a switch or injector, or a 12 V 2 A adapter.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap6262g/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP6262%28G%29%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP6262%28G%29%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP6260(H) Wi-Fi 6 AX6000 High-Density Outdoor Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2025-04-30/Frame%2010-20250430-102101.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rap6260h/",
    use: "Stadiums, public squares, large campuses and transport hubs",
    features: [
      {
        title: "AX6000 outdoors",
        text: "4x4 on both bands, up to 4803 Mbps on 5 GHz, 512 clients.",
      },
      {
        title: "2.5G copper plus SFP",
        text: "Use the fibre port for long runs from the building where copper won't reach.",
      },
      {
        title: "Built for weather",
        text: "IP68 and rated from -40°C to 65°C.",
      },
      {
        title: "PoE++ or 48 V DC",
        text: "Draws up to 40 W, from PoE+/PoE++ or a 48 V 1 A adapter.",
      },
    ],
    productInfo: [
      ["Product type", "Outdoor omni access point"],
      ["Ports", "1 x 10/100/1000/2500BASE-T, 1 x 1G SFP"],
      [
        "Power input",
        "PoE+/PoE++ or 48 V 1 A DC adapter (DC preferred when both are connected)",
      ],
      ["Max power consumption", "40 W"],
      ["Dimensions", "300 x 300 x 75.5 mm (without bracket)"],
      ["Weight", "3.5 kg or less"],
      ["Operating temperature", "-40°C to 65°C"],
      ["Mounting", "Wall or pole"],
      ["IP rating", "IP68"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 6 (802.11ax), AX6000"],
      [
        "Radio design",
        "Dual radio, 8 spatial streams: 4x4 MU-MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "5950 Mbps"],
      ["5 GHz data rate", "4803 Mbps"],
      ["2.4 GHz data rate", "1147 Mbps"],
      ["Antennas", "4 built-in omni antennas per band"],
    ],
    software: [
      ["Max associated clients", "512 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "Yes"],
      ["Max managed devices in one network", "300"],
      ["IPv6", "Yes"],
      [
        "Management",
        "Ruijie Cloud and Reyee app, remote monitoring, cloud portal authentication",
      ],
    ],
    inBox: [
      ["Access point", "1"],
      ["Hose clamps", "2"],
      ["Mounting plate and arm", "1 each"],
      ["M8 x 20 screws", "4"],
      ["M8 x 60 expansion anchors", "4"],
      ["Cable glands (SFP, Ethernet, DC)", "1 each"],
      ["Grounding cable", "1"],
      ["User manual", "1"],
    ],
    faqs: [
      {
        q: "Do I need fibre for this AP?",
        a: "No. The 2.5G copper port works on its own. The SFP port is there for runs longer than about 100 m from the switch.",
      },
      {
        q: "How is it different from the RAP6262(G)?",
        a: "The (H) is the high-density model: 4x4 radios, 512 clients and a fibre port. The (G) is a 2x2 AX1800 unit for moderate outdoor use.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rap6260h/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP6260%28H%29%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP6260%28H%29%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP62-OD Wi-Fi 6 AX3000 Indoor/Outdoor Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-06-14/2e0cbd7b0d3f4199bb095fbe75532f1b.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap62-od/",
    use: "Terraces, warehouses, building exteriors and outdoor seating",
    features: [
      {
        title: "Slim IP65 unit",
        text: "70 x 35 x 200 mm, rated IP65 and -30°C to 65°C.",
      },
      {
        title: "Wi-Fi 6 AX3000",
        text: "Up to 2401 Mbps on 5 GHz and 573 Mbps on 2.4 GHz, 512 clients.",
      },
      {
        title: "Single PoE cable",
        text: "Power and data over one Gigabit cable, 16 W maximum.",
      },
      {
        title: "Indoor or outdoor",
        text: "Works on a warehouse wall as well as outside the building.",
      },
    ],
    productInfo: [
      ["Product type", "Indoor/outdoor access point"],
      ["Ports", "1 x 10/100/1000BASE-T"],
      ["Power input", "PoE/PoE+"],
      ["Max power consumption", "16 W"],
      ["Dimensions", "70 x 35 x 200 mm (without bracket)"],
      ["Weight", "0.4 kg or less"],
      ["Operating temperature", "-30°C to 65°C"],
      ["Mounting", "Wall or pole"],
      ["IP rating", "IP65"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 6 (802.11ax), AX3000"],
      [
        "Radio design",
        "Dual radio, 4 spatial streams: 2x2 MU-MIMO on 2.4 GHz and 5 GHz",
      ],
      ["Max data rate", "2974 Mbps"],
      ["5 GHz data rate", "2401 Mbps"],
      ["2.4 GHz data rate", "573 Mbps"],
      ["Antennas", "3 built-in omni antennas"],
    ],
    software: [
      ["Max associated clients", "512 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "Yes"],
      ["Max managed devices in one network", "300"],
      ["IPv6", "Yes"],
      [
        "Management",
        "Ruijie Cloud and Reyee app, Reyee Mesh, cloud portal authentication",
      ],
    ],
    inBox: [],
    faqs: [
      {
        q: "Does it need a separate power adapter?",
        a: "No. It runs on PoE/PoE+ only, so plan a PoE switch or injector at the other end of the cable.",
      },
      {
        q: "Wall or pole?",
        a: "Both. It mounts on a wall or on a pole.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap62-od/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP62-OD%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP62-OD%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP72Pro Wi-Fi 7 BE5000 Ceiling Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-08-05/ee811436ed1b4ba7abcc31970a65d323.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap72pro/",
    use: "New offices, co-working spaces and premium hotel floors",
    features: [
      {
        title: "Wi-Fi 7, BE5000",
        text: "Up to 4323 Mbps on 5 GHz and 688 Mbps on 2.4 GHz.",
      },
      {
        title: "Multi-link operation",
        text: "Wi-Fi 7 devices can use both bands at once for steadier, faster links.",
      },
      {
        title: "2.5G uplink",
        text: "A 2.5GE port plus a Gigabit port, so the wired side keeps up.",
      },
      {
        title: "511 clients",
        text: "3x3 on 5 GHz and 2x2 on 2.4 GHz, five spatial streams in all.",
      },
    ],
    productInfo: [
      ["Product type", "Ceiling access point"],
      ["Ports", "1 x 10/100/1000/2500BASE-T, 1 x 10/100/1000BASE-T"],
      [
        "Power input",
        "PoE/PoE+ or 12 V 2.5 A DC adapter (DC preferred when both are connected)",
      ],
      ["Max power consumption", "30 W"],
      ["Dimensions", "208 x 208 x 40 mm (without bracket)"],
      ["Weight", "0.75 kg or less"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Ceiling or wall"],
      ["IP rating", "IP41"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 7 (802.11be), BE5000"],
      [
        "Radio design",
        "Dual radio, 5 spatial streams: 2x2 MU-MIMO on 2.4 GHz, 3x3 MU-MIMO on 5 GHz",
      ],
      ["Max data rate", "5011 Mbps"],
      ["5 GHz data rate", "4323 Mbps"],
      ["2.4 GHz data rate", "688 Mbps"],
      ["Antennas", "2.4 GHz: 2 built-in omni; 5 GHz: 3 built-in omni"],
    ],
    software: [
      ["Max associated clients", "511 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "Yes"],
      ["Max managed devices in one network", "300"],
      ["IPv6", "Yes"],
      ["Management", "Ruijie Cloud and Reyee app"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Is Wi-Fi 7 worth it if most of my devices are Wi-Fi 6?",
        a: "Wi-Fi 6 devices still connect and work well. The gain grows as phones and laptops with Wi-Fi 7 arrive, so it suits buildings being fitted out now for the next five years or more.",
      },
      {
        q: "Does the RAP72Pro use 6 GHz?",
        a: "No. It is a dual-band 2.4 GHz and 5 GHz AP.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-indoor-ap/rg-rap72pro/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP72Pro%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP72Pro%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-RAP72Pro-OD Wi-Fi 7 BE5040 Indoor/Outdoor Access Point",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-11-14/Frame%203-20241114-141614.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap72pro-od/",
    use: "Outdoor dining, shop fronts, courtyards and building entrances",
    features: [
      {
        title: "Wi-Fi 7 outdoors",
        text: "BE5040 class, up to 4323 Mbps on 5 GHz and 688 Mbps on 2.4 GHz.",
      },
      {
        title: "2.5G port",
        text: "One 2.5GE port carries data and PoE power.",
      },
      {
        title: "IP65",
        text: "Rated for outdoor use from -30°C to 65°C.",
      },
      {
        title: "MLO and puncturing",
        text: "Wi-Fi 7 multi-link operation and preamble puncturing for cleaner links in busy airspace.",
      },
    ],
    productInfo: [
      ["Product type", "Indoor/outdoor access point"],
      ["Ports", "1 x 10/100/1000/2500BASE-T"],
      ["Power input", "PoE/PoE+"],
      ["Max power consumption", "21 W"],
      ["Dimensions", "90 x 46 x 239 mm (without bracket)"],
      ["Weight", "0.7 kg or less"],
      ["Operating temperature", "-30°C to 65°C"],
      ["Mounting", "Wall or pole"],
      ["IP rating", "IP65"],
    ],
    hardware: [
      ["Wi-Fi standard", "Wi-Fi 7 (802.11be), BE5040"],
      [
        "Radio design",
        "Dual radio, 5 spatial streams: 2x2 MU-MIMO on 2.4 GHz, 3x3 MU-MIMO on 5 GHz",
      ],
      ["Max data rate", "5011 Mbps"],
      ["5 GHz data rate", "4323 Mbps"],
      ["2.4 GHz data rate", "688 Mbps"],
      ["Wi-Fi 7 features", "Multi-link operation (MLO), preamble puncturing"],
    ],
    software: [
      ["Max associated clients", "511 (64 on 2.4 GHz)"],
      ["Co-channel roaming", "Yes"],
      ["Max managed devices in one network", "300"],
      ["IPv6", "Yes"],
      [
        "Management",
        "Ruijie Cloud and Reyee app, Reyee Mesh, standalone captive portal",
      ],
    ],
    inBox: [],
    faqs: [
      {
        q: "How is it powered?",
        a: "PoE/PoE+ only, 21 W maximum. There is no DC input.",
      },
      {
        q: "Can I mesh it with indoor Reyee APs?",
        a: "Yes. It supports Reyee Mesh and sits in the same Ruijie Cloud network as indoor APs.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-outdoor-ap/rg-rap72pro-od/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-RAP72Pro-OD%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-RAP72Pro-OD%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-EG105G-P-V3 5-Port Gigabit Cloud Managed PoE Router",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/232132353c25439d86dd2a3bb9c8ac34.png",
    source:
      "https://reyee.ruijie.com/th-th/products/reyee-router/eg-series/eg105g-p-v3/",
    use: "Small offices, shops and branch sites up to about 100 users",
    features: [
      {
        title: "Router plus PoE in one box",
        text: "Four PoE+ ports with 54 W total, enough for a few APs or cameras without a separate switch.",
      },
      {
        title: "VPN built in",
        text: "IPsec, OpenVPN, PPTP and L2TP for linking branches or remote staff.",
      },
      {
        title: "Multi-WAN",
        text: "Load balancing and failover across internet lines.",
      },
      {
        title: "Up to 1 Gbps",
        text: "1000 Mbps in Turbo mode, 600 Mbps in Normal mode.",
      },
      {
        title: "Free cloud management",
        text: "Ruijie Cloud for setup, monitoring and firmware updates.",
      },
    ],
    productInfo: [
      ["Product type", "Cloud-managed PoE router"],
      ["Ports", "5 x 10/100/1000BASE-T (1 fixed WAN, 3 fixed LAN)"],
      ["PoE", "4 x PoE+ out, 54 W total"],
      ["Dimensions", "206.5 x 108.5 x 28 mm"],
      ["Weight", "0.406 kg"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Desktop"],
    ],
    hardware: [
      ["CPU", "Dual-core, 880 MHz per core"],
      ["Memory", "128 MB RAM, 32 MB flash"],
      ["Throughput", "1000 Mbps (Turbo mode), 600 Mbps (Normal mode)"],
      ["Recommended clients", "100 concurrent"],
    ],
    software: [
      ["VPN", "IPsec, OpenVPN, PPTP, L2TP"],
      ["Multi-WAN", "Load balancing with failover and link weighting"],
      ["Application control", "App blocking with an auto-updated app library"],
      ["Authentication", "Captive portal, cloud portal authentication"],
      ["Management", "Free Ruijie Cloud management, Reyee app"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "How many APs can the EG105G-P-V3 power?",
        a: "Its PoE budget is 54 W. A RAP2260(G) draws up to 15.5 W, so three of those fit comfortably. Tell us your AP models and we will check the budget.",
      },
      {
        q: "What is the difference from the EG105G-V3?",
        a: "Same router, but the -P version adds four PoE+ ports.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/th-th/products/reyee-router/eg-series/eg105g-p-v3/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-EG105G-P-V3%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-EG105G-P-V3%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-EG105G-V3 5-Port Gigabit Cloud Managed Router",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/520e2284a2c74b028c861b66579c935a.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/eg105gv3/",
    use: "Small offices, shops and homes with up to about 100 users",
    features: [
      {
        title: "Five Gigabit ports",
        text: "One WAN and three LAN ports fixed, all 10/100/1000.",
      },
      {
        title: "Dual WAN",
        text: "Combine two internet lines with load balancing and automatic failover.",
      },
      {
        title: "VPN",
        text: "IPsec, OpenVPN, PPTP and L2TP.",
      },
      {
        title: "App control",
        text: "Block unwanted apps using a library that updates itself.",
      },
      {
        title: "Captive portal",
        text: "Guest Wi-Fi login pages through Ruijie Cloud.",
      },
    ],
    productInfo: [
      ["Product type", "Cloud-managed router"],
      ["Ports", "5 x 10/100/1000BASE-T (1 fixed WAN, 3 fixed LAN)"],
      ["Dimensions", "206.5 x 108.5 x 28 mm"],
      ["Weight", "0.406 kg"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Desktop"],
    ],
    hardware: [
      ["CPU", "Dual-core, 880 MHz per core"],
      ["Memory", "128 MB RAM, 32 MB flash"],
      ["Throughput", "1000 Mbps (Turbo mode), 600 Mbps (Normal mode)"],
      ["Recommended clients", "100 concurrent"],
    ],
    software: [
      ["VPN", "IPsec, OpenVPN, PPTP, L2TP"],
      ["Multi-WAN", "Dual WAN load balancing with failover and link weighting"],
      ["Application control", "App blocking with an auto-updated app library"],
      ["Authentication", "Captive portal, cloud portal authentication"],
      [
        "Management",
        "Free Ruijie Cloud management, self-organizing network, remote monitoring",
      ],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Does the EG105G-V3 have Wi-Fi?",
        a: "No. It is a wired router. Pair it with Reyee APs, all managed in the same Ruijie Cloud account.",
      },
      {
        q: "Is cloud management free?",
        a: "Ruijie lists Ruijie Cloud management for this router as free.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/eg105gv3/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-EG105G-V3%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-EG105G-V3%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-EG210G-P-V3 10-Port Gigabit Cloud Managed PoE Router",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/0c7030d2f7fd4a69a6c65be88da3bada.png",
    source:
      "https://reyee.ruijie.com/es-es/products/reyee-router/eg-series/eg210g-p-v3/",
    use: "Offices, hotels and schools with up to about 200 users",
    features: [
      {
        title: "Ten Gigabit ports",
        text: "10 x 10/100/1000 ports, including 1 fixed WAN and 6 fixed LAN ports.",
      },
      {
        title: "Eight PoE ports",
        text: "110 W total budget to power APs and cameras directly.",
      },
      {
        title: "200 concurrent clients",
        text: "256 MB RAM and a dual-core CPU for a mid-sized site.",
      },
      {
        title: "VPN and multi-WAN",
        text: "IPsec, OpenVPN, PPTP, L2TP, plus load balancing and link redundancy.",
      },
    ],
    productInfo: [
      ["Product type", "Cloud-managed PoE router"],
      ["Ports", "10 x 10/100/1000BASE-T (1 fixed WAN, 6 fixed LAN)"],
      ["PoE", "8 x PoE out, 110 W total"],
      ["Dimensions", "202 x 108 x 28 mm"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Desktop"],
    ],
    hardware: [
      ["CPU", "Dual-core, 880 MHz per core"],
      ["Memory", "256 MB RAM, 32 MB flash"],
      ["Throughput", "1000 Mbps (Turbo mode), 600 Mbps (Normal mode)"],
      ["Recommended clients", "200 concurrent"],
    ],
    software: [
      ["VPN", "IPsec, OpenVPN, PPTP, L2TP"],
      ["Multi-WAN", "Load balancing and link redundancy"],
      ["Application control", "App blocking with an auto-updated app library"],
      ["Authentication", "Captive portal, cloud portal authentication"],
      ["Management", "Free Ruijie Cloud management"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Can I skip the PoE switch with this router?",
        a: "On small sites, often yes: eight PoE ports and 110 W cover several APs. Larger sites should add a Reyee PoE switch.",
      },
      {
        q: "What warranty does it carry?",
        a: "Ruijie states a 3-year warranty for the EG210G-P-V3.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/es-es/products/reyee-router/eg-series/eg210g-p-v3/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-EG210G-P-V3%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-EG210G-P-V3%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-EG305GH-P-E 5-Port Gigabit High-Performance PoE Router",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/7-13/202271341372101.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/rg-eg305gh-p-e/",
    use: "Busy offices, hotels and multi-site businesses up to about 350 users",
    features: [
      {
        title: "1.5 Gbps routing",
        text: "Dual-core 1.35 GHz CPU with 512 MB RAM.",
      },
      {
        title: "64 VPN tunnels",
        text: "OpenVPN, IPsec, L2TP and PPTP, up to 300 VPN users.",
      },
      {
        title: "PoE out",
        text: "Four PoE ports with a 60 W budget.",
      },
      {
        title: "Policy routing",
        text: "Route traffic by source IP across multiple WAN lines, with failover.",
      },
      {
        title: "Per-user bandwidth limits",
        text: "Control bandwidth by application or by user and see where traffic goes.",
      },
    ],
    productInfo: [
      ["Product type", "Cloud-managed PoE router"],
      ["Ports", "5 x 10/100/1000BASE-T (WAN/LAN split: confirm with us)"],
      ["PoE", "4 x PoE out, 60 W total"],
      ["Dimensions", "202 x 108 x 28 mm"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Desktop"],
    ],
    hardware: [
      ["CPU", "Dual-core, 1.35 GHz per core"],
      ["Memory", "512 MB RAM, 256 MB flash"],
      ["Throughput", "1500 Mbps"],
      ["Recommended clients", "350 concurrent"],
    ],
    software: [
      ["VPN", "OpenVPN, IPsec, L2TP, PPTP; 64 tunnels, up to 300 VPN users"],
      [
        "Multi-WAN",
        "Load balancing, redundancy, policy routing by source IP, failover",
      ],
      [
        "Bandwidth control",
        "Per-application and per-user limits, traffic visibility",
      ],
      ["Authentication", "Cloud portal authentication"],
      [
        "Management",
        "Ruijie Cloud, free DDNS, remote monitoring and firmware upgrades",
      ],
    ],
    inBox: [],
    faqs: [
      {
        q: "How many WAN ports does it have?",
        a: "Ruijie's own page gives two different figures, so we confirm the WAN/LAN layout with Ruijie on your quotation.",
      },
      {
        q: "Who is it for?",
        a: "Sites that have outgrown the EG105G or EG210G range, or that need many VPN tunnels between branches.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/rg-eg305gh-p-e/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-EG305GH-P-E%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-EG305GH-P-E%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-EG406XS Multi-Gigabit Cloud Managed Router with 10G SFP+",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2025-09-09/Frame%201-20250909-100402.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/rg-eg406xs/",
    use: "Larger offices, hotels and campuses up to about 400 users",
    features: [
      {
        title: "Multi-gigabit ports",
        text: "Five 2.5G RJ45 ports and one 10G SFP+ port.",
      },
      {
        title: "Up to 3.5 Gbps",
        text: "2500 Mbps in Normal mode and 3500 Mbps in Turbo mode on a quad-core 2.0 GHz CPU.",
      },
      {
        title: "100 VPN tunnels",
        text: "IPsec site-to-site and remote access.",
      },
      {
        title: "Desk or rack",
        text: "Fits on a desk or in a 1U rack space.",
      },
    ],
    productInfo: [
      ["Product type", "Cloud-managed multi-gigabit router"],
      ["Ports", "5 x 10/100/1000/2500BASE-T, 1 x 10G SFP+"],
      ["PoE", "None on this model"],
      ["Dimensions", "202 x 108 x 28 mm"],
      ["Weight", "0.61 kg"],
      ["Operating temperature", "0°C to 40°C"],
      ["Mounting", "Desktop or 1U rack"],
    ],
    hardware: [
      ["CPU", "Quad-core, 2.0 GHz"],
      ["Memory", "1 GB RAM, 256 MB flash"],
      ["Throughput", "2500 Mbps (Normal mode), 3500 Mbps (Turbo mode)"],
      ["Recommended clients", "400 concurrent"],
    ],
    software: [
      ["VPN", "IPsec and more; 100 tunnels"],
      ["Multi-WAN", "Smart load balancing"],
      ["Bandwidth control", "By application and by user"],
      ["Authentication", "Portal authentication"],
      [
        "Management",
        "Ruijie Cloud (free lifetime management, subject to Ruijie's end-of-life policy)",
      ],
    ],
    inBox: [],
    faqs: [
      {
        q: "Does the EG406XS have PoE?",
        a: "No. The EG406XS has no PoE ports. Pair it with a Reyee PoE switch.",
      },
      {
        q: "Why 2.5G ports on a router?",
        a: "Fibre internet plans above 1 Gbps are now common, and 2.5G ports let the router pass that speed to a 2.5G switch or AP.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-router/eg-series/rg-eg406xs/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-EG406XS%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-EG406XS%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES206GS-P 6-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-08-16/75b3a6fe28f24e829ac863e3b710eb78.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es206gs/",
    use: "Small CCTV jobs with up to four cameras, or a few APs",
    features: [
      {
        title: "Four PoE+ ports, 54 W",
        text: "802.3af/at power for cameras and APs.",
      },
      {
        title: "SFP uplink",
        text: "A fibre port for linking to a distant switch or NVR room.",
      },
      {
        title: "Camera tools",
        text: "Spots IP cameras and NVRs, alerts you when a camera goes offline and reboots a single port from the app.",
      },
      {
        title: "250 m extend mode",
        text: "Runs a camera up to 250 m away at 10 Mbps, past the normal 100 m limit.",
      },
      {
        title: "Fanless",
        text: "Silent, with nothing to clog with dust.",
      },
    ],
    productInfo: [
      ["Product type", "Smart cloud-managed PoE switch"],
      ["Ports", "6 x 10/100/1000BASE-T (1 combo), 1 x 1G SFP"],
      ["PoE", "4 x PoE/PoE+ (802.3af/at), 54 W total"],
      ["Cooling", "Fanless"],
      ["Operating temperature", "0°C to 40°C"],
    ],
    hardware: [
      ["Switching capacity", "12 Gbps"],
      ["Forwarding rate", "8.9 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "CCTV tools",
        "IP camera and NVR recognition, camera offline alarm, single-port reboot",
      ],
      ["PoE management", "PoE watchdog, intelligent PoE adaptation"],
      ["Extend mode", "Up to 250 m per port at 10 Mbps"],
      ["VLAN", "Mobile VLAN setup in the Ruijie Cloud app"],
      ["Loop prevention", "Automatic"],
      ["Port isolation", "Yes"],
      ["Management", "Ruijie Cloud, zero-touch provisioning"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [
      ["Power adapter", "1"],
      ["Quick start guide", "1"],
      ["Warranty card", "1"],
    ],
    faqs: [
      {
        q: "Does it support VLANs?",
        a: "Yes. VLANs are set up from the Ruijie Cloud app, along with port isolation.",
      },
      {
        q: "Is 54 W enough for four cameras?",
        a: "For most fixed IP cameras, yes. PTZ cameras and heated housings draw more, so send us the camera models.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es206gs/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES206GS-P%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES206GS-P%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES209GC-P 9-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-10/202251027525239.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es209gc-p/",
    use: "CCTV installs with up to eight cameras, small offices and AP rollouts",
    features: [
      {
        title: "Eight PoE+ ports, 120 W",
        text: "Up to eight cameras or APs on one switch.",
      },
      {
        title: "Camera tools",
        text: "IP camera/NVR recognition, offline alarms and single-port reboot.",
      },
      {
        title: "PoE watchdog",
        text: "Restarts power to a camera that stops responding.",
      },
      {
        title: "250 m extend mode",
        text: "For cameras beyond the usual 100 m cable limit, at 10 Mbps.",
      },
      {
        title: "Fanless",
        text: "No fan noise in offices or reception areas.",
      },
    ],
    productInfo: [
      ["Product type", "Smart cloud-managed PoE switch"],
      ["Ports", "9 x 10/100/1000BASE-T"],
      ["PoE", "8 x PoE/PoE+ (802.3af/at), 120 W total"],
      ["Cooling", "Fanless"],
      ["Operating temperature", "0°C to 40°C"],
    ],
    hardware: [
      ["Switching capacity", "18 Gbps"],
      ["Forwarding rate", "13.4 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "CCTV tools",
        "IP camera and NVR recognition, camera offline alarm, single-port reboot",
      ],
      ["PoE management", "PoE watchdog, intelligent PoE adaptation"],
      ["Extend mode", "Up to 250 m per port at 10 Mbps"],
      ["VLAN", "Mobile VLAN setup in the Ruijie Cloud app"],
      ["Loop prevention", "Automatic"],
      ["Port isolation", "Yes"],
      ["Management", "Ruijie Cloud, zero-touch provisioning"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [
      ["Power cable", "1"],
      ["Quick start guide", "1"],
      ["Warranty card", "1"],
    ],
    faqs: [
      {
        q: "Why nine ports and eight PoE?",
        a: "Eight ports supply PoE. The remaining port is normally used as the uplink to your router or NVR.",
      },
      {
        q: "Can it power Wi-Fi access points?",
        a: "Yes. It supplies standard 802.3af/at PoE, which Reyee APs accept.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es209gc-p/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES209GC-P%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES209GC-P%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES210GS-P 10-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-08-16/439f2a83f8fe43ce8165a2ed4c6ce29f.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es210gs/",
    use: "CCTV and Wi-Fi jobs with up to eight PoE devices and a fibre uplink",
    features: [
      {
        title: "Eight PoE+ ports, 120 W",
        text: "802.3af/at for cameras and APs.",
      },
      {
        title: "Combo port and SFP",
        text: "A fibre uplink for runs between buildings or floors.",
      },
      {
        title: "20 Gbps switching",
        text: "Line-rate on every port.",
      },
      {
        title: "CCTV tools",
        text: "Camera recognition, offline alarms, port reboot and PoE watchdog.",
      },
    ],
    productInfo: [
      ["Product type", "Smart cloud-managed PoE switch"],
      ["Ports", "10 x 10/100/1000BASE-T (1 combo), 1 x 1G SFP"],
      ["PoE", "8 x PoE/PoE+ (802.3af/at), 120 W total"],
      ["Cooling", "Fanless"],
      ["Operating temperature", "0°C to 40°C"],
    ],
    hardware: [
      ["Switching capacity", "20 Gbps"],
      ["Forwarding rate", "14.8 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "CCTV tools",
        "IP camera and NVR recognition, camera offline alarm, single-port reboot",
      ],
      ["PoE management", "PoE watchdog, intelligent PoE adaptation"],
      ["Extend mode", "Up to 250 m per port at 10 Mbps"],
      ["VLAN", "Mobile VLAN setup in the Ruijie Cloud app"],
      ["Loop prevention", "Automatic"],
      ["Port isolation", "Yes"],
      ["Management", "Ruijie Cloud, zero-touch provisioning"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [
      ["Power adapter", "1"],
      ["Power cord", "1"],
      ["User manual", "1"],
      ["Warranty card", "1"],
    ],
    faqs: [
      {
        q: "ES209GC-P or ES210GS-P?",
        a: "Both have eight PoE+ ports and 120 W. Pick the ES210GS-P when you need a fibre (SFP) uplink.",
      },
      {
        q: "Does it support VLANs?",
        a: "Yes. VLANs are set up from the Ruijie Cloud app.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es210gs/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES210GS-P%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES210GS-P%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES205GC-P 5-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-30/20225304963997.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es205gc-p/",
    use: "Home offices, small shops and four-camera CCTV kits",
    features: [
      {
        title: "Four PoE+ ports",
        text: "Ports 1 to 4 supply 802.3af/at power, 54 W in total.",
      },
      {
        title: "Small and fanless",
        text: "Sits on a desk or a shelf in the NVR cabinet.",
      },
      {
        title: "Camera tools",
        text: "IP camera recognition, offline alarms and single-port reboot.",
      },
      {
        title: "Loop prevention",
        text: "Stops a mis-patched cable from taking down the network.",
      },
    ],
    productInfo: [
      ["Product type", "Smart cloud-managed PoE switch"],
      ["Ports", "5 x 10/100/1000BASE-T"],
      ["PoE", "4 x PoE/PoE+ (802.3af/at) on ports 1-4, 54 W total"],
      ["Cooling", "Fanless"],
      ["Operating temperature", "0°C to 40°C"],
    ],
    hardware: [
      ["Switching capacity", "10 Gbps"],
      ["Forwarding rate", "7.4 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "CCTV tools",
        "IP camera and NVR recognition, camera offline alarm, single-port reboot",
      ],
      ["PoE management", "PoE watchdog, intelligent PoE adaptation"],
      ["Extend mode", "Up to 250 m per port at 10 Mbps"],
      ["VLAN", "Mobile VLAN setup in the Ruijie Cloud app"],
      ["Loop prevention", "Automatic"],
      ["Port isolation", "Yes"],
      ["Management", "Ruijie Cloud, zero-touch provisioning"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Is this a managed switch?",
        a: "It is a smart, cloud-managed switch. You manage it from Ruijie Cloud rather than a full command-line interface.",
      },
      {
        q: "How far can a camera be?",
        a: "Up to 100 m normally, or 250 m with extend mode at 10 Mbps.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es205gc-p/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES205GC-P%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES205GC-P%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES110GS-P-L 10-Port Gigabit Unmanaged PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/d6d29b6b20c541c8990568b1610c0ddb.jpg",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es110gs-p-l/",
    use: "CCTV and AP installs where nobody needs to log in to the switch",
    features: [
      {
        title: "Eight PoE+ ports",
        text: "Up to 30 W per port and 120 W in total.",
      },
      {
        title: "Gigabit and SFP uplinks",
        text: "One extra Gigabit port and one SFP port for the uplink.",
      },
      {
        title: "Plug and play",
        text: "No setup. Optional visibility in Ruijie Cloud when a managed Reyee switch is on the network.",
      },
      {
        title: "PoE auto-recovery",
        text: "Restarts power to a device that hangs.",
      },
      {
        title: "Metal case",
        text: "Holds up in equipment cabinets.",
      },
    ],
    productInfo: [
      ["Product type", "Unmanaged PoE switch"],
      ["Ports", "9 x 10/100/1000BASE-T, 1 x 1G SFP"],
      ["PoE", "8 x PoE/PoE+, up to 30 W per port, 120 W total"],
      ["Casing", "Metal"],
      ["Operating temperature", "0°C to 45°C"],
    ],
    hardware: [
      ["Switching capacity", "20 Gbps"],
      ["Forwarding rate", "14.8 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "Management",
        "Unmanaged (shows in Ruijie Cloud when a managed Reyee switch is on the same network)",
      ],
      ["Extend mode", "Up to 250 m per port"],
      ["PoE", "PoE watchdog and auto-recovery"],
      ["Port isolation", "Yes"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "What does unmanaged mean here?",
        a: "You cannot set VLANs or reboot ports from the app. It just works out of the box. If you want camera alarms and remote port control, choose the RG-ES210GS-P.",
      },
      {
        q: "Can one port power a PTZ camera?",
        a: "Each port supplies up to 30 W (PoE+). Check your PTZ model's draw and send it to us if unsure.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es110gs-p-l/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES110GS-P-L%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES110GS-P-L%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES118GS-P-L 18-Port Gigabit Unmanaged PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/c3b08553b5eb41809612aeca9c68a8dd.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es118gs-p-l/",
    use: "Mid-sized CCTV systems with up to 16 cameras",
    features: [
      {
        title: "16 PoE+ ports, 247 W",
        text: "Up to 30 W per port.",
      },
      {
        title: "Two SFP uplinks",
        text: "Fibre links to the NVR room or the core switch.",
      },
      {
        title: "36 Gbps switching",
        text: "Non-blocking for 16 camera streams.",
      },
      {
        title: "Extend mode",
        text: "Up to 250 m runs for far cameras.",
      },
    ],
    productInfo: [
      ["Product type", "Unmanaged PoE switch"],
      ["Ports", "16 x 10/100/1000BASE-T, 2 x 1G SFP"],
      ["PoE", "16 x PoE/PoE+, up to 30 W per port, 247 W total"],
      ["Operating temperature", "0°C to 45°C"],
    ],
    hardware: [
      ["Switching capacity", "36 Gbps"],
      ["Forwarding rate", "26.8 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "Management",
        "Unmanaged (shows in Ruijie Cloud when a managed Reyee switch is on the same network)",
      ],
      ["Extend mode", "Up to 250 m per port"],
      ["PoE", "PoE watchdog and auto-recovery"],
      ["Port isolation", "Yes"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Is 247 W enough for 16 cameras?",
        a: "For standard fixed cameras drawing 6 to 12 W each, yes. Mixed sites with PTZs need a power check, which we do with your quotation.",
      },
      {
        q: "Managed alternative?",
        a: "The RG-ES220GS-P has 16 PoE+ ports with cloud management and camera alarms.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es118gs-p-l/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES118GS-P-L%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES118GS-P-L%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES220GS-P 20-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-01-05/ed8ca5c947234a1b84dea5c94b03ba68.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es200gsp/",
    use: "Cloud-managed CCTV and Wi-Fi with up to 16 PoE devices",
    features: [
      {
        title: "16 PoE+ ports, 250 W",
        text: "Plus two non-PoE Gigabit ports and two SFP ports.",
      },
      {
        title: "40 Gbps switching",
        text: "Room for camera streams and AP traffic together.",
      },
      {
        title: "Camera management",
        text: "Recognises IP cameras and NVRs, raises offline alarms and reboots ports remotely.",
      },
      {
        title: "Zero-touch setup",
        text: "The switch joins your Ruijie Cloud network without manual configuration.",
      },
    ],
    productInfo: [
      ["Product type", "Smart cloud-managed PoE switch"],
      ["Ports", "18 x 10/100/1000BASE-T (16 PoE+, 2 non-PoE), 2 x 1G SFP"],
      ["PoE", "16 x PoE/PoE+ (802.3af/at), 250 W total"],
      ["Operating temperature", "0°C to 40°C"],
    ],
    hardware: [
      ["Switching capacity", "40 Gbps"],
      ["Forwarding rate", "29.7 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "CCTV tools",
        "IP camera and NVR recognition, camera offline alarm, single-port reboot",
      ],
      ["PoE management", "PoE watchdog, intelligent PoE adaptation"],
      ["Extend mode", "Up to 250 m per port at 10 Mbps"],
      ["VLAN", "Mobile VLAN setup in the Ruijie Cloud app"],
      ["Loop prevention", "Automatic"],
      ["Port isolation", "Yes"],
      ["Management", "Ruijie Cloud, zero-touch provisioning"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [
      ["Power cable", "1"],
      ["Quick start guide", "1"],
      ["Warranty card", "1"],
    ],
    faqs: [
      {
        q: "Can I watch camera status from my phone?",
        a: "Yes. The Reyee app and Ruijie Cloud show which cameras are online and alert you when one drops.",
      },
      {
        q: "ES220GS-P or ES118GS-P-L?",
        a: "Both have 16 PoE+ ports. The ES220GS-P adds cloud management, VLANs and camera alarms.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/es200gsp/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES220GS-P%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES220GS-P%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES228GS-LP 28-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2025-05-15/Frame%201-20250515-092641.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/rg-es228gs-lp/",
    use: "Larger camera systems and AP rollouts on a moderate power budget",
    features: [
      {
        title: "24 PoE+ ports, 250 W",
        text: "Good for 24 low-power devices such as fixed cameras or Wi-Fi 5 APs.",
      },
      {
        title: "Uplinks",
        text: "Two Gigabit RJ45 and two SFP ports.",
      },
      {
        title: "56 Gbps switching",
        text: "Non-blocking across all ports.",
      },
      {
        title: "CCTV tools",
        text: "Camera recognition, offline alarms, PoE watchdog and port reboot.",
      },
    ],
    productInfo: [
      ["Product type", "Smart cloud-managed PoE switch"],
      ["Ports", "26 x 10/100/1000BASE-T (24 PoE+, 2 non-PoE), 2 x 1G SFP"],
      ["PoE", "24 x PoE+, 250 W total"],
      ["Operating temperature", "0°C to 40°C"],
    ],
    hardware: [
      ["Switching capacity", "56 Gbps"],
      ["Forwarding rate", "41.664 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "CCTV tools",
        "IP camera and NVR recognition, camera offline alarm, single-port reboot",
      ],
      ["PoE management", "PoE watchdog, intelligent PoE adaptation"],
      ["Extend mode", "Up to 250 m per port at 10 Mbps"],
      ["VLAN", "Mobile VLAN setup in the Ruijie Cloud app"],
      ["Loop prevention", "Automatic"],
      ["Port isolation", "Yes"],
      ["Management", "Ruijie Cloud, zero-touch provisioning"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "LP or P version?",
        a: "The ES228GS-LP has a 250 W PoE budget. The ES228GS-P has 370 W, for sites with higher-power cameras or Wi-Fi 6 APs.",
      },
      {
        q: "Does extend mode slow the port?",
        a: "Yes. With extend mode on, that port runs at 10 Mbps to reach 250 m.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/smart-cctv-switch/rg-es228gs-lp/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES228GS-LP%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES228GS-LP%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES228GS-P 28-Port Gigabit Smart Cloud Managed PoE Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-01-05/738c0fbe9bfe4118b8fc9c2ee14764eb.png",
    source:
      "https://reyee.ruijie.com/de-de/products/reyee-switch/smart-cctv-switch/es228gsp/",
    use: "Large CCTV systems, hotels and campuses with many PoE devices",
    features: [
      {
        title: "24 PoE+ ports, 370 W",
        text: "Enough budget for a mix of cameras and Wi-Fi 6 APs.",
      },
      {
        title: "Uplinks",
        text: "Two Gigabit RJ45 and two SFP ports.",
      },
      {
        title: "56 Gbps switching",
        text: "Every port at full speed.",
      },
      {
        title: "Camera management",
        text: "IP camera and NVR recognition, offline alarms and single-port reboot.",
      },
      {
        title: "Cloud managed",
        text: "Zero-touch setup and remote monitoring in Ruijie Cloud.",
      },
    ],
    productInfo: [
      ["Product type", "Smart cloud-managed PoE switch"],
      ["Ports", "26 x 10/100/1000BASE-T (24 PoE+, 2 non-PoE), 2 x 1G SFP"],
      ["PoE", "24 x PoE/PoE+ (802.3af/at), 370 W total"],
      ["Operating temperature", "0°C to 40°C"],
    ],
    hardware: [
      ["Switching capacity", "56 Gbps"],
      ["Forwarding rate", "41.6 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "CCTV tools",
        "IP camera and NVR recognition, camera offline alarm, single-port reboot",
      ],
      ["PoE management", "PoE watchdog, intelligent PoE adaptation"],
      ["Extend mode", "Up to 250 m per port at 10 Mbps"],
      ["VLAN", "Mobile VLAN setup in the Ruijie Cloud app"],
      ["Loop prevention", "Automatic"],
      ["Port isolation", "Yes"],
      ["Management", "Ruijie Cloud, zero-touch provisioning"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Is there a V2 of this switch?",
        a: "Ruijie lists an RG-ES228GS-P V2. Tell us which version you need and we will confirm on the quotation.",
      },
      {
        q: "How many Wi-Fi 6 APs can it power?",
        a: "A RAP2260(G) draws up to 15.5 W, so 370 W covers all 24 ports with those APs. Higher-power APs need a check.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/de-de/products/reyee-switch/smart-cctv-switch/es228gsp/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES228GS-P%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES228GS-P%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-ES05G-L 5-Port Gigabit Unmanaged Desktop Switch",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/fc29fc9e69414329afea9ebb1bb549e8.jpg",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es05g-l/",
    use: "Desks, meeting rooms and home offices",
    features: [
      {
        title: "Five Gigabit ports",
        text: "Plug and play, no setup.",
      },
      {
        title: "10 Gbps switching",
        text: "Full speed on all five ports.",
      },
      {
        title: "Energy saving",
        text: "Built-in energy-saving mode.",
      },
      {
        title: "Small plastic case",
        text: "Sits on a desk or behind a TV.",
      },
    ],
    productInfo: [
      ["Product type", "Unmanaged desktop switch"],
      ["Ports", "5 x 10/100/1000BASE-T"],
      ["Casing", "Plastic"],
      ["Operating temperature", "0°C to 45°C"],
    ],
    hardware: [
      ["Switching capacity", "10 Gbps"],
      ["Forwarding rate", "7.44 Mpps"],
      ["Layer", "Layer 2"],
    ],
    software: [
      [
        "Management",
        "Unmanaged, plug and play (shows in Ruijie Cloud when a managed Reyee switch is on the same network)",
      ],
      ["Energy saving", "Yes"],
      ["Warranty", "3 years (Ruijie)"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Does the ES05G-L supply PoE?",
        a: "No. For PoE, use the RG-ES205GC-P.",
      },
      {
        q: "Will it show in Ruijie Cloud?",
        a: "It is unmanaged, but it shows in Ruijie Cloud when a managed Reyee switch is on the same network.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-switch/unmanaged-switch/rg-es05g-l/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-ES05G-L%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-ES05G-L%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-AirMetro460G 5GHz Outdoor Wireless Bridge CPE",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-06-07/daa9b026d4a7427eba36fb579950b6b4.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/airmetro-series/rg-airmetro460g",
    use: "Linking two buildings, remote gates, farms and CCTV poles",
    features: [
      {
        title: "23 dBi antenna",
        text: "A narrow beam for long point-to-point links.",
      },
      {
        title: "Up to 15 km",
        text: "Ruijie rates point-to-point links up to 15 km.",
      },
      {
        title: "Measured throughput",
        text: "About 230 Mbps at 1 km, 150 Mbps at 5 km and 80 Mbps at 10 km (HT40).",
      },
      {
        title: "Built for outdoors",
        text: "IP65, -40°C to 70°C, 6 kV surge protection.",
      },
      {
        title: "Cloud managed",
        text: "Ruijie Cloud, Reyee app and SNMP.",
      },
    ],
    productInfo: [
      ["Product type", "Outdoor 5 GHz CPE / bridge"],
      ["Ports", "1 x 10/100/1000 Mbps (PoE in)"],
      ["Power input", "24 V passive PoE"],
      ["Operating temperature", "-40°C to 70°C"],
      ["IP rating", "IP65"],
      ["Surge protection", "6 kV"],
    ],
    hardware: [
      ["Radios", "5 GHz 2x2 MIMO (link), 2.4 GHz 1x1 (management)"],
      ["Antenna gain", "23 dBi"],
      ["Max data rate", "867 Mbps (5 GHz)"],
      ["Link distance", "Point-to-point up to 15 km"],
      [
        "Throughput",
        "230 Mbps at 1 km, 150 Mbps at 5 km, 80 Mbps at 10 km (HT40)",
      ],
    ],
    software: [
      ["Modes", "Point-to-point and point-to-multipoint"],
      [
        "Management",
        "Ruijie Cloud, Reyee app, SNMP v1/v2c/v3, self-organizing network",
      ],
    ],
    inBox: [],
    faqs: [
      {
        q: "Do I need line of sight?",
        a: "Yes. A 5 GHz link at this range needs a clear line of sight between the two units.",
      },
      {
        q: "How do I power it?",
        a: "With 24 V passive PoE. Standard 802.3af/at PoE will not power it.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/airmetro-series/rg-airmetro460g",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-AirMetro460G%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-AirMetro460G%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-AirMetro550G-B 5GHz PTMP Base Station",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2024-06-06/17573b1b7fe14053b5843172b0e985ac.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/airmetro-series/airmetro550g-b-link/",
    use: "ISP-style links to up to 32 sites from one point",
    features: [
      {
        title: "Point-to-multipoint",
        text: "One base station serves up to 32 CPEs.",
      },
      {
        title: "TDMA",
        text: "Time-slot scheduling keeps many clients from talking over each other.",
      },
      {
        title: "Antenna choice",
        text: "Pair with a Ruijie 90° or 120° sector or a 360° omni antenna, sold separately.",
      },
      {
        title: "Up to 10 km",
        text: "Up to 204 Mbps at 1 to 3 km (HT40).",
      },
      {
        title: "Flexible power",
        text: "24 V passive PoE or 12 V DC, including solar supplies.",
      },
    ],
    productInfo: [
      ["Product type", "Outdoor 5 GHz PtMP base station"],
      ["Ports", "2 x Gigabit Ethernet"],
      ["Power input", "24 V passive PoE or 12 V DC (solar supply supported)"],
      ["Dimensions", "98.5 x 29 x 200 mm (without bracket)"],
      ["Operating temperature", "-40°C to 80°C"],
      ["IP rating", "IP55"],
    ],
    hardware: [
      ["Radios", "5 GHz 2x2 MIMO (link), 2.4 GHz 1x1 (management)"],
      ["Max data rate", "867 Mbps (5 GHz)"],
      [
        "Antenna",
        "Pairs with Ruijie sector or omni antennas (e.g. RG-ANT20S-90, 20 dBi)",
      ],
      ["Link distance", "Up to 10 km"],
      ["Throughput", "Up to 204 Mbps at 1-3 km (HT40)"],
    ],
    software: [
      ["Mode", "Point-to-multipoint base station, up to 32 CPEs"],
      ["Protocol", "802.11ac with TDMA"],
      ["Management", "Ruijie Cloud, Reyee app, SNMP v1/v2c/v3"],
    ],
    inBox: [],
    faqs: [
      {
        q: "Does it include an antenna?",
        a: "No. Antennas such as the RG-ANT20S-90 are sold separately. Tell us the coverage angle and we will suggest one.",
      },
      {
        q: "Which CPE goes with it?",
        a: "The RG-AirMetro460G works as a client in point-to-multipoint mode.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/airmetro-series/airmetro550g-b-link/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-AirMetro550G-B%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-AirMetro550G-B%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-EST310 V2 5GHz Wireless Bridge Kit for CCTV",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2025-05-20/Frame%202-20250520-145953.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/est-series/rg-est310v2/",
    use: "CCTV at gates, car parks, lift shafts and outbuildings",
    features: [
      {
        title: "Pre-paired kit",
        text: "Two units that link out of the box. No configuration.",
      },
      {
        title: "About 1 km",
        text: "80 Mbps at 1 km, enough for several camera streams.",
      },
      {
        title: "5 GHz 2x2",
        text: "Up to 867 Mbps PHY rate.",
      },
      {
        title: "IP54",
        text: "For outdoor walls and poles.",
      },
    ],
    productInfo: [
      ["Product type", "5 GHz wireless bridge kit (2 units)"],
      ["Ports", "1 x Fast Ethernet per unit"],
      ["Power input", "12 V DC or 24 V passive PoE"],
      ["Dimensions", "76 x 37 x 147 mm (without bracket)"],
      ["Operating temperature", "-30°C to 55°C"],
      ["IP rating", "IP54"],
      ["Mounting", "Wall or pole"],
    ],
    hardware: [
      ["Radio", "5 GHz, 2x2 MIMO"],
      ["Max data rate", "867 Mbps"],
      ["Beamwidth", "60° horizontal, 30° vertical"],
      ["Link distance", "About 1 km (80 Mbps at 1 km, HT40)"],
    ],
    software: [
      ["Pairing", "Factory-paired, no setup needed"],
      ["Modes", "Point-to-point / point-to-multipoint"],
      ["Management", "Web, Reyee app, Ruijie Cloud"],
    ],
    inBox: [["Bridge units (NVR end and camera end)", "2"]],
    faqs: [
      {
        q: "Can I connect more than one camera?",
        a: "Yes. Put a small switch at the camera end. Keep the total video bitrate well under the link's real throughput.",
      },
      {
        q: "What power does it need?",
        a: "12 V DC or 24 V passive PoE.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless-bridge/est-series/rg-est310v2/",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-EST310%20V2%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-EST310%20V2%5D",
      },
    ],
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
    alt: "Ruijie Reyee RG-POE-AF15 Gigabit PoE Injector, 52V 15.6W",
    image:
      "https://eo-sgp-cos.ruijie.com/background/other/2023-10-28/5199a9370eb749238400957046b55bf8.png",
    source:
      "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-accessories/rgpoeaf15",
    use: "Powering a single supported Reyee AP without a PoE switch",
    features: [
      {
        title: "Passive 52 V, 15.6 W",
        text: "Single-port Gigabit injector.",
      },
      {
        title: "Gigabit data",
        text: "1000BASE-T pass-through.",
      },
      {
        title: "Small",
        text: "92.7 x 47.2 x 29.5 mm, 95 g.",
      },
      {
        title: "Universal input",
        text: "100-240 V AC.",
      },
    ],
    productInfo: [
      ["Product type", "Passive PoE injector"],
      ["Input", "100-240 V AC"],
      ["Output", "52 V DC, 15.6 W"],
      ["Data", "1000BASE-T"],
      ["Dimensions", "92.7 x 47.2 x 29.5 mm"],
      ["Weight", "0.095 kg"],
      ["Operating temperature", "-10°C to 45°C"],
    ],
    hardware: [
      ["PoE type", "Passive, 52 V"],
      ["Power pins", "4, 5 (+) and 7, 8 (-)"],
    ],
    software: [
      [
        "Compatible devices (Ruijie list)",
        "RG-RAP1200(F), RG-RAP1201, RG-RAP1260, RG-RAP1261, RG-RAP2200(E), RG-RAP2200(E)-V2, RG-RAP2200(F), RG-RAP52-OD, RG-RAP6202(G), RG-RAP62-Wall-Lite",
      ],
    ],
    inBox: [],
    faqs: [
      {
        q: "Will it power any Reyee AP?",
        a: "No. It is passive PoE and Ruijie lists specific compatible models, including the RAP1200(F), RAP2200(E) and RAP2200(F). It is not listed for the RAP2260(G), RAP2266 or RAP62-OD.",
      },
      {
        q: "Can I use it with other brands?",
        a: "Not recommended. Passive 52 V can damage devices that are not designed for it.",
      },
    ],
    resources: [
      {
        label: "Official product page and datasheet",
        href: "https://reyee.ruijie.com/en-global/products/reyee-wireless/reyee-accessories/rgpoeaf15",
      },
      {
        label: "Installation guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BInstallation%20Guide%5D&Products=%5BRG-POE-AF15%5D",
      },
      {
        label: "Configuration guide",
        href: "https://reyee.ruijie.com/en-global/resources/products?activeName=documents&DocumentType=%5BConfiguration%20Guide%5D&Products=%5BRG-POE-AF15%5D",
      },
    ],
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
