import type { ProductContent } from "../productContentTypes"

/** Keyed by ERP product id. Rules for the copy: ../productContent.ts */
export const COPY: Record<number, ProductContent> = {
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
}
