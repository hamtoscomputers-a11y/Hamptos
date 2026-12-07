import { Link } from "react-router-dom"
import { createSlug } from "@/lib/utils"
import { useInViewOnce } from "@/hooks/useInViewOnce"
import { STORE_RANGES, type StoreRange } from "./ranges"
import { useRangeProducts } from "./useRangeProducts"

/**
 * The four ranges that get a picture card, each with its own heading — the
 * Amazon "four images and a link" card. Headings say what a buyer is doing,
 * and still carry the product words people search for.
 */
const TILES: { label: string; heading: string }[] = [
  { label: "Switches", heading: "Network switches" },
  { label: "Firewalls", heading: "Firewalls and network security" },
  { label: "Wireless", heading: "Wi-Fi and wireless" },
  { label: "Routers", heading: "Routers and 4G/5G" },
]

const Tile = ({ range, heading, enabled }: { range: StoreRange; heading: string; enabled: boolean }) => {
  const { products, isLoading } = useRangeProducts(range, 4, enabled)
  const pending = !enabled || isLoading

  return (
    <article className="flex w-[78%] shrink-0 snap-start flex-col rounded-xl border border-line bg-card p-4 sm:w-auto">
      <h3 className="text-[17px] font-semibold leading-snug text-ink">
        <Link to={range.href} className="hover:text-link">
          {heading}
        </Link>
      </h3>
      <ul className="mt-3 grid flex-1 grid-cols-2 gap-2.5">
        {pending
          ? Array.from({ length: 4 }).map((_, index) => (
              <li key={index} className="aspect-square animate-pulse rounded-lg bg-white/[0.05]" />
            ))
          : products.map((product) => (
              <li key={product.id}>
                <Link
                  to={`/product/${createSlug(product.name)}`}
                  state={{ productId: product.id }}
                  className="group block"
                  title={product.name}
                >
                  <span className="block aspect-square overflow-hidden rounded-lg bg-well">
                    {product.image && (
                      <img
                        src={product.image}
                        alt={product.name}
                        width={140}
                        height={140}
                        loading="lazy"
                        className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    )}
                  </span>
                  <span className="mt-1.5 line-clamp-1 text-[12px] text-ink-body group-hover:text-ink">{product.name}</span>
                </Link>
              </li>
            ))}
      </ul>
      <Link to={range.href} className="mt-3 text-[13.5px] font-semibold text-link hover:underline">
        Shop all {range.label.toLowerCase()}
      </Link>
    </article>
  )
}

/**
 * The page's visible H1, the range chip row and the picture cards.
 *
 * The H1 used to be screen-reader-only because the hero artwork carried its
 * headline in the image. A visible heading with the store's main search words
 * is stronger for search engines and tells a first-time visitor what the
 * shop sells before they scroll.
 */
const RangeTiles = () => {
  const { ref, inView } = useInViewOnce<HTMLElement>()

  return (
    <section ref={ref} aria-labelledby="home-heading" className="pt-8 md:pt-10">
      <div className="container mx-auto px-4">
        <h1 id="home-heading" className="text-[24px] font-semibold leading-tight tracking-[-0.015em] text-ink md:text-[30px]">
          Networking and IT hardware, delivered across the UAE
        </h1>
        <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ink-body">
          Switches, routers, firewalls, Wi-Fi, servers and storage from the brands IT teams rely on. Order online or
          request a quote for a full project.
        </p>

        <nav aria-label="Shop by range" className="-mx-4 mt-5 overflow-x-auto px-4 pb-1 scrollbar-hidden">
          <ul className="flex w-max gap-2">
            {STORE_RANGES.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <Link
                  to={href}
                  className="flex h-10 items-center gap-2 rounded-full border border-line bg-card px-4 text-[14px] text-ink-body transition-colors hover:border-brand-300 hover:text-ink"
                >
                  <Icon size={17} strokeWidth={1.75} className="text-link" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Swipe row on phones, so four picture cards do not stack into a long
            column above the rest of the page; a grid from `sm` up. */}
        <div className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 scrollbar-hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 xl:grid-cols-4">
          {TILES.map(({ label, heading }) => {
            const range = STORE_RANGES.find((item) => item.label === label)
            return range ? <Tile key={label} range={range} heading={heading} enabled={inView} /> : null
          })}
        </div>
      </div>
    </section>
  )
}

export default RangeTiles
