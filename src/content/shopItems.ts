import {
  CATEGORY_HUBS,
  CATEGORY_PRODUCTS,
  brandNameOf,
  productsInHub,
  productsInSub,
  type CategoryHub,
  type CategoryProduct,
  type SubCategory,
} from "@/content/categories"
import { brandProducts, type BrandPage } from "@/content/brandPages"
import type { BrandSection } from "@/content/brandSections"
import { REYEE_LINKS, reyeeLinksInHub, reyeeLinksInSub, type ReyeeLink } from "@/content/ruijieReyeeIndex"
import { MODEL_LINKS } from "@/content/modelIndex"
import { MODEL_BRANDS, modelPath } from "@/content/models/types"
import { productFacets, type ProductFacets } from "@/lib/productFacets"
import type { ShopCardProduct } from "@/components/ShopCard"

/** One row of a product listing, whichever source it comes from. */
export interface ListItem extends ShopCardProduct {
  brand: string
  facets: ProductFacets
  /** "hub/sub" categories the product is filed under. */
  cats?: string[]
  /** Product types, for listings that offer them as a filter (brand pages, category hubs). */
  types?: string[]
}

const erpItem = (p: CategoryProduct) => ({
  id: p.id,
  name: p.name,
  href: `/product/${p.slug}`,
  image: p.image,
  brand: brandNameOf(p.brandId),
  cats: p.cats,
})

const modelItem = (m: (typeof MODEL_LINKS)[number], hubSlug: string) => ({
  name: m.name,
  href: modelPath(m),
  image: `/images/models/${m.brand}/${m.slug}.webp`,
  brand: MODEL_BRANDS[m.brand].name,
  cats: m.subs.length ? m.subs.map((x) => `${hubSlug}/${x}`) : [hubSlug],
})

const reyeeItem = (m: ReyeeLink, hubSlug: string) => ({
  name: m.name,
  href: `/brand/ruijie-reyee/${m.slug}`,
  image: m.image,
  brand: "Ruijie Reyee",
  cats: m.subs?.length ? m.subs.map((x) => `${hubSlug}/${x}`) : [hubSlug],
})

const withFacets = <T extends { name: string; cats: string[] }>(i: T) => ({ ...i, facets: productFacets(i.name, i.cats) })

const TYPE_NAMES = new Map<string, string>(CATEGORY_HUBS.flatMap((h) => h.subs.map((x) => [`${h.slug}/${x.slug}`, x.name] as const)))
const typesOf = (cats: string[]) => cats.map((c) => TYPE_NAMES.get(c)).filter((x): x is string => Boolean(x))

/**
 * Everything the page lists: the ERP products first, then the models HamtoS
 * supplies on quotation that live on static pages (Omada, UniFi, D-Link,
 * Grandstream and Ruijie Reyee), brands taking turns so that the longest range
 * does not fill the first screens. A buyer has no reason to see two lists.
 */
export function categoryItems(hub: CategoryHub, sub: SubCategory | null): ListItem[] {
  const erp = (sub ? productsInSub(hub, sub) : productsInHub(hub)).map(erpItem)
  const models = MODEL_LINKS.filter((m) => (m.hub === hub.name || m.hub === hub.h1) && (!sub || m.subs.includes(sub.slug))).map((m) =>
    modelItem(m, hub.slug),
  )
  const reyee = (sub ? reyeeLinksInSub(sub.slug, hub.name, hub.h1) : reyeeLinksInHub(hub.name, hub.h1)).map((m) =>
    reyeeItem(m, hub.slug),
  )
  const quoted = [...models, ...reyee]
  const brands = [...new Set(quoted.map((m) => m.brand))]
  const items = [...erp, ...takeTurns(brands.map((b) => quoted.filter((m) => m.brand === b)))].map(withFacets)
  // A whole hub can be narrowed by type; a single type has nothing to choose.
  return sub ? items : items.map((i) => ({ ...i, types: typesOf(i.cats) }))
}

