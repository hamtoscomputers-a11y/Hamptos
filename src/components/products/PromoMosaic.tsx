import { useState } from "react"
import { ArrowRight, FileText, Network, PhoneCall, Truck, type LucideIcon } from "lucide-react"
import { Link } from "react-router-dom"
import { CONTACT } from "@/components/header/navigation"
import { usePromoBanners } from "@/api/hooks/useProducts"
import { quoteHref } from "@/lib/quote"

export interface PromoTile {
  id: string
  /** Artwork URL. Bundled asset, absolute URL, or a path under `public/`. */
  image: string
  /** Describes the artwork, for screen readers. Never drawn on the tile. */
  alt: string
  /** Optional destination. The tile is inert without one. */
  href?: string
  /** Written over the artwork. Omitted leaves the tile as artwork alone. */
  heading?: string
  /** The smaller line under the heading. */
  body?: string
}

interface PromoMosaicProps {
  /**
   * Overrides the ERP's tiles, in the Figma's order: top-left, bottom-left,
   * centre, top-right, bottom-right.
   */
  tiles?: PromoTile[]
}

/**
 * Stand-ins for before any tile has been set up in the ERP, served from
 * `public/`. These carry their copy inside the artwork, as the Figma's own
 * tiles do; a tile set up in the ERP can instead have its heading and body
 * typed in and drawn over the picture.
 */
const PLACEHOLDER_TILES: PromoTile[] = [
  { id: "delivery", image: "/promo-1.png", alt: "Faster Delivery, UAE Ready — 48H worldwide shipping" },
  { id: "lower-left", image: "/promo-2.png", alt: "" },
  { id: "centre", image: "/promo-3.png", alt: "" },
  { id: "upper-right", image: "/promo-4.png", alt: "" },
  { id: "lower-right", image: "/promo-5.png", alt: "" },
]

/** 20.88 corners over the `#D3D3D3` placeholder fill, per the Figma. */
const TILE = "group block overflow-hidden rounded-2xl bg-surface-tile ring-1 ring-line"

/**
 * Text left in the ERP while a tile was being set up — lorem ipsum, or the
 * field's own help text. Shown on a live product page it reads as broken, so
 * such copy is dropped and the artwork stands on its own.
 */
const isPlaceholderCopy = (text?: string) =>
  !!text && /lorem ipsum|artwork blocks on the product detail page|^\s*(mosiac|miktrok)\s*$/i.test(text)

/**
 * What a tile says when the ERP left it without copy: the services Hamtos
 * already states across the site. An image with nothing on it reads as an
 * unfinished block; these give every tile a job.
 */
interface Fallback {
  icon: LucideIcon
  heading: string
  body: string
  href: string
  cta: string
}
const FALLBACKS: Fallback[] = [
  { icon: Truck, heading: "Express shipping across the UAE", body: "Delivered by DHL, FedEx and UPS.", href: "/products", cta: "View products" },
  { icon: FileText, heading: "Business and project quotes", body: "Send your list and get one priced quote.", href: quoteHref("promo-tile"), cta: "Request a quote" },
  { icon: FileText, heading: "Bulk order pricing", body: "Discounted pricing on bulk and project orders.", href: quoteHref("promo-tile"), cta: "Ask for Quotation" },
  { icon: PhoneCall, heading: "Talk to a specialist", body: "Advice on compatibility, licensing and lead times.", href: CONTACT.phoneHref, cta: "Call us" },
  { icon: Network, heading: "Networking and IT hardware", body: "Switches, firewalls, Wi-Fi and servers in one place.", href: "/products", cta: "View products" },
]

