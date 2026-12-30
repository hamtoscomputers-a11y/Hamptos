import type { ProductContent } from "../productContentTypes"

/** Keyed by ERP product id. Rules for the copy: ../productContent.ts */
export const COPY: Record<number, ProductContent> = {
  314: {
    model: "CCR2004-1G-12S+2XS",
    brand: "MikroTik",
    brandId: 28,
    metaTitle: "MikroTik CCR2004-1G-12S+2XS Router: Specs & Quote",
    metaDescription:
      "MikroTik CCR2004-1G-12S+2XS: 12 x 10G SFP+ and 2 x 25G SFP28 ports, 4-core ARM CPU, 4 GB RAM, dual power supplies. Ask HamtoS for a price.",
    h1: "MikroTik CCR2004-1G-12S+2XS Cloud Core Router",
    primaryKeyword: "ccr2004-1g-12s+2xs",
    secondaryKeywords: ["mikrotik ccr2004-1g-12s+2xs", "mikrotik ccr2004", "mikrotik 10g router", "mikrotik sfp28 router"],
    intro:
      "Nearly every port on this router is for fibre. You get twelve 10G SFP+ cages, two 25G SFP28 cages and a single copper Gigabit port, which is mainly there for management.",
    overview: [
      "That layout suits an internet provider's tower or point of presence, where links arrive as fibre and leave as fibre. It is the wrong box for a small office that wants eight copper sockets.",
      "In MikroTik's own tests it routes about 38 Gbps with large packets and no filtering. Turn on 25 IP filter rules and the figure falls to about 14 Gbps. Plan with the second number if you will run a firewall on it. It ships with RouterOS version 7 and a level 6 licence.",
    ],
    keyFeatures: [
      "12 x 10G SFP+ ports",
      "2 x 25G SFP28 ports",
      "1 x Gigabit RJ45 port and a serial console port",
      "4-core ARM 64-bit processor at 1.7 GHz, 4 GB RAM",
      "Two built-in AC power supplies",
      "RouterOS 7 with a level 6 licence",
    ],
    specs: [
      ["SFP+ ports", "12 x 10G"],
      ["SFP28 ports", "2 x 25G"],
      ["Copper port", "1 x 10/100/1000 RJ45"],
      ["Console port", "1 x RJ45 serial"],
      ["Processor", "AL32400, ARM 64-bit, 4 cores, 1.7 GHz"],
      ["Memory", "4 GB RAM"],
      ["Storage", "128 MB NAND"],
      ["Operating system", "RouterOS 7, licence level 6"],
      ["Routing throughput (1518-byte packets)", "About 38 Gbps with no filtering, about 14 Gbps with 25 IP filter rules"],
      ["IPsec throughput (single tunnel, 1400-byte packets)", "About 2.3 Gbps"],
      ["Power inputs", "2 x AC, 100 to 240 V"],
      ["Maximum power consumption", "60 W (31 W without attachments)"],
      ["Cooling", "2 fans"],
      ["Dimensions", "443 x 224 x 44 mm"],
      ["Tested ambient temperature", "-20 to 60 °C"],
      ["In the box", "Two IEC power cords, rack bracket, screws and feet"],
    ],
    benefits: [
      "Twelve 10G links end in one 1U unit",
      "With two power inputs you can feed it from two separate circuits",
      "The RouterOS licence is already installed",
    ],
    useCases: [
      "Wireless and fibre internet providers joining several towers",
      "The edge router of a university or a large company campus",
      "A data room that needs a 25G link to a core switch",
    ],
    compatibility:
      "SFP, SFP+ and SFP28 modules and direct attach cables are ordered separately, so list the link types and distances with your request. RouterOS 6 can use only 1,792 MB of the memory; stay on version 7 to have all 4 GB.",
    whyChoose:
      "Choose it for the number of 10G fibre ports. If your links are mostly copper, the CCR2004-16G-2S+ has sixteen Gigabit ports and two SFP+. For 100G uplinks, look at the CCR2216.",
    faq: [
      { q: "Does the CCR2004-1G-12S+2XS come with SFP modules?", a: "No. The box holds the router, two power cords and the mounting parts. We can add modules or cables to the quote." },
      { q: "Can it replace a switch?", a: "It can bridge ports, but every packet goes through the processor. MikroTik suggests pairing it with a multiport switch." },
      { q: "Does it have redundant power?", a: "Yes, there are two power supplies built in, each with its own socket." },
      { q: "How do I get a price for the CCR2004-1G-12S+2XS?", a: "Send us the quantity and delivery country, plus the modules you need if you know them." },
    ],
    related: [
      ["MikroTik CCR2004-16G-2S+, 16 copper ports", "mikrotik-ccr2004-16g-2s-cloud-core-router"],
      ["MikroTik CCR2216-1G-12XS-2XQ, 100G ports", "mikrotik-ccr2216-1g-12xs-2xq-cloud-router-switch"],
    ],
    source: "https://mikrotik.com/product/ccr2004_1g_12s_2xs",
    checked: "2026-12-29",
  },
}
