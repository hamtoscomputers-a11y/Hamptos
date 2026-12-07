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
): StoreRange => ({ label, icon, term, href: toSearchHref(term), categoryKeywords, match })

/**
 * The product ranges the storefront leads with — header mega menu, homepage
 * rail and category tiles all read this one list.
 *
 * Curated groupings, not ERP categories: the ERP files nearly the whole
 * catalogue under `Networking`, so a category link lands on an empty listing.
 * Each range resolves through the product search, as the header nav does.
 * Singular stems are searched where they are known to match far more of the
 * catalogue than the plural ("switch" ~380 products, "Switches" 8); the rest
 * reuse the exact labels the header nav already sent to search.
 */
export const STORE_RANGES: StoreRange[] = [
  range("Switches", Network, "switch", /switch/i, isSwitch),
  range("Routers", Router, "router", /router|4g|5g|lte/i, isRouter),
  range("Firewalls", ShieldCheck, "firewall", /firewall|security|utm/i, isFirewall),
  range("Wireless", Wifi, "wireless", /wireless|wi-?fi|access point/i),
  range("Servers", Server, "server", /server/i),
  range("Storage", HardDrive, "Storages", /storage|nas|san|disk/i),
  range("IP Phones", Phone, "IP Phones", /phone|voip|telephon/i),
  range("Optical Network", Cable, "Optical Network", /optic|fib|sfp|transceiver/i),
]

/**
 * Query arguments for a range's products. Kept identical to the homepage
 * best-seller tabs (`q`, 12 rows, first page) so the menu, the tiles and the
 * tabs share one react-query cache entry per range instead of each asking the
 * shared-hosting backend again.
 */
export const rangeSearchParams = (term: string) => ({ q: term, limit: 12, start: 1 })
