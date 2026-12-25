import { quoteHref } from "@/lib/quote"
import { Link } from "react-router-dom"
import Seo, { SITE_URL } from "@/components/Seo"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { DeliveryMap } from "@/components/shop/DeliveryMap"
import { Assurances, PageBanner } from "@/components/shop/PageParts"
import { REYEE_LINKS } from "@/content/ruijieReyeeIndex"
import { BRAND_PAGES } from "@/content/brandPages"
import { brandItems } from "@/content/shopItems"
import { useWebsiteBrands } from "@/api/hooks/useProducts"
import { readBrands } from "@/components/home/storefront/types"
import { BRAND_SLUGS } from "@/lib/brands"
import { CATEGORY_PRODUCTS, CATEGORY_HUBS, hubPath, subPath } from "@/content/categories"
import { REYEE_PRODUCTS, RUIJIE_PATH } from "@/content/ruijieReyee"

export const PARTNERS_META = {
  title: "Networking Distributor in Dubai for UAE & Africa | HamtoS",
  description:
    "Networking equipment in Dubai, wholesale and by project: TP-Link, Ubiquiti, MikroTik, Huawei, D-Link, Grandstream, Ruijie, Hikvision and Dahua.",
}

interface Partner {
  name: string
  /** ERP brand id, where the brand has a store page and listed products. */
  brandId?: number
  /** Static store page for a brand with no ERP products, and its model count. */
  page?: { path: string; count: number }
  lines?: string
  text: string
  /** Category pages to suggest, as "hub/sub" or "hub". */
  links: string[]
}

/**
 * Every brand HamtoS sells. HamtoS confirmed (9 Dec 2026) that it is an
 * authorized partner for all of them. Fanvil is left out: its only listing is
 * a test product.
 */
export const PARTNERS: Partner[] = [
  {
    name: "TP-Link",
    brandId: 26,
    lines: "Omada, Archer, Deco, Tapo, VIGI",
    text: "Omada switches, access points and controllers, Archer and Deco home Wi-Fi, 4G and 5G routers, and Tapo and VIGI cameras.",
    links: ["network-switches/poe-switches", "routers-firewalls/wifi-routers", "smart-home-security/security-cameras"],
  },
  {
    name: "Ubiquiti",
    brandId: 27,
    lines: "UniFi, UISP, EdgeMAX",
    text: "UniFi switches and cloud gateways, EdgeRouter and UISP routers, EdgeSwitch PoE switches and PoE adapters.",
    links: ["network-switches/managed-switches", "routers-firewalls/gateways", "routers-firewalls/routers"],
  },
  {
    name: "MikroTik",
    brandId: 28,
    lines: "Cloud Core Router, Cloud Router Switch, RouterBOARD",
    text: "Cloud Core Routers, Cloud Router Switches and RouterBOARD units for business and service-provider networks.",
    links: ["network-switches/cloud-router-switches", "routers-firewalls/routers"],
  },
  {
    name: "Huawei",
    brandId: 33,
    lines: "CloudEngine, eKitEngine",
    text: "CloudEngine managed and PoE switches, USG6000E firewalls, multi-service gateways and the AC650 wireless controller.",
    links: ["network-switches/managed-switches", "routers-firewalls/firewalls"],
  },
  {
    name: "D-Link",
    brandId: 21,
    lines: "Nuclias, DGS and DES switches",
    text: "Unmanaged, smart and managed switches, surveillance PoE switches, Nuclias gateways, IP PBX systems and VoIP gateways.",
    links: ["network-switches/smart-switches", "network-switches/unmanaged-switches", "ip-telephony"],
  },
  {
    name: "Grandstream",
    brandId: 29,
    lines: "GWN, GCC, UCM",
    text: "GWN managed and unmanaged switches, the GWN7604 Wi-Fi 6 access point and GCC convergence devices. IP phones and PBXs on quotation.",
    links: ["network-switches/managed-switches", "routers-firewalls/gateways"],
  },
  {
    name: "Ruijie",
    lines: "Reyee",
    page: { path: RUIJIE_PATH, count: REYEE_PRODUCTS.length },
    text: "Reyee Wi-Fi 6 and Wi-Fi 7 access points, smart PoE switches for CCTV, cloud-managed routers and wireless bridges, supplied on quotation.",
    links: ["wireless/access-points", "network-switches/poe-switches", "routers-firewalls/routers"],
  },
  {
    name: "Hikvision",
    brandId: 31,
    text: "PoE, smart and unmanaged switches built for IP camera and surveillance installations.",
    links: ["network-switches/poe-switches"],
  },
  {
    name: "Dahua",
    brandId: 30,
    text: "PoE switches for IP camera and surveillance installations.",
    links: ["network-switches/poe-switches"],
  },
]

const categoryLink = (key: string) => {
  const [hubSlug, subSlug] = key.split("/")
  const hub = CATEGORY_HUBS.find((h) => h.slug === hubSlug)
  if (!hub) return null
  const sub = subSlug ? hub.subs.find((s) => s.slug === subSlug) : undefined
  return sub ? { href: subPath(hub, sub), label: sub.name } : { href: hubPath(hub), label: hub.name }
}

/** Same number as the brand page's own listing. */
const productCount = (brandId?: number) => {
  const brand = BRAND_PAGES.find((b) => b.brandId === brandId)
  return brand ? brandItems(brand).length : 0
}