/** A brand's ERP products (newest first), then its models on static pages, each with its product types. */
export function brandItems(brand: BrandPage): ListItem[] {
  const models = [
    ...MODEL_LINKS.filter((m) => m.brand === brand.slug).map((m) => modelItem(m, hubSlugOf(m.hub))),
    ...(brand.slug === "ruijie-reyee" ? REYEE_LINKS.map((m) => reyeeItem(m, hubSlugOf(m.hub))) : []),
  ]
  return [...brandProducts(brand).map(erpItem), ...models].map((i) => ({
    ...withFacets(i),
    brand: brand.name,
    types: typesOf(i.cats),
  }))
}

/** One category section of a brand page: its products and the category pages they are on. */
export function brandSection(items: ListItem[], section: BrandSection) {
  const under = (i: ListItem, list: string[] = []) => list.some((c) => i.cats?.some((own) => own === c || own.startsWith(`${c}/`)))
  const own = items.filter((i) => under(i, section.cats) && !under(i, section.except))
  const types = CATEGORY_HUBS.flatMap((h) =>
    h.subs.map((x) => {
      const cat = `${h.slug}/${x.slug}`
      return { name: x.name, href: `/category/${cat}`, count: own.filter((i) => i.cats?.includes(cat)).length }
    }),
  )
    .filter((t) => t.count)
    .sort((a, b) => b.count - a.count)
  return { section, items: own, types }
}

/** Listed products by slug, in the order asked for; unknown slugs are left out. */
export const itemsBySlug = (slugs: string[]) =>
  slugs.flatMap((slug) => CATEGORY_PRODUCTS.filter((p) => p.slug === slug).slice(0, 1).map(erpItem))

/** First product photo of a category path ("/category/hub" or "/category/hub/sub"). */
export function coverFor(href: string): string | undefined {
  const [, hubSlug, subSlug] = href.split("/").filter(Boolean)
  const hub = CATEGORY_HUBS.find((h) => h.slug === hubSlug)
  if (!hub) return undefined
  return categoryItems(hub, hub.subs.find((x) => x.slug === subSlug) ?? null).find((p) => p.image)?.image
}

/** Every listed product of one "hub/sub" category, or of a whole "hub". */
export function itemsInCategory(cat: string): ListItem[] {
  const [hubSlug, subSlug] = cat.split("/")
  const hub = CATEGORY_HUBS.find((h) => h.slug === hubSlug)
  const sub = hub?.subs.find((x) => x.slug === subSlug)
  if (!hub || (subSlug && !sub)) throw new Error(`Unknown category: ${cat}`)
  return categoryItems(hub, sub ?? null)
}

const byHref = (items: ListItem[]) => [...new Map(items.map((i) => [i.href, i])).values()]

/** Takes one from each group in turn, so a list never opens with twenty of the same kind. */
const takeTurns = <T>(groups: T[][]) =>
  Array.from({ length: Math.max(0, ...groups.map((g) => g.length)) }, (_, n) => groups.flatMap((g) => g.slice(n, n + 1))).flat()

/** The products of several categories, brands taking turns in the order given. */
export function mixedItems(cats: string[], brands: string[]): ListItem[] {
  const items = byHref(cats.flatMap(itemsInCategory))
  const rank = (b: string) => (brands.includes(b) ? brands.indexOf(b) : brands.length)
  const names = [...new Set(items.map((i) => i.brand))].sort((a, b) => rank(a) - rank(b))
  return takeTurns(names.map((n) => items.filter((i) => i.brand === n)))
}

/** Order the brands take their turn in on the homepage; any other brand follows. */
const HOME_BRANDS = ["Huawei", "TP-Link", "Ubiquiti", "Grandstream", "D-Link", "Ruijie Reyee", "MikroTik", "Hikvision", "Dahua"]

/**
 * A homepage row: neighbours differ in brand and, where a brand has several of
 * the categories, in type too. Each brand starts at another category, so the
 * row does not open with one PoE switch from every maker.
 */
