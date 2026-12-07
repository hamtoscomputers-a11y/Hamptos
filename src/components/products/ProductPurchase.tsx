import { useState } from "react"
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
  RefreshCw,
  ShieldCheck,
  ThumbsUp,
  Truck,
  type LucideIcon,
} from "lucide-react"
import RatingStars from "./RatingStars"
import { useProductOptions, useProductQuestions, useProductReviews, useTrustBadges } from "@/api/hooks/useProducts"
import type { ProductOptionGroup } from "@/api/types"
import { formatAed } from "@/components/home/productCard"

export interface PurchasePayload {
  unitPrice: number
  listPrice: number
  optionSummary?: string
  optionsKey?: string
}

interface ProductPurchaseProps {
  name: string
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
        {onSale && <span className={`font-light text-deal ${size === "lg" ? "text-[26px]" : "text-[20px]"}`}>-{pct}%</span>}
        <span className="text-ink">
          <span className={`align-top font-medium ${size === "lg" ? "text-[14px]" : "text-[12px]"}`}>AED </span>
          <span className={`font-semibold tracking-tight ${size === "lg" ? "text-[30px] leading-none" : "text-[24px] leading-none"}`}>
            {price > 0 ? formatAed(price) : "On request"}
          </span>
        </span>
      </p>
      {onSale && (
        <p className="tabular mt-1 text-[13px] text-ink-grey">
          List price: <span className="line-through">AED {formatAed(originalPrice as number)}</span>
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
  name,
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
  const { data: reviewData } = useProductReviews(productId)
  const { data: questionData } = useProductQuestions(productId)
  const { data: optionGroups } = useProductOptions(productId)
  const { data: trustBadges } = useTrustBadges(productId)
  const badges = trustBadges?.length ? trustBadges : FALLBACK_BADGES
  const [chosen, setChosen] = useState<Record<string, number>>({})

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
  const title = /\bin\s+uae\b/i.test(name) ? name : `${name} in UAE`
  const stock = inStock
    ? availableQty > 0 && availableQty <= 5
      ? `Only ${availableQty} left in stock`
      : "In stock"
    : "Out of stock"

  return (
    <>
      {/* Details column */}
      <div className="min-w-0">
        {/* "… in UAE" is appended rather than stored on the product, so every
            product carries the market in its h1 — the words buyers search
            alongside a model number. */}
        <h1 className="text-[22px] font-medium leading-snug tracking-[-0.01em] text-ink md:text-[26px]">{title}</h1>

        <p className="mt-2 text-[14px]">
          {brandId ? (
            <Link to={`/brand/${brandId}/products`} className="text-link hover:underline">
              Visit the {brand} store
            </Link>
          ) : (
            <span className="text-ink-body">Brand: {brand}</span>
          )}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
          <a href="#reviews" onClick={scrollToSection("reviews")} className="flex items-center gap-1.5 hover:underline">
            {reviewCount > 0 && <span className="tabular font-medium text-ink">{averageRating.toFixed(1)}</span>}
            <RatingStars rating={averageRating} size={16} className="gap-0.5" fillClass="text-flash" emptyClass="text-line" />
            <span className="text-link">{reviewCount > 0 ? `${reviewCount} ${reviewCount === 1 ? "rating" : "ratings"}` : "No reviews yet"}</span>
          </a>
          {questionCount > 0 && (
            <>
              <span className="text-line" aria-hidden>
                |
              </span>
              <a href="#questions" onClick={scrollToSection("questions")} className="text-link hover:underline">
                {questionCount} answered {questionCount === 1 ? "question" : "questions"}
              </a>
            </>
          )}
        </div>

        <hr className="my-4 border-line" />

        <Price price={unitPrice} originalPrice={typeof originalPrice === "number" ? listPrice : undefined} />

        {groups.map((group) => (
          <OptionGroup
            key={group.name}
            group={group}
            selected={chosen[group.name] ?? 0}
            onSelect={(index) => setChosen((prev) => ({ ...prev, [group.name]: index }))}
          />
        ))}

        <dl className="mt-5 grid grid-cols-[110px_1fr] gap-x-4 gap-y-2 text-[14px]">
          <dt className="font-semibold text-ink">Brand</dt>
          <dd className="text-ink-body">{brand}</dd>
          {model && (
            <>
              <dt className="font-semibold text-ink">Model</dt>
              <dd className="text-ink-body">{model}</dd>
            </>
          )}
        </dl>

        {/* Trust badges, from the ERP — site-wide unless this product overrides them. */}
        <ul className="mt-5 grid grid-cols-3 gap-2 border-y border-line py-4">
          {badges.slice(0, 3).map((badge) => {
            const Icon = BADGE_ICONS[badge.icon] ?? ShieldCheck
            return (
              <li key={badge.id} className="flex flex-col items-center gap-1.5 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700/10 text-link">
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                </span>
                <span className="text-[12.5px] font-medium leading-tight text-ink">{badge.title}</span>
              </li>
            )
          })}
        </ul>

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
        <div className="rounded-xl bg-card p-5 ring-1 ring-line">
          <Price price={unitPrice} originalPrice={typeof originalPrice === "number" ? listPrice : undefined} size="md" />

          <ul className="mt-4 space-y-2.5 text-[14px] text-ink-body">
            <li className="flex gap-2.5">
              <Truck size={18} className="mt-0.5 shrink-0 text-ink-grey" aria-hidden />
              <span>
                <span className="font-medium text-ink">Ships across the UAE.</span> Estimated delivery 2–6 business days.
              </span>
            </li>
            <li className="flex gap-2.5">
              <Banknote size={18} className="mt-0.5 shrink-0 text-ink-grey" aria-hidden />
              Cash on delivery available
            </li>
            <li className="flex gap-2.5">
              <MapPin size={18} className="mt-0.5 shrink-0 text-ink-grey" aria-hidden />
              Delivering within the United Arab Emirates
            </li>
          </ul>

          <p className={`mt-4 text-[17px] font-medium ${inStock ? (availableQty <= 5 ? "text-deal" : "text-success-dark") : "text-ink-grey"}`}>{stock}</p>

          {inStock ? (
            <>
              <label className="mt-3 flex items-center gap-2 text-[14px] text-ink-body">
                Quantity
                <select
                  value={quantity}
                  onChange={(event) => onQuantityChange(Number(event.target.value))}
                  className="h-9 rounded-lg border border-line bg-raised px-2.5 text-[14px] text-ink focus:border-brand-300 focus:outline-none"
                >
                  {Array.from({ length: maxQty }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>

              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={addToCart}
                  className="h-11 w-full rounded-full bg-brand-700 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600"
                >
                  Add to cart
                </button>
                <button
                  type="button"
                  onClick={buyNow}
                  className="h-11 w-full rounded-full bg-deal text-[15px] font-semibold text-ink-ribbon transition hover:brightness-110"
                >
                  Buy now
                </button>
              </div>
            </>
          ) : (
            <p className="mt-2 text-[14px] text-ink-body">Ask the sales team for price and lead time on this item.</p>
          )}

          <Link
            to={quoteHref}
            className={`mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-colors ${
              inStock ? "text-ink ring-1 ring-line hover:bg-fg/[0.04]" : "bg-brand-700 text-white hover:bg-brand-600"
            }`}
          >
            <FileText size={17} aria-hidden />
            {inStock ? "Get a quote for bulk orders" : "Request a quote"}
          </Link>

          <dl className="mt-4 grid grid-cols-[90px_1fr] gap-y-1.5 text-[13px]">
            <dt className="text-ink-grey">Ships from</dt>
            <dd className="text-ink-body">Hamtos Computers</dd>
            <dt className="text-ink-grey">Sold by</dt>
            <dd className="text-ink-body">Hamtos Computers</dd>
          </dl>

          <button
            type="button"
            onClick={onToggleWishlist}
            aria-pressed={isWishlisted}
            className="mt-4 flex w-full items-center justify-center gap-2 border-t border-line pt-4 text-[14px] text-ink-body hover:text-ink"
          >
            <Heart size={17} className={isWishlisted ? "fill-red-500 text-red-500" : ""} aria-hidden />
            {isWishlisted ? "Saved to your wishlist" : "Add to wishlist"}
          </button>
        </div>
      </aside>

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
