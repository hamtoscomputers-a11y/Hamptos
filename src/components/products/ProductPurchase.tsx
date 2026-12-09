import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Award,
  BadgePlus,
  Banknote,
  Clock,
  FileText,
  Headphones,
  Heart,
  MapPin,
  ShoppingCart,
  RefreshCw,
  ShieldCheck,
  ThumbsUp,
  Truck,
  type LucideIcon,
} from "lucide-react"
import RatingStars from "./RatingStars"
import { useProductOptions, useProductQuestions, useProductReviews, useTrustBadges, useWebsiteBrands } from "@/api/hooks/useProducts"
import { readBrands } from "@/components/home/storefront/types"
import type { ProductOptionGroup } from "@/api/types"
import { formatAed } from "@/components/home/productCard"
import { brandDisplayName, brandPath } from "@/lib/brands"

export interface PurchasePayload {
  unitPrice: number
  listPrice: number
  optionSummary?: string
  optionsKey?: string
}

interface ProductPurchaseProps {
  /** Main photo, shown in the sticky bar once the buy box scrolls away. */
  image?: string
  name: string
  /** Optional H1 override; defaults to the product name. */
  heading?: string
  brand: string
  productId: string
  brandId?: string | number
  model: string
  categoryName?: string
  price: number
  originalPrice?: number
  inStock: boolean
  availableQty: number
  keyInformation?: string
  quantity: number
  onQuantityChange: (quantity: number) => void
  onAddToCart: (payload: PurchasePayload) => void
  isWishlisted?: boolean
  onToggleWishlist?: () => void
}

const BADGE_ICONS: Record<string, LucideIcon> = {
  "shield-check": ShieldCheck,
  "badge-plus": BadgePlus,
  award: Award,
  truck: Truck,
  headphones: Headphones,
  refresh: RefreshCw,
  clock: Clock,
  "thumbs-up": ThumbsUp,
}

/** Shown only when the ERP has no trust badges set for this product or site-wide. */
const FALLBACK_BADGES = [
  { id: -1, icon: "shield-check", title: "100% Genuine", subtitle: "Original, Factory-Verified" },
  { id: -2, icon: "badge-plus", title: "3 Years Warranty", subtitle: "Extended, Enterprise Grade" },
  { id: -3, icon: "award", title: "10 Years Expertise", subtitle: "Proven, Deployment-Focused" },
]

/** Amazon caps its quantity picker; the stock level caps it lower when needed. */
const QTY_CAP = 30

const scrollToSection = (id: string) => (event: React.MouseEvent) => {
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
}

const Price = ({ price, originalPrice, size = "lg" }: { price: number; originalPrice?: number; size?: "lg" | "md" }) => {
  const onSale = typeof originalPrice === "number" && originalPrice > price
  const pct = onSale ? Math.round((1 - price / (originalPrice as number)) * 100) : 0
  return (
    <div>
      <p className="tabular flex items-baseline gap-2.5">
        <span className="text-ink">
          <span className={`align-top font-medium ${size === "lg" ? "text-[14px]" : "text-[12px]"}`}>AED </span>
          <span className={`font-semibold tracking-tight ${size === "lg" ? "text-[30px] leading-none" : "text-[24px] leading-none"}`}>
            {price > 0 ? formatAed(price) : "On request"}
          </span>
        </span>
      </p>
      {onSale && (
        <p className="tabular mt-1.5 flex items-center gap-2 text-[13px] text-ink-grey">
          <span className="rounded bg-success-dark/15 px-1.5 py-0.5 text-[12px] font-semibold text-success-dark">{pct}% OFF</span>
          Was <span className="line-through">AED {formatAed(originalPrice as number)}</span>
        </p>
      )}
    </div>
  )
}

const OptionGroup = ({ group, selected, onSelect }: { group: ProductOptionGroup; selected: number; onSelect: (index: number) => void }) => (
  <fieldset className="mt-5">
    <legend className="text-[14px] text-ink-body">
      {group.name}: <span className="font-semibold text-ink">{group.options[selected]?.name}</span>
    </legend>
    <div className="mt-2 flex flex-wrap gap-2">
      {group.options.map((option, index) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onSelect(index)}
          aria-pressed={selected === index}
          className={`rounded-lg px-3.5 py-2 text-[14px] ring-1 transition ${
            selected === index ? "bg-brand-700/10 font-medium text-ink ring-2 ring-brand-700" : "text-ink-body ring-line hover:ring-ink-grey"
          }`}
        >
          {option.name}
          {option.price > 0 && <span className="text-ink-grey"> + AED {formatAed(option.price)}</span>}
        </button>
      ))}
    </div>
  </fieldset>
)

/**
 * The product page's details column and buy box, Amazon's layout: what the
 * product is in the middle (title, rating, price, options, "about this item"),
 * and how to get it on the right (price, delivery, stock, quantity, Add to
 * cart, Buy now, quote). One component so the options and quantity chosen in
 * one column price the other, and the phone's sticky bar adds the same line.
 */
const ProductPurchase = ({
  image,
  name,
  heading,
  brand,
  productId,
  brandId,
  model,
  price,
  originalPrice,
  inStock,
  availableQty,
  keyInformation,
  quantity,
  onQuantityChange,
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
}: ProductPurchaseProps) => {
  const navigate = useNavigate()
  // The bar along the bottom appears once the buy box has scrolled out of
  // view, so the price and the cart / quote buttons are always one click away.
  const buyBoxRef = useRef<HTMLDivElement>(null)
  const [buyBoxVisible, setBuyBoxVisible] = useState(true)
  useEffect(() => {
    const node = buyBoxRef.current
    if (!node || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => setBuyBoxVisible(entry.isIntersecting), {
      rootMargin: "-110px 0px 0px 0px",
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  const { data: reviewData } = useProductReviews(productId)
  const { data: questionData } = useProductQuestions(productId)
  const { data: optionGroups } = useProductOptions(productId)
  const { data: trustBadges } = useTrustBadges(productId)
  const badges = trustBadges?.length ? trustBadges : FALLBACK_BADGES
  const [chosen, setChosen] = useState<Record<string, number>>({})
  const { data: brandData } = useWebsiteBrands()
  const brandLogo = readBrands(brandData).find((item) => String(item.id) === String(brandId))?.image

  const reviewCount = reviewData?.summary.total ?? 0
  const averageRating = reviewData?.summary.average ?? 0
  const questionCount = questionData?.length ?? 0

  const groups = optionGroups ?? []
  const optionsTotal = groups.reduce((sum, group) => sum + (group.options[chosen[group.name] ?? 0]?.price ?? 0), 0)
  const unitPrice = price + optionsTotal
  const listPrice = (typeof originalPrice === "number" ? originalPrice : price) + optionsTotal
  const optionSummary = groups
    .map((group) => {
      const option = group.options[chosen[group.name] ?? 0]
      return option ? `${group.name}: ${option.name}` : null
    })
    .filter((line): line is string => Boolean(line))
    .join(" · ")
  const optionsKey = groups
    .map((group) => String(group.options[chosen[group.name] ?? 0]?.id ?? ""))
    .filter(Boolean)
    .join(",")

  const maxQty = Math.max(1, Math.min(QTY_CAP, availableQty || 1))
  const payload = { unitPrice, listPrice, optionSummary: optionSummary || undefined, optionsKey: optionsKey || undefined }
  const addToCart = () => onAddToCart(payload)
  const buyNow = () => {
    onAddToCart(payload)
    navigate("/cart/checkout")
  }
  const quoteHref = `/get-quote?source=ask-for-product&productName=${encodeURIComponent(name)}`
  const title = heading || name
  const stock = inStock
    ? availableQty > 0 && availableQty <= 5
      ? `Only ${availableQty} left in stock`
      : "In stock"
    : "Out of stock"

  return (
    <>
      {/* Details column */}
      <div className="min-w-0">
        {/* The product's own name, or its Phase 2 H1 (src/content/productContent.ts).
            No market name is appended: the brief keeps countries out of product names. */}
        <h1 className="text-[20px] font-semibold leading-snug text-ink md:text-[22px]">{title}</h1>

        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-ink-body">
          {model && (
            <span>
              Model: <span className="font-medium text-ink">{model}</span>
            </span>
          )}
          <span>
            SKU: <span className="font-medium text-ink">{productId}</span>
          </span>
          {brandId ? (
            <Link to={brandPath(brandId, brand)} className="text-link hover:underline">
              More from {brandDisplayName(brand)}
            </Link>
          ) : (
            <span>
              Brand: <span className="font-medium text-ink">{brand}</span>
            </span>
          )}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {typeof originalPrice === "number" && originalPrice > price && (
            <span className="rounded-md bg-deal px-2 py-0.5 text-[12px] font-bold text-ink-ribbon">Offer</span>
          )}
          <span
            className={`rounded-md px-2 py-0.5 text-[12px] font-semibold ${
              inStock ? "bg-success-dark/15 text-success-dark" : "bg-fg/[0.06] text-ink-grey"
            }`}
          >
            {inStock ? "In stock" : "Out of stock"}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
          <a href="#reviews" onClick={scrollToSection("reviews")} className="flex items-center gap-1.5 hover:underline">
            <RatingStars rating={averageRating} size={16} className="gap-0.5" fillClass="text-flash" emptyClass="text-line" />
            <span className="text-ink-body">
              {reviewCount > 0 ? `${reviewCount} customer ${reviewCount === 1 ? "rating" : "ratings"}` : "No reviews yet"}
            </span>
          </a>
          {questionCount > 0 && (
            <a href="#questions" onClick={scrollToSection("questions")} className="text-link hover:underline">
              {questionCount} answered {questionCount === 1 ? "question" : "questions"}
            </a>
          )}
        </div>

        <hr className="my-4 border-line" />

        {groups.map((group) => (
          <OptionGroup
            key={group.name}
            group={group}
            selected={chosen[group.name] ?? 0}
            onSelect={(index) => setChosen((prev) => ({ ...prev, [group.name]: index }))}
          />
        ))}

        {/* Trust badges from the ERP (site-wide unless this product overrides them):
            warranty and the like, listed as Microless lists its warranty line. */}
        <ul className="mt-5 space-y-2.5">
          {badges.slice(0, 3).map((badge) => {
            const Icon = BADGE_ICONS[badge.icon] ?? ShieldCheck
            return (
              <li key={badge.id} className="flex items-start gap-3 text-[14px]">
                <Icon size={19} strokeWidth={1.75} className="mt-0.5 shrink-0 text-link" aria-hidden />
                <span>
                  <span className="font-semibold text-ink">{badge.title}</span>
                  {badge.subtitle && <span className="text-ink-body"> · {badge.subtitle}</span>}
                </span>
              </li>
            )
          })}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-4 border-y border-line py-3">
          <button
            type="button"
            onClick={onToggleWishlist}
            aria-pressed={isWishlisted}
            className="flex items-center gap-2 text-[14px] text-ink-body hover:text-ink"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-line">
              <Heart size={17} className={isWishlisted ? "fill-red-500 text-red-500" : ""} aria-hidden />
            </span>
            {isWishlisted ? "Saved to wishlist" : "Add to wishlist"}
          </button>
          {brandLogo && brandId && (
            <Link to={brandPath(brandId, brand)} aria-label={`${brand} products`} className="flex h-12 w-24 items-center justify-center rounded-lg bg-well p-2 ring-1 ring-line">
              <img src={brandLogo} alt={`${brand} logo`} width={88} height={40} className="max-h-full w-auto object-contain" />
            </Link>
          )}
        </div>

        {keyInformation && (
          <div className="mt-5">
            <h2 className="text-[17px] font-semibold text-ink">About this item</h2>
            {/* key_information is the shop's own HTML from the ERP admin. */}
            <div
              className="product-key-info mt-2 text-[14.5px] leading-relaxed text-ink-body"
              dangerouslySetInnerHTML={{ __html: keyInformation }}
            />
          </div>
        )}
      </div>

      {/* Buy box */}
      <aside aria-label="Buy" className="lg:sticky lg:top-[124px] lg:self-start">
        <div ref={buyBoxRef} className="rounded-xl bg-card p-5 ring-1 ring-line">
          <Price price={unitPrice} originalPrice={typeof originalPrice === "number" ? listPrice : undefined} />

          <p className="mt-4 text-[14px] text-ink-body">
            Sold by: <span className="font-semibold text-ink">Hamtos Computers</span>
          </p>

          <p className={`mt-3 text-[17px] font-semibold ${inStock ? (availableQty <= 5 ? "text-deal" : "text-success-dark") : "text-ink-grey"}`}>{stock}</p>

          {inStock ? (
            <>
              <div className="mt-3 flex gap-2">
                <label className="sr-only" htmlFor="buy-qty">
                  Quantity
                </label>
                <select
                  id="buy-qty"
                  value={quantity}
                  onChange={(event) => onQuantityChange(Number(event.target.value))}
                  className="h-11 w-16 shrink-0 rounded-lg border border-line bg-raised px-2 text-[14px] text-ink focus:border-brand-300 focus:outline-none"
                >
                  {Array.from({ length: maxQty }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={addToCart}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-brand-700 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600"
                >
                  <ShoppingCart size={17} aria-hidden />
                  Add to cart
                </button>
              </div>
              <button
                type="button"
                onClick={buyNow}
                className="mt-2.5 h-11 w-full rounded-lg bg-deal text-[15px] font-semibold text-ink-ribbon transition hover:brightness-110"
              >
                Buy now
              </button>
            </>
          ) : (
            <p className="mt-2 text-[14px] text-ink-body">Ask the sales team for price and lead time on this item.</p>
          )}

          <Link
            to={quoteHref}
            className={`mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-lg text-[14.5px] font-semibold transition-colors ${
              inStock ? "text-ink ring-1 ring-line hover:bg-fg/[0.04]" : "bg-brand-700 text-white hover:bg-brand-600"
            }`}
          >
            <FileText size={17} aria-hidden />
            {inStock ? "Bulk quote" : "Request a quote"}
          </Link>
        </div>

        {/* Delivery panel, as Microless's "Deliver to" box under the buy box. */}
        <div className="mt-3 space-y-2.5 rounded-xl bg-card p-4 text-[13.5px] text-ink-body ring-1 ring-line">
          <p className="flex items-center gap-2 font-semibold text-ink">
            <MapPin size={17} className="text-ink-grey" aria-hidden />
            Deliver to UAE or Africa
          </p>
          <p className="flex gap-2">
            <Truck size={17} className="mt-0.5 shrink-0 text-ink-grey" aria-hidden />
            Express shipping, estimated 2–6 business days.
          </p>
          <p className="flex gap-2">
            <Banknote size={17} className="mt-0.5 shrink-0 text-ink-grey" aria-hidden />
            Cash on delivery available.
          </p>
        </div>
      </aside>

      {/* Tablet and desktop: once the buy box scrolls away, a bar along the
          bottom keeps the price and the cart / quote buttons in reach. */}
      <div
        aria-hidden={buyBoxVisible}
        className={`fixed inset-x-0 bottom-0 z-[90] hidden border-t border-line bg-card/95 shadow-[0_-8px_24px_-12px_rgb(0_0_0/0.25)] backdrop-blur transition-transform duration-200 md:block ${
          buyBoxVisible ? "pointer-events-none translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="container mx-auto flex items-center gap-4 px-4 py-3">
          {image && (
            <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-line">
              <img src={image} alt="" className="max-h-full max-w-full object-contain p-1" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14.5px] font-semibold text-ink">{name}</p>
            <p className={`text-[13px] ${inStock ? (availableQty > 0 && availableQty <= 5 ? "text-deal" : "text-success-dark") : "text-ink-grey"}`}>{stock}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="tabular text-[20px] font-semibold leading-tight text-ink">
              {unitPrice > 0 ? (
                <>
                  <span className="mr-1 align-top text-[12px] font-medium">AED</span>
                  {formatAed(unitPrice)}
                </>
              ) : (
                "Price on request"
              )}
            </p>
            {typeof originalPrice === "number" && listPrice > unitPrice && (
              <p className="tabular text-[12.5px] text-ink-grey line-through">AED {formatAed(listPrice)}</p>
            )}
          </div>
          {inStock ? (
            <>
              <Link
                to={quoteHref}
                tabIndex={buyBoxVisible ? -1 : undefined}
                className="hidden h-11 shrink-0 items-center gap-2 rounded-lg px-4 text-[14.5px] font-semibold text-ink ring-1 ring-line hover:bg-fg/[0.04] lg:flex"
              >
                <FileText size={17} aria-hidden />
                Bulk quote
              </Link>
              <button
                type="button"
                onClick={addToCart}
                tabIndex={buyBoxVisible ? -1 : undefined}
                className="flex h-11 shrink-0 items-center gap-2 rounded-lg bg-brand-700 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600"
              >
                <ShoppingCart size={17} aria-hidden />
                Add to cart
              </button>
            </>
          ) : (
            <Link
              to={quoteHref}
              tabIndex={buyBoxVisible ? -1 : undefined}
              className="flex h-11 shrink-0 items-center gap-2 rounded-lg bg-brand-700 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600"
            >
              <FileText size={17} aria-hidden />
              Request a quote
            </Link>
          )}
        </div>
      </div>

      {/* Phones: price and the main action stay within thumb reach. */}
      <div className="fixed inset-x-0 bottom-0 z-[90] flex items-center gap-3 border-t border-line bg-card/95 px-4 py-3 backdrop-blur md:hidden">
        <div className="min-w-0 flex-1">
          <p className="tabular truncate text-[17px] font-semibold text-ink">{unitPrice > 0 ? `AED ${formatAed(unitPrice)}` : "Price on request"}</p>
          <p className={`text-[12px] ${inStock ? "text-success-dark" : "text-ink-grey"}`}>{stock}</p>
        </div>
        {inStock ? (
          <button type="button" onClick={addToCart} className="h-11 shrink-0 rounded-full bg-brand-700 px-6 text-[15px] font-semibold text-white">
            Add to cart
          </button>
        ) : (
          <Link to={quoteHref} className="flex h-11 shrink-0 items-center rounded-full bg-brand-700 px-6 text-[15px] font-semibold text-white">
            Request a quote
          </Link>
        )}
      </div>
    </>
  )
}

export default ProductPurchase