export function homeItems(cats: string[]): ListItem[] {
  const byCat = cats.map(itemsInCategory)
  const rank = (b: string) => (HOME_BRANDS.includes(b) ? HOME_BRANDS.indexOf(b) : HOME_BRANDS.length)
  const brands = [...new Set(byCat.flat().map((i) => i.brand))].sort((a, b) => rank(a) - rank(b))
  return byHref(
    takeTurns(
      brands.map((brand, n) => {
        const own = byCat.map((items) => items.filter((i) => i.brand === brand)).filter((g) => g.length)
        const start = n % own.length
        return byHref(takeTurns([...own.slice(start), ...own.slice(0, start)]))
      }),
    ),
  )
}

/**
 * The homepage's long list: a turn for each row, starting after the products
 * its row already shows. Every row starts at another brand, so neighbours
 * differ in both brand and type.
 */
export const homeMix = (rows: string[][], shown: number): ListItem[] =>
  byHref(
    takeTurns(
      rows.map((cats, n) => {
        const items = homeItems(cats)
        const start = items.length > shown ? shown + n : n
        return [...items.slice(start), ...items.slice(0, start)]
      }),
    ),
  )

/** One list out of several: the featured products first, then a turn for each group. */
export const mergeItems = (featured: string[], groups: ListItem[][]) => {
  const all = byHref(takeTurns(groups))
  return byHref([...featured.flatMap((href) => all.filter((i) => i.href === href)), ...all])
}

let hrefs: Map<string, ShopCardProduct> | undefined
/** Any listed product or model by its path. */
export const itemByHref = (href: string): ShopCardProduct | undefined =>
  (hrefs ??= new Map(
    [
      ...CATEGORY_PRODUCTS.map(erpItem),
      ...MODEL_LINKS.map((m) => modelItem(m, hubSlugOf(m.hub))),
      ...REYEE_LINKS.map((m) => reyeeItem(m, hubSlugOf(m.hub))),
    ].map((i) => [i.href, i]),
  )).get(href)

const hubSlugOf = (name: string) => CATEGORY_HUBS.find((h) => h.name === name || h.h1 === name)?.slug ?? ""

/** Every model on a static page, with the text a search looks through. */
let searchable: { item: ShopCardProduct; sku: string; text: string }[] | undefined
const searchableModels = () =>
  (searchable ??= [
    ...MODEL_LINKS.map((m) => ({ item: modelItem(m, hubSlugOf(m.hub)), sku: m.sku, extra: m.group })),
    ...REYEE_LINKS.map((m) => ({ item: reyeeItem(m, hubSlugOf(m.hub)), sku: m.slug, extra: "" })),
  ].map(({ item, sku, extra }) => {
    const text = [item.name, sku, extra, item.brand, ...typesOf(item.cats)].join(" ").toLowerCase()
    // "wifi", "wi-fi" and "tlsg105" should all find their model.
    return { item, sku: plain(sku), text: `${text} ${text.replace(/[-+().]/g, "")}` }
  }))

const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "")

/**
 * Models on static pages that match a site search, which only covers the ERP
 * products otherwise. Every word has to match; an exact model number comes
 * first. No query returns them all, and `brand` narrows the list.
 */
export function findModels(query: string, brand?: string): ShopCardProduct[] {
  // "routers" also finds "router".
  const words = query.toLowerCase().split(/[\s,/]+/).filter(Boolean).map((w) => (w.length > 4 ? w.replace(/s$/, "") : w))
  const model = plain(query)
  const rank = (sku: string) => (!model ? 0 : sku === model || model.endsWith(sku) ? 0 : sku.startsWith(model) ? 1 : 2)
  return searchableModels()
    .filter((m) => (!brand || m.item.brand === brand) && words.every((w) => m.text.includes(w)))
    .sort((a, b) => rank(a.sku) - rank(b.sku))
    .map((m) => m.item)
}
