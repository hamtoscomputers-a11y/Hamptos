import { Cable, HardDrive, Network, Phone, Router, Server, ShieldCheck, Wifi, type LucideIcon } from "lucide-react"
import { toSearchHref } from "@/components/header/navigation"

export interface StoreRange {
  label: string
  icon: LucideIcon
  href: string
}

/**
 * The product ranges the storefront homepage leads with.
 *
 * Curated groupings, not ERP categories — the ERP files nearly the whole
 * catalogue under `Networking`, so a category link lands on an empty listing.
 * Each range resolves through the product search, as the header nav does.
 *
 * Where a singular stem is known to match far more of the catalogue than the
 * plural ("switch" finds ~380 products, "Switches" 8 — see BestSellingSection)
 * the stem is searched. The rest reuse the exact labels the header nav and the
 * old category mosaic already sent to search, so no new search term is
 * introduced untested.
 */
export const STORE_RANGES: StoreRange[] = [
  { label: "Switches", icon: Network, href: toSearchHref("switch") },
  { label: "Routers", icon: Router, href: toSearchHref("router") },
  { label: "Firewalls", icon: ShieldCheck, href: toSearchHref("firewall") },
  { label: "Wireless", icon: Wifi, href: toSearchHref("wireless") },
  { label: "Servers", icon: Server, href: toSearchHref("server") },
  { label: "Storage", icon: HardDrive, href: toSearchHref("Storages") },
  { label: "IP Phones", icon: Phone, href: toSearchHref("IP Phones") },
  { label: "Optical Network", icon: Cable, href: toSearchHref("Optical Network") },
]
