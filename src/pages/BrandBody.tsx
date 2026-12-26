import { Fragment, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, FileText, PhoneCall } from "lucide-react"
import { SITE_URL } from "@/components/Seo"
import { CONTACT } from "@/components/header/navigation"
import { PriceNoteCard } from "@/components/PriceNoteBlock"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { DeliveryMap } from "@/components/shop/DeliveryMap"
import { Assurances, CategoryTile, FaqList, PageBanner, PhotoTrio } from "@/components/shop/PageParts"
import { TypeSection } from "@/components/shop/TypeSection"
import { BRAND_COUNTRIES, BRAND_PAGES, brandCountryNotes, brandFaqs, brandShopPath, type BrandPage } from "@/content/brandPages"
import { brandItems, brandSection, type ListItem } from "@/content/shopItems"
import { quoteHref as buildQuoteHref } from "@/lib/quote"

/** One row on a wide screen where the count allows it. */
const TILE_COLUMNS: Record<number, string> = { 2: "sm:!grid-cols-2", 3: "", 5: "lg:grid-cols-5" }

const quoteHref = (brand: BrandPage) => buildQuoteHref("brand-page", `${brand.name} products`)

/** Structured data: CollectionPage about the brand, its product list, and breadcrumbs. */
export function brandJsonLd(brand: BrandPage) {
  const url = `${SITE_URL}/brand/${brand.slug}`
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: brand.metaTitle,
      description: brand.metaDescription,
      inLanguage: "en",
      about: { "@type": "Brand", name: brand.name },
      isPartOf: { "@type": "WebSite", name: "Hamtos Computers", url: SITE_URL },
      // The product list is on /brand/<slug>/products; this page introduces the categories.
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: brand.details.sections.length,
        itemListElement: brand.details.sections.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${url}#${c.id}`,
          name: c.title,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Brands", item: `${SITE_URL}/partners` },
        { "@type": "ListItem", position: 3, name: brand.name, item: url },
      ],
    },
  ]
}

/** A build-time check on brandSections.ts: pictured products exist and no product is left out of every category. */
function checkSections(brand: BrandPage, items: ListItem[], sections: ReturnType<typeof brandSection>[]) {
  for (const { section, items: own } of sections)
    for (const href of section.picks) if (!own.some((i) => i.href === href && i.image)) throw new Error(`brandSections.ts: ${href} is not in ${brand.slug}#${section.id}, or has no photo`)
  const lost = items.filter((i) => !sections.some((s) => s.items.includes(i)))
  if (lost.length) throw new Error(`brandSections.ts: no ${brand.slug} section shows ${lost.map((i) => i.href).join(", ")}`)
}

/** The brand's logo over two product photos. */
const BannerPhotos = ({ brand, photos }: { brand: BrandPage; photos: string[] }) =>
  !brand.logo ? (
    <PhotoTrio photos={photos} />
  ) : (
    <div className="grid w-[380px] grid-cols-2 gap-3" aria-hidden>
      <span className="col-span-2 flex h-[150px] items-center justify-center rounded-xl bg-white p-6">
        <img src={brand.logo.src} alt="" width={brand.logo.width} height={brand.logo.height} className="max-h-full w-auto max-w-[240px] object-contain" />
      </span>
      {photos.slice(0, 2).map((src) => (
        <span key={src} className="flex h-[110px] items-center justify-center rounded-xl bg-white p-2">
          <img src={src} alt="" width={170} height={94} className="h-full w-full object-contain" />
        </span>
      ))}
    </div>
  )

const BAND_BUTTON = "inline-flex h-12 items-center gap-2 rounded-lg px-5 text-[15px] font-semibold transition-colors"

/** Navy strip with one thing to do next. */
const Band = ({ title, text, children }: { title: string; text: string; children: ReactNode }) => (
  <section aria-label={title} className="brand-surface">
    <div className="container mx-auto flex flex-col gap-6 px-4 py-9 md:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
      <div>
        <h2 className="text-[24px] font-semibold leading-tight text-white md:text-[28px]">{title}</h2>
        <p className="mt-2 max-w-[64ch] text-[15.5px] leading-[1.65] text-white/85">{text}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
    </div>
  </section>
)

