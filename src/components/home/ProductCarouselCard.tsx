import { Link } from "react-router-dom"
import { createSlug } from "@/lib/utils"
import type { CardProduct } from "./productCard"
import { displayProductName } from "@/lib/brands"

interface ProductCarouselCardProps {
  product: CardProduct
}

/**
 * Product card used by the home carousels.
 *
 * Figma geometry, taken from the 246.32 x 439.46 instance: a 1.09 `#E5E5E5`
 * outside stroke on `#FFFFFF`, 8.68 corners, and a 227 x 155 image well whose
 * fill is the image itself, bled to the well's edges.
 *
 * That well carries `padding 32.55 / 27.13` in the file, which is autolayout
 * padding for anything nested inside it — not an inset on the fill. A frame
 * whose Fill is an image covers the frame regardless. Reading it as an inset
 * is what left the product floating in a field of white.
 *
 * Quotation-only store (14 Dec 2026): no price, discount or stock on cards;
 * the one action is "Ask for Quotation".
 */
const ProductCarouselCard = ({ product }: ProductCarouselCardProps) => {
  const { name, image } = product
  const to = `/product/${createSlug(name)}`

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-fg/[0.04] transition hover:ring-brand-300/60">
      {/* The ERP's photos are products on white, so they sit in a light well
          inset from the card edge — crisp on the dark page, and `contain` so
          no product is cropped whatever its proportions. */}
      <Link
        to={to}
        state={{ productId: product.id }}
        className={`relative m-2 block aspect-[4/3] shrink-0 overflow-hidden rounded-lg ${image ? "bg-well" : "bg-surface-placeholder"}`}
        tabIndex={-1}
        aria-hidden
      >
        {image && (
          <img
            src={image}
            alt=""
            loading="lazy"
            width={320}
            height={240}
            className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            onError={(event) => {
              event.currentTarget.style.visibility = "hidden"
            }}
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-2">
        <Link
          to={to}
          state={{ productId: product.id }}
          className="line-clamp-2 min-h-[42px] text-[14.5px] leading-[21px] text-ink after:absolute after:inset-0 after:content-['']"
          title={displayProductName(name)}
        >
          {displayProductName(name)}
        </Link>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-[13px]">
          <p className="text-ink-body">Price on quotation</p>
          {/* Above the card-wide link overlay, so it stays its own target. */}
          <Link
            to={`/get-quote?source=ask-for-product&productName=${encodeURIComponent(name)}`}
            className="relative z-10 font-semibold text-link hover:underline"
          >
            Ask for Quotation
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProductCarouselCard
