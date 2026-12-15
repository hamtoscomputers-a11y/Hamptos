import { FileText, PhoneCall } from "lucide-react"
import { Link } from "react-router-dom"
import { useWebsiteBrands } from "@/api/hooks/useProducts"
import { CONTACT } from "@/components/header/navigation"
import { useInViewOnce } from "@/hooks/useInViewOnce"
import { createSlug } from "@/lib/utils"
import { STORE_RANGES, type StoreRange } from "./ranges"
import { readBrands } from "./types"
import { useRangeProducts } from "./useRangeProducts"
import { brandDisplayName, brandPath, displayProductName } from "@/lib/brands"
import { quoteHref } from "@/lib/quote"

/**
 * Amazon's homepage card: a heading, four pictures in a 2x2 grid, and one
 * "see more" link. No borders — the card separates from the canvas by tone
 * alone, which keeps a grid of them quiet.
 */
/** A same-page anchor (`#brands`) or a route. */
const To = ({ href, className, children }: { href: string; className: string; children: React.ReactNode }) =>
  href.startsWith("#") ? (
    <a href={href} className={className}>
      {children}
    </a>
  ) : (
    <Link to={href} className={className}>
      {children}
    </Link>
  )

const Card = ({ title, href, more, children }: { title: string; href: string; more: string; children: React.ReactNode }) => (
  <article className="flex flex-col rounded-xl bg-card p-4 sm:p-5">
    <h3 className="text-[17px] font-semibold leading-snug text-ink">
      <To href={href} className="hover:text-link">
        {title}
      </To>
    </h3>
    <div className="mt-3.5 flex-1">{children}</div>
    <To href={href} className="mt-4 text-[13.5px] font-semibold text-link hover:underline">
      {more}
    </To>
  </article>
)

const Skeleton = () => (
  <ul className="grid grid-cols-2 gap-3">
    {Array.from({ length: 4 }).map((_, index) => (
      <li key={index}>
        <div className="aspect-square animate-pulse rounded-lg bg-fg/[0.05]" />
        <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-fg/[0.05]" />
      </li>
    ))}
  </ul>
)

