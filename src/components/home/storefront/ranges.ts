import { Cable, HardDrive, Network, Phone, Router, Server, ShieldCheck, Wifi, type LucideIcon } from "lucide-react"
import { toSearchHref } from "@/components/header/navigation"
import { isFirewall, isRouter, isSwitch } from "../productRanges"

export interface StoreRange {
  label: string
  icon: LucideIcon
  /** Catalogue search term the range resolves to. */
  term: string
  href: string
  /**
   * Keeps a product in the range by its name, where the catalogue's own words
   * are known to mislead (see productRanges). Ranges without one take the
   * search results as they come.
   */
  match?: (name: string) => boolean
  /** Words that pick out the ERP categories belonging to this range. */
  categoryKeywords: RegExp
}

const range = (
  label: string,
  icon: LucideIcon,
  term: string,
  categoryKeywords: RegExp,
  match?: (name: string) => boolean,
  hub?: string,
): StoreRange => ({ label, icon, term, href: hub ?? toSearchHref(term), categoryKeywords, match })

/**
 * The product ranges the storefront leads with — header mega menu, homepage
 * rail and category tiles all read this one list.
 *
 * Curated groupings, not ERP categories: the ERP files nearly the whole
 * catalogue under `Networking`, so a category link lands on an empty listing.
 * Ranges with a category hub page (/category/...) link there; the rest
 * resolve through the product search. Products still come from the search.
 * Singular stems are searched where they are known to match far more of the
 * catalogue than the plural ("switch" ~380 products, "Switches" 8); the rest
 * reuse the exact labels the header nav already sent to search.
 */
export const STORE_RANGES: StoreRange[] = [
  range("Switches", Network, "switch", /switch/i, isSwitch, "/category/network-switches"),
  range("Routers", Router, "router", /router|4g|5g|lte/i, isRouter, "/category/routers-firewalls/routers"),
  range("Firewalls", ShieldCheck, "firewall", /firewall|security|utm/i, isFirewall, "/category/routers-firewalls/firewalls"),
  range("Wireless", Wifi, "wireless", /wireless|wi-?fi|access point/i, undefined, "/category/wireless"),
  range("Servers", Server, "server", /server/i),
  range("Storage", HardDrive, "Storages", /storage|nas|san|disk/i),
  range("IP Phones", Phone, "IP Phones", /phone|voip|telephon/i, undefined, "/category/ip-telephony"),
  range("Optical Network", Cable, "Optical Network", /optic|fib|sfp|transceiver/i),
]

/**
 * Query arguments for a range's products. Kept identical to the homepage
 * best-seller tabs (`q`, 12 rows, first page) so the menu, the tiles and the
 * tabs share one react-query cache entry per range instead of each asking the
 * shared-hosting backend again.
 */
export const rangeSearchParams = (term: string) => ({ q: term, limit: 12, start: 1 })
