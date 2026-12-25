/**
 * Shopping facts read from a product's own name (and, on category pages, its
 * category list): ports, PoE, speed and management. The ERP has no structured
 * fields for these, so nothing is guessed: when the name does not say it, the
 * facet is left out and the card shows no chip for it.
 *
 * Light on purpose: product pages and cards use it from the main bundle.
 */
export type Speed = "10G" | "2.5G" | "Gigabit" | "Fast Ethernet"
export type Management = "Managed" | "Smart" | "Unmanaged"

export interface ProductFacets {
  ports?: number
  poe: boolean
  speed?: Speed
  /** The name mentions 10G, SFP+ or faster ports or uplinks. */
  tenGig: boolean
  management?: Management
}

/** Model numbers that state the access port count, for names that do not spell it out. */
const PORTS_IN_MODEL: RegExp[] = [
  /\bUSW-(?:Pro-Max-|Pro-|Lite-|Enterprise-)?(8|16|24|48)\b/i,
  /\bECS-(24|48)-/i,
  /\bES-(8|16|24|48)-/i,
  /\bUS-(8|16|24|48)-/i,
  /\bS(?:110|220|310|530|5735)S?-(?:L|S)?(8|16|24|48)(?:L?P|T|U|N)/i,
]

export function productFacets(rawName: string, cats: string[] = []): ProductFacets {
  // The ERP mixes in non-breaking hyphens and spaces.
  const name = rawName.replace(/[\u2010-\u2012]/g, "-").replace(/\u00a0/g, " ")
  const isSwitch = /switch/i.test(name) || cats.some((c) => c.startsWith("network-switches/"))

  const spelled = name.match(/\b(\d{1,2})[- ]ports?\b/i)
  const inModel = PORTS_IN_MODEL.map((re) => name.match(re)?.[1]).find(Boolean)
  const count = Number(spelled?.[1] ?? inModel ?? 0)
  const ports = count >= 2 ? count : undefined

  const tenGig = /\b(?:10|25|40|100)\s?G(?:E|b|bps|BASE)?\b|SFP\+|10GBASE|10GE/i.test(name)
  let speed: Speed | undefined
  // "4×2.5GE SFP" and "2x2.5GBASE-T Combo" are uplinks, not the access ports.
  const access = name.replace(/(?:\d+\s?[x×]\s?)?2\.5\s?G(?:E|BASE-T)?\s?(?:SFP|PoE|Combo)/gi, "")
  if (/2\.5\s?G/i.test(access)) speed = "2.5G"
  else if (/gigabit|10\/100\/1000|1000BASE|GbE/i.test(name) && !/^.*10\/100\s?Mbps/i.test(name)) speed = "Gigabit"
  else if (/fast ethernet|10\/100\s?(?:Mbps|Base)/i.test(name)) speed = "Fast Ethernet"
  else if (/ports?\s(?:10G|10GE)\b/i.test(name)) speed = "10G"

  let management: Management | undefined
  // The "managed" category is broad, so only the name counts as proof there.
  if (/unmanaged/i.test(name) || cats.includes("network-switches/unmanaged-switches")) management = "Unmanaged"
  else if (/smart|easy managed/i.test(name) || cats.includes("network-switches/smart-switches")) management = "Smart"
  else if (/managed/i.test(name)) management = "Managed"

  return { ports, poe: /poe/i.test(name) || cats.includes("network-switches/poe-switches"), speed, tenGig, management: isSwitch ? management : undefined }
}

/** Up to `limit` short chips for a product card, most useful first. */
export function facetChips(f: ProductFacets, limit = 3): string[] {
  return [f.ports ? `${f.ports} ports` : "", f.poe ? "PoE" : "", f.speed ?? "", f.management ?? ""].filter(Boolean).slice(0, limit)
}

export const PORT_RANGES = [
  { key: "p8", label: "Up to 8 ports", test: (n: number) => n <= 8 },
  { key: "p18", label: "9 to 18 ports", test: (n: number) => n > 8 && n <= 18 },
  { key: "p30", label: "20 to 30 ports", test: (n: number) => n > 18 && n <= 30 },
  { key: "p48", label: "48 ports and more", test: (n: number) => n > 30 },
] as const
