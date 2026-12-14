import { Link } from "react-router-dom"
import Seo, { SITE_URL } from "@/components/Seo"
import { useWebsiteBrands } from "@/api/hooks/useProducts"
import { readBrands } from "@/components/home/storefront/types"
import { BRAND_SLUGS } from "@/lib/brands"
import { CATEGORY_PRODUCTS, CATEGORY_HUBS, hubPath, subPath } from "@/content/categories"
import { REYEE_PRODUCTS, RUIJIE_PATH } from "@/content/ruijieReyee"

export const PARTNERS_META = {
  title: "Our Brand Partners | HamtoS Computers",
  description:
    "HamtoS Computers is an authorized partner of TP-Link, Omada, Ubiquiti UniFi, MikroTik, Huawei, D-Link, Grandstream, Ruijie, Hikvision and Dahua.",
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
    lines: "Omada, JetStream, Easy Smart",
    text: "Unmanaged, smart and Omada managed switches, PoE switches, the Omada OC400 hardware controller and PoE injectors.",
    links: ["network-switches/poe-switches", "network-switches/managed-switches", "wireless/controllers"],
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

const productCount = (brandId?: number) => (brandId == null ? 0 : CATEGORY_PRODUCTS.filter((p) => p.brandId === brandId).length)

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

/** Page body. `logos` maps ERP brand id to logo URL; empty in the prerender. */
export const PartnersBody = ({ logos = {} }: { logos?: Record<string, string> }) => (
  <div className="pb-10">
    <section className="container mx-auto px-4 pt-6 md:pt-8">
      <nav aria-label="Breadcrumb" className="text-[13px] text-ink-grey">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>{" "}
        &rsaquo; <span className="text-ink-body">Partners</span>
      </nav>
      <h1 className="mt-3 text-[26px] font-bold leading-tight text-ink md:text-[32px]">Our Brand Partners</h1>
      <div className="mt-2 max-w-[80ch] text-[15px] leading-[1.7] text-ink-body">
        <p>
          HamtoS Computers is an authorized partner of the networking brands below. We supply their switches, routers, firewalls,
          wireless and telephony products from Dubai to customers in the UAE and Africa.
        </p>
        <p className="mt-2">
          Open a brand to see every listed product, or request a quotation for models that are not listed yet. Bulk and project
          orders receive volume pricing.
        </p>
      </div>
    </section>

    <section aria-label="Brand partners" className="container mx-auto px-4 pt-6">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PARTNERS.map((p) => {
          const slug = p.brandId != null ? BRAND_SLUGS[String(p.brandId)] : undefined
          const href = p.page?.path ?? (slug ? `/brand/${slug}` : null)
          const count = p.page?.count ?? productCount(p.brandId)
          const logo = p.brandId != null ? logos[String(p.brandId)] : undefined
          return (
            <li key={p.name} className="flex flex-col rounded-2xl bg-card p-5 ring-1 ring-line">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-24 shrink-0 items-center justify-center rounded-lg bg-white px-2 ring-1 ring-line">
                  {logo ? (
                    <img src={logo} alt={`${p.name} logo`} width={88} height={40} loading="lazy" className="max-h-10 w-auto object-contain" />
                  ) : (
                    <span className="text-[13px] font-bold text-gray-800">{p.name}</span>
                  )}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[18px] font-semibold text-ink">
                    {href ? (
                      <Link to={href} className="hover:underline">
                        {p.name}
                      </Link>
                    ) : (
                      p.name
                    )}
                  </h2>
                  <p className="text-[12.5px] font-medium text-link">Authorized partner</p>
                </div>
              </div>
              {p.lines && <p className="mt-3 text-[13px] text-ink-grey">{p.lines}</p>}
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink-body">{p.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.links.map((key) => {
                  const link = categoryLink(key)
                  return link ? (
                    <li key={key}>
                      <Link to={link.href} className="inline-flex h-7 items-center rounded-full px-3 text-[12.5px] text-ink-body ring-1 ring-line hover:text-ink hover:ring-brand-300">
                        {link.label}
                      </Link>
                    </li>
                  ) : null
                })}
              </ul>
              <div className="mt-auto pt-4 text-[14px] font-semibold">
                {href ? (
                  <Link to={href} className="text-link hover:underline">
                    Shop {p.name} ({count} products)
                  </Link>
                ) : (
                  <Link to={`/get-quote?source=partners&productName=${encodeURIComponent(`${p.name} products`)}`} className="text-link hover:underline">
                    Request a {p.name} quotation
                  </Link>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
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