/** Four of a range's products. */
const RangeCard = ({ range, title, enabled }: { range: StoreRange; title: string; enabled: boolean }) => {
  const { products, isLoading } = useRangeProducts(range, 4, enabled)
  return (
    <Card title={title} href={range.href} more={`Shop all ${range.label.toLowerCase()}`}>
      {!enabled || isLoading ? (
        <Skeleton />
      ) : (
        <ul className="grid grid-cols-2 gap-3">
          {products.map((product) => (
            <li key={product.id}>
              <Link to={`/product/${createSlug(product.name)}`} state={{ productId: product.id }} className="group block" title={displayProductName(product.name)}>
                <span className="block aspect-square overflow-hidden rounded-lg bg-well">
                  {product.image && (
                    <img
                      src={product.image}
                      alt={displayProductName(product.name)}
                      width={150}
                      height={150}
                      loading="lazy"
                      className="h-full w-full object-contain p-2.5 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  )}
                </span>
                <span className="mt-1.5 line-clamp-1 text-[12.5px] text-ink-body group-hover:text-ink">{displayProductName(product.name)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

/** Four ranges as icon tiles — Amazon's "shop by category" quad. */
const RangeQuadCard = ({ labels, title }: { labels: string[]; title: string }) => {
  const ranges = labels.map((label) => STORE_RANGES.find((range) => range.label === label)).filter(Boolean) as StoreRange[]
  return (
    <Card title={title} href="/products" more="Browse all products">
      <ul className="grid grid-cols-2 gap-3">
        {ranges.map(({ label, icon: Icon, href }) => (
          <li key={label}>
            <Link to={href} className="group block">
              <span className="flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br from-brand-700/25 to-raised transition-colors group-hover:from-brand-700/40">
                <Icon size={44} strokeWidth={1.3} className="text-link" aria-hidden />
              </span>
              <span className="mt-1.5 block text-[12.5px] text-ink-body group-hover:text-ink">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  )
}

/** Four brand logos on light plates. */
const BrandsCard = () => {
  const { data, isLoading } = useWebsiteBrands()
  const brands = readBrands(data).filter((brand) => brand.image).slice(0, 4)
  if (!isLoading && brands.length === 0) return null
  return (
    <Card title="Top brands" href="#brands" more="See all brands">
      {isLoading ? (
        <Skeleton />
      ) : (
        <ul className="grid grid-cols-2 gap-3">
          {brands.map((brand) => (
            <li key={brand.id}>
              <Link to={brandPath(brand.id, brand.name)} className="group block">
                <span className="flex aspect-square items-center justify-center rounded-lg bg-well p-4 transition group-hover:ring-2 group-hover:ring-brand-300">
                  <img src={brand.image} alt={`${brandDisplayName(brand.name)} logo`} width={120} height={60} loading="lazy" className="max-h-full w-auto object-contain" />
                </span>
                <span className="mt-1.5 block text-[12.5px] text-ink-body group-hover:text-ink">{brandDisplayName(brand.name)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

/**
 * Where Amazon puts its sign-in card, the trade buyer's first question:
 * how to get one price for a whole list. Opens the quote popup.
 */
const QuoteCard = () => (
  <article className="flex flex-col justify-between gap-5 rounded-xl bg-gradient-to-br from-brand-700/40 via-card to-card p-5">
    <div>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-700/25">
        <FileText size={22} className="text-link" aria-hidden />
      </span>
      <h3 className="mt-4 text-[20px] font-semibold leading-snug text-ink">Buying for a business?</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-body">
        Send the full equipment list and get one quote for the whole order.
      </p>
    </div>
    <div className="space-y-3">
      <Link
        to={quoteHref("homepage")}
        className="flex h-11 items-center justify-center rounded-lg bg-brand-700 text-[15px] font-semibold text-white hover:bg-brand-600"
      >
        Request a quote
      </Link>
      <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 text-[13.5px] text-ink-body hover:text-ink">
        <PhoneCall size={15} aria-hidden />
        Call sales on {CONTACT.phone}
      </a>
    </div>
  </article>
)

/** Swipe row on phones (cards would otherwise stack into a long column); a grid from `sm`. */
const ROW =
  "-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 scrollbar-hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 xl:grid-cols-4 [&>*]:w-[80%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto"

const range = (label: string) => STORE_RANGES.find((item) => item.label === label) as StoreRange

/** First row, straight under the hero. */
export const ShopCardsTop = () => {
  const { ref, inView } = useInViewOnce<HTMLElement>()
  return (
    <section ref={ref} aria-label="Shop by range" className="container mx-auto px-4">
      <div className={ROW}>
        <RangeCard range={range("Switches")} title="Network switches" enabled={inView} />
        <RangeCard range={range("Firewalls")} title="Firewalls and security" enabled={inView} />
        <RangeCard range={range("Wireless")} title="Wi-Fi for every floor" enabled={inView} />
        <QuoteCard />
      </div>
    </section>
  )
}

/** Second row, further down the page. */
export const ShopCardsMore = () => {
  const { ref, inView } = useInViewOnce<HTMLElement>()
  return (
    <section ref={ref} aria-label="More ranges and brands" className="container mx-auto px-4 py-6 md:py-8">
      <div className={ROW}>
        <RangeCard range={range("Routers")} title="Routers and 4G/5G" enabled={inView} />
        <RangeQuadCard title="Server room and voice" labels={["Servers", "Storage", "IP Phones", "Optical Network"]} />
        <BrandsCard />
        <RangeCard range={range("Servers")} title="Rack and tower servers" enabled={inView} />
      </div>
    </section>
  )
}