export function partnersJsonLd() {
  const url = `${SITE_URL}/partners`
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: "Our Brand Partners",
      description: PARTNERS_META.description,
      inLanguage: "en",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: PARTNERS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          ...(p.page ? { url: `${SITE_URL}${p.page.path}` } : p.brandId != null ? { url: `${SITE_URL}/brand/${BRAND_SLUGS[String(p.brandId)]}` } : {}),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Partners", item: url },
      ],
    },
  ]
}

/** Up to three product photos for a partner card. */
const partnerPhotos = (p: Partner) =>
  (p.brandId == null ? REYEE_LINKS : CATEGORY_PRODUCTS.filter((x) => x.brandId === p.brandId))
    .flatMap((x) => (x.image ? [x.image] : []))
    .filter((src, i, all) => all.indexOf(src) === i)
    .slice(0, 3)

/** Page body. `logos` maps ERP brand id to logo URL; empty in the prerender. */
export const PartnersBody = ({ logos = {} }: { logos?: Record<string, string> }) => (
  <div className="pb-14">
    <PageBanner
      crumbs={[{ name: "Home", to: "/" }, { name: "Partners" }]}
      title="Networking distributor for the UAE and Africa"
      quote={quoteHref("partners", "Networking equipment")}
      more={{ label: `See ${PARTNERS.length} brands`, href: "#brands" }}
      aside={<DeliveryMap className="-my-4 w-[360px]" />}
    >
      <p>
        HamtoS Computers is an authorized partner of the networking brands below. We supply their switches, routers, firewalls,
        wireless and telephony products from Dubai to customers in the UAE and Africa.
      </p>
      <p>
        Resellers, installers and IT buyers can order in wholesale quantities. Put routers, switches and access points from
        several brands on one list and we will price them together.
      </p>
    </PageBanner>
    <Assurances />

    <section id="brands" aria-labelledby="brands-heading" className="container mx-auto scroll-mt-32 px-4 pt-7">
      <h2 id="brands-heading" className="text-[22px] font-semibold text-ink">
        Brands we supply
      </h2>
      <p className="mt-1 max-w-[72ch] text-[15px] leading-relaxed text-ink-body">
        Open a brand to see every listed product, or request a quotation for models that are not listed yet. Bulk and project
        orders receive volume pricing.
      </p>
      <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {PARTNERS.map((p) => {
          const slug = p.brandId != null ? BRAND_SLUGS[String(p.brandId)] : undefined
          const href = p.page?.path ?? (slug ? `/brand/${slug}` : null)
          const count = p.page?.count ?? productCount(p.brandId)
          const logo = p.brandId != null ? logos[String(p.brandId)] : undefined
          const quote = quoteHref("partners", `${p.name} products`)
          return (
            <li key={p.name} className="flex flex-col overflow-hidden rounded-xl bg-card ring-1 ring-line">
              <div className="grid h-[132px] grid-cols-3 gap-2 bg-white p-4" aria-hidden>
                {partnerPhotos(p).map((src) => (
                  <img key={src} src={src} alt="" width={120} height={100} loading="lazy" className="h-[100px] w-full object-contain" />
                ))}
              </div>
              <div className="flex flex-1 flex-col border-t border-line p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-[19px] font-semibold text-ink">
                      {href ? (
                        <Link to={href} className="hover:text-link">
                          {p.name}
                        </Link>
                      ) : (
                        p.name
                      )}
                    </h3>
                    {p.lines && <p className="mt-0.5 text-[13.5px] text-ink-grey">{p.lines}</p>}
                  </div>
                  {logo && (
                    <span className="flex h-11 w-20 shrink-0 items-center justify-center rounded-lg bg-white px-2 ring-1 ring-line">
                      <img src={logo} alt={`${p.name} logo`} width={70} height={32} loading="lazy" className="max-h-8 w-auto object-contain" />
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-body">{p.text}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
                  {p.links.map((key) => {
                    const link = categoryLink(key)
                    return link ? (
                      <li key={key}>
                        <Link to={link.href} state={{ brand: p.brandId != null ? p.name : "Ruijie Reyee" }} className="inline-flex min-h-[32px] items-center text-link hover:underline">
                          {link.label}
                        </Link>
                      </li>
                    ) : null
                  })}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  {href && (
                    <Link to={href} className="flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-lg bg-brand-700 px-3 text-[14px] font-semibold text-white transition-colors hover:bg-brand-600">
                      See {count} products
                    </Link>
                  )}
                  <Link to={quote} className="flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-lg px-3 text-[14px] font-semibold text-ink ring-1 ring-inset ring-line hover:ring-brand-300">
                    Ask for quotation
                  </Link>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>

    <QuotePanel
      source="partners-panel"
      title="Order several brands on one quotation"
      text="Send your list and we will price it together, with volume pricing on larger quantities."
      points={["Model numbers and quantities, if you have them", "What you need to connect, if you do not", "The country and city we should deliver to"]}
    />
  </div>
)

const PartnersPage = () => {
  const { data } = useWebsiteBrands()
  const logos = Object.fromEntries(readBrands(data).filter((b) => b.image).map((b) => [String(b.id), b.image as string]))
  return (
    <>
      <Seo title={PARTNERS_META.title} description={PARTNERS_META.description} canonical={`${SITE_URL}/partners`} jsonLd={partnersJsonLd()} />
      <PartnersBody logos={logos} />
    </>
  )
}

export default PartnersPage