const Tile = ({ tile, className, ratio, fallback }: { tile?: PromoTile; className: string; ratio: string; fallback: Fallback }) => {
  const [hasImage, setHasImage] = useState(true)

  const heading = isPlaceholderCopy(tile?.heading) ? undefined : tile?.heading
  const body = isPlaceholderCopy(tile?.body) ? undefined : tile?.body
  const usesFallback = !(heading || body)
  const shownHeading = usesFallback ? fallback.heading : heading
  const shownBody = usesFallback ? fallback.body : body
  const href = usesFallback ? fallback.href : tile?.href
  const cta = usesFallback ? fallback.cta : tile?.href ? "Shop now" : undefined
  const FallbackIcon = fallback.icon

  const artwork =
    tile && hasImage ? (
      <img
        src={tile.image}
        alt={tile.alt}
        loading="lazy"
        onError={() => setHasImage(false)}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    ) : null

  // Copy is optional per tile: the Figma leaves its photo tile bare, and a
  // heading painted across a skyline would fight the picture.
  const copy = (
    <>
      {/* Shade rises from the bottom where the text sits, so white type stays
          legible over any artwork the shop uploads. */}
      {artwork && <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" aria-hidden />}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
        {usesFallback && (
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25 backdrop-blur">
            <FallbackIcon size={19} aria-hidden />
          </span>
        )}
        {shownHeading && <p className="text-[19px] font-semibold leading-tight drop-shadow-sm">{shownHeading}</p>}
        {shownBody && <p className="mt-1 line-clamp-2 max-w-[46ch] text-[13.5px] leading-snug text-white/85">{shownBody}</p>}
        {cta && (
          <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold">
            {cta}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        )}
      </div>
    </>
  )

  // The brand surface shows through when a tile has no artwork or it fails.
  const box = `brand-surface ${TILE} ${ratio} ${className}`
  const inner = (
    <>
      {artwork}
      {copy}
    </>
  )

  if (!href) return <div className={box}>{inner}</div>
  return href.startsWith("/") ? (
    <Link to={href} className={box}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={box}>
      {inner}
    </a>
  )
}

/**
 * The promo mosaic, per the Figma's 1304 x 574.22 block at x212: three columns
 * of 420.75 across 20.88 gutters, the outer two split into a pair of 276.67
 * tiles and the middle one running the full height.
 *
 *   212 + 420.75 = 632.75, + 20.88 = 653.63  (the centre column's x)
 *   276.67 x 2 + 20.88 = 574.22              (the block's height)
 */
const PromoMosaic = ({ tiles }: PromoMosaicProps) => {
  const { data } = usePromoBanners()

  // Slot order is the ERP's sort order, which the API already applies. A tile
  // with no artwork uploaded is dropped rather than rendered as an empty box,
  // so the remaining tiles close up instead of leaving a hole.
  const fromApi: PromoTile[] = (data?.product_mosaic ?? [])
    .filter((banner) => banner.image)
    .map((banner) => ({
      id: String(banner.id),
      image: banner.image as string,
      alt: banner.alt ?? "",
      href: banner.link ?? undefined,
      heading: banner.heading ?? undefined,
      body: banner.subheading ?? undefined,
    }))

  const list = tiles?.length ? tiles : fromApi.length ? fromApi : PLACEHOLDER_TILES
  const [topLeft, bottomLeft, centre, topRight, bottomRight] = list

  return (
    <section className="container mx-auto px-4 pt-5 md:pt-6" aria-label="Why buy from Hamtos">
      {/* Fixed rows only from `lg`; below that the tiles keep their aspect and
          stack, so the block never squashes. */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[210px_210px]">
        <Tile fallback={FALLBACKS[1]} tile={topLeft} ratio="aspect-[16/9] lg:aspect-auto" className="lg:col-start-1 lg:row-start-1" />
        <Tile
          fallback={FALLBACKS[2]}
          tile={bottomLeft}
          ratio="aspect-[16/9] lg:aspect-auto"
          className="lg:col-start-1 lg:row-start-2"
        />
        <Tile
          fallback={FALLBACKS[0]}
          tile={centre}
          ratio="aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto"
          className="lg:col-start-2 lg:row-start-1 lg:row-span-2"
        />
        <Tile fallback={FALLBACKS[3]} tile={topRight} ratio="aspect-[16/9] lg:aspect-auto" className="lg:col-start-3 lg:row-start-1" />
        <Tile
          fallback={FALLBACKS[4]}
          tile={bottomRight}
          ratio="aspect-[16/9] lg:aspect-auto"
          className="lg:col-start-3 lg:row-start-2"
        />
      </div>
    </section>
  )
}

export default PromoMosaic