/**
 * The brand page: who the maker is, then its categories with buying advice,
 * then a way to all its products. No product list here (Ikshama, 26 Dec 2026);
 * that is BrandShopPage. Plain markup without browser-only APIs, so the
 * prerender gives the same HTML.
 */
export const BrandBody = ({ brand }: { brand: BrandPage }) => {
  const items = brandItems(brand)
  const { lines, help, sections } = brand.details
  const groups = sections.map((s) => brandSection(items, s))
  if (import.meta.env.SSR) checkSections(brand, items, groups)
  const photo = (href: string) => items.find((i) => i.href === href)
  const shop = brandShopPath(brand)
  const shopAll = `Shop all ${items.length} products`
  // After the second category, or the first when there are only two.
  const helpAfter = Math.min(1, groups.length - 2)

  return (
    <div className="pb-14">
      <PageBanner
        crumbs={[{ name: "Home", to: "/" }, { name: "Brands", to: "/partners" }, { name: brand.name }]}
        title={`${brand.name} ${brand.noun}`}
        quote={quoteHref(brand)}
        more={{ label: shopAll, href: shop }}
        moreFirst
        aside={<BannerPhotos brand={brand} photos={groups.flatMap((g) => photo(g.section.picks[0])?.image ?? [])} />}
      >
        <p>{brand.intro[0]}</p>
        <p>
          <strong className="font-semibold text-white">HamtoS Computers is an authorized {brand.name} partner and seller.</strong> Bulk
          and project orders get discounted pricing.
        </p>
      </PageBanner>
      <Assurances />

      <section aria-labelledby="about-brand" className="container mx-auto grid gap-x-16 gap-y-8 px-4 py-9 md:py-12 lg:grid-cols-2">
        <div>
          {brand.logo && (
            <span className="mb-5 flex h-20 w-44 items-center justify-center rounded-xl bg-white p-3 ring-1 ring-line lg:hidden">
              <img src={brand.logo.src} alt={`${brand.name} logo`} width={brand.logo.width} height={brand.logo.height} loading="lazy" className="max-h-full w-auto object-contain" />
            </span>
          )}
          <h2 id="about-brand" className="text-[24px] font-semibold leading-tight text-ink md:text-[30px]">
            {brand.name} at HamtoS
          </h2>
          {brand.intro.slice(1).map((p) => (
            <p key={p.slice(0, 32)} className="mt-3 max-w-[62ch] text-[15.5px] leading-[1.7] text-ink-body">
              {p}
            </p>
          ))}
        </div>
        <div>
          <h3 className="text-[17px] font-semibold text-ink">Product lines and what they are for</h3>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {lines.map(([name, text]) => (
              <div key={name} className="py-3 text-[15px] leading-[1.6] sm:grid sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-5">
                <dt className="font-semibold text-ink">{name}</dt>
                <dd className="text-ink-body">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="brand-categories" className="container mx-auto px-4 pb-10 md:pb-14">
        <h2 id="brand-categories" className="text-[22px] font-semibold leading-tight text-ink">
          {brand.name} categories
        </h2>
        <ul className={`mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 ${TILE_COLUMNS[groups.length] ?? "lg:grid-cols-4"}`}>
          {groups.map(({ section, items: own }) => (
            <li key={section.id}>
              <CategoryTile href={`#${section.id}`} image={photo(section.picks[0])?.image} name={section.short} count={own.length} />
            </li>
          ))}
        </ul>
      </section>

      {groups.map(({ section, items: own, types }, i) => (
        <Fragment key={section.id}>
          <TypeSection
            id={section.id}
            title={section.title}
            text={section.text}
            checks={section.checks}
            photos={section.picks.flatMap((href) => photo(href) ?? [])}
            flip={i % 2 === 1}
            button={{ label: `See all ${own.length} products`, to: `${shop}#${section.id}` }}
            quote={buildQuoteHref("brand-page", `${brand.name} ${section.short}`)}
            more={
              types.length > 1
                ? types.map((t) => ({ label: `${t.name} (${t.count})`, to: t.href, state: { brand: brand.name } }))
                : types.map((t) => ({ label: `${t.name} from every brand`, to: t.href }))
            }
          />
          {i === helpAfter && (
            <Band title={help.title} text={help.text}>
              <Link to={quoteHref(brand)} className={`${BAND_BUTTON} bg-white text-[#004672] hover:bg-white/90`}>
                <FileText size={17} aria-hidden />
                Ask for quotation
              </Link>
              <a href={CONTACT.phoneHref} className={`${BAND_BUTTON} text-white ring-1 ring-inset ring-white/45 hover:bg-white/10`}>
                <PhoneCall size={17} aria-hidden />
                Call us
              </a>
            </Band>
          )}
        </Fragment>
      ))}

      <Band title={`See every ${brand.name} product`} text={`${items.length} models in one list. Filter by type, ports or PoE, open a model for its details, or add several to one quote request.`}>
        <Link to={shop} className={`${BAND_BUTTON} bg-white text-[#004672] hover:bg-white/90`}>
          {shopAll}
          <ArrowRight size={18} aria-hidden />
        </Link>
      </Band>

      {brand.priceNote && (
        <div className="container mx-auto px-4 pt-12">
          <PriceNoteCard note={brand.priceNote} />
        </div>
      )}

      <section aria-labelledby="buy-in-africa" className="container mx-auto px-4 pt-12">
        <div className="grid overflow-hidden rounded-2xl bg-card ring-1 ring-line lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="brand-surface flex flex-col px-5 py-7 md:px-8">
            <h2 id="buy-in-africa" className="text-[22px] font-semibold leading-snug text-white">
              Buy {brand.name} in {BRAND_COUNTRIES}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              HamtoS delivers {brand.name} products from Dubai to six African markets in 2–6 business days.
            </p>
            <DeliveryMap className="mx-auto mt-4 w-full max-w-[400px]" />
          </div>
          <ul className="grid sm:grid-cols-2">
            {brandCountryNotes(brand).map((n) => (
              <li key={n.href} className="flex flex-col border-t border-line px-5 py-5 sm:odd:border-r md:px-6">
                <h3 className="text-[16px] font-semibold text-ink">{n.heading}</h3>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-ink-body">{n.text}</p>
                <Link to={n.href} className="mt-auto pt-2.5 text-[14px] font-medium text-link hover:underline">
                  {n.link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="brand-faq" className="container mx-auto px-4 pt-12">
        <h2 id="brand-faq" className="mb-3 text-[20px] font-semibold text-ink">
          Buying {brand.name} from HamtoS
        </h2>
        <FaqList items={brandFaqs(brand)} />
      </section>

      <QuotePanel
        source="brand-panel"
        title={`Get a price on ${brand.name}`}
        text={`Send your list for one quotation with bulk pricing. ${brand.name} models not listed here can be supplied on request.`}
        points={["Model numbers and quantities, if you have them", "What you need to connect, if you do not", "The country and city we should deliver to"]}
      />

      <section aria-labelledby="other-brands" className="container mx-auto px-4 pt-10">
        <h2 id="other-brands" className="text-[20px] font-semibold text-ink">
          Other brands we sell
        </h2>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BRAND_PAGES.filter((b) => b.slug !== brand.slug).map((b) => (
            <li key={b.slug}>
              <Link to={`/brand/${b.slug}`} className="group flex h-full items-center gap-3 rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300">
                <span className="hidden h-14 w-16 shrink-0 items-center justify-center rounded-lg bg-white p-1 sm:flex">
                  <img src={b.logo?.src ?? brandItems(b).find((p) => p.image)?.image} alt="" width={64} height={48} loading="lazy" className="h-full w-full object-contain" />
                </span>
                <span className="text-[15px] font-semibold text-ink group-hover:text-link">{b.name}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link to="/partners" className="flex h-full min-h-[56px] items-center rounded-xl bg-card p-3 text-[15px] font-semibold text-ink ring-1 ring-line transition hover:text-link hover:ring-brand-300">
              All brand partners
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
