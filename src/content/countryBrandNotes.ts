import type { RangeBrand } from "./countryBrands"

/**
 * One line per brand and priority market for the brand pages, which link to
 * that brand's section on the country page (/kenya#ubiquiti). Kept apart from
 * countryBrands.ts so the brand pages do not load all the country copy. The
 * prerender fails if the two files name different brands for a country.
 */
export const COUNTRY_BRAND_NOTES: Record<RangeBrand, Record<string, string>> = {
  ubiquiti: {
    kenya: "UniFi access points, gateways and PoE switches for offices, hotels and estates. See which model fits which site, and how many watts the switch needs.",
    nigeria: "Business Wi-Fi and gateways for companies with several branches, all opened from one UniFi account.",
    ghana: "A gateway, a small PoE switch and U6+ access points make a complete starter set for a guest house, church or office.",
    ethiopia: "UniFi Wi-Fi for hotels, NGOs and schools, plus the EdgeRouter X for engineers who want plain routing.",
    tanzania: "Dream Machine gateways, 24 and 48-port PoE switches and outdoor access points for resorts and offices.",
    uganda: "Gateways for head office and branches, with the switches and access points to go behind them.",
  },
  "tp-link": {
    kenya: "Omada access points, PoE switches and the ER605 router for shops, offices and CCTV jobs.",
    nigeria: "Omada managed switches with 24 or 48 ports, indoor and outdoor access points, and fanless PoE for branches.",
    ghana: "Switches from five ports up, and Omada access points for clinics, schools and guest houses.",
    ethiopia: "Desktop, rack and stackable TP-Link switches, with fibre modules matched to the run.",
    tanzania: "Omada controllers, switches and access points for lodges, hotels and schools.",
    uganda: "A main Omada switch for the cabinet, small PoE switches for the edges, and access points for classrooms.",
  },
  grandstream: {
    kenya: "IP PBX units, desk phones and Wi-Fi for offices moving off analogue lines.",
    nigeria: "UCM IP PBX systems and IP phones that connect branches as internal extensions.",
    ghana: "Desk phones, the GWN7604 room access point and Wi-Fi 6 for halls.",
    ethiopia: "GWN switches, access points and IP telephony. Phones and PBX units need INSA clearance before import.",
    tanzania: "GWN Wi-Fi 6 access points, indoor and outdoor, with the PoE switches to power them.",
    uganda: "Phones, a PBX and the PoE switch that powers the desks, on one quotation.",
  },
  "ruijie-reyee": {
    kenya: "Cloud-managed Wi-Fi and PoE switches that an installer can check without visiting the site.",
    ghana: "Reyee access points and camera-friendly PoE switches, managed from a phone.",
    tanzania: "Wall plate and outdoor access points for hotels, with cloud-managed switches and routers.",
    uganda: "A small-office kit of router, access points and switch in one Ruijie Cloud account.",
  },
  "d-link": {
    nigeria: "DGS-1210 PoE switches, stackable models with 10G, and SFP modules for fibre between buildings.",
    ethiopia: "Smart managed and stackable switches, fibre modules and a VPN router for branches.",
  },
}

/** Path of a brand's section on a country page, or null when it is not one of that country's four. */
export const countryRangePath = (brand: string, country: string): string | null =>
  (COUNTRY_BRAND_NOTES as Record<string, Record<string, string>>)[brand]?.[country] ? `/${country}#${brand}` : null
