import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { usePromoBanners } from "@/api/hooks/useProducts"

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

const Tile = ({ tile, className, ratio }: { tile?: PromoTile; className: string; ratio: string }) => {
  const [hasImage, setHasImage] = useState(true)

  const heading = isPlaceholderCopy(tile?.heading) ? undefined : tile?.heading
  const body = isPlaceholderCopy(tile?.body) ? undefined : tile?.body
  const hasCopy = Boolean(heading || body)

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
  const copy = hasCopy ? (
    <>
      {/* Shade rises from the bottom where the text sits, so white type stays
          legible over any artwork the shop uploads. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
        {heading && <p className="text-[19px] font-semibold leading-tight drop-shadow-sm">{heading}</p>}
        {body && <p className="mt-1 line-clamp-2 max-w-[46ch] text-[13.5px] leading-snug text-white/85">{body}</p>}
        {tile?.href && (
          <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold">
            Shop now
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
        )}
      </div>
    </>
  ) : null

  const box = `relative ${TILE} ${ratio} ${className}`

  return tile?.href ? (
    <a href={tile.href} className={box}>
      {artwork}
      {copy}
    </a>
  ) : (
    <div className={box}>
      {artwork}
      {copy}
    </div>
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
        <Tile tile={topLeft} ratio="aspect-[16/9] lg:aspect-auto" className="lg:col-start-1 lg:row-start-1" />
        <Tile
          tile={bottomLeft}
          ratio="aspect-[16/9] lg:aspect-auto"
          className="lg:col-start-1 lg:row-start-2"
        />
        <Tile
          tile={centre}
          ratio="aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto"
          className="lg:col-start-2 lg:row-start-1 lg:row-span-2"
        />
        <Tile tile={topRight} ratio="aspect-[16/9] lg:aspect-auto" className="lg:col-start-3 lg:row-start-1" />
        <Tile
          tile={bottomRight}
          ratio="aspect-[16/9] lg:aspect-auto"
          className="lg:col-start-3 lg:row-start-2"
        />
      </div>
    </section>
  )
}

export default PromoMosaic
