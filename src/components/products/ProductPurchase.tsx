import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import {
  Award,
  BadgePlus,
  Clock,
  Check,
  FileText,
  Headphones,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
  RefreshCw,
  ShieldCheck,
  ThumbsUp,
  Truck,
  type LucideIcon,
} from "lucide-react"
import { specRowsFromHtml } from "@/lib/specRows"
import { MobileQuoteBar } from "@/components/quote/MobileQuoteBar"
import RatingStars from "./RatingStars"
import { useProductOptions, useProductQuestions, useProductReviews, useTrustBadges, useWebsiteBrands } from "@/api/hooks/useProducts"
import { readBrands } from "@/components/home/storefront/types"
import type { ProductOptionGroup } from "@/api/types"
import { brandDisplayName, brandPath } from "@/lib/brands"
import { quoteHref as buildQuoteHref } from "@/lib/quote"
import { CONTACT } from "@/components/header/navigation"
import { QuoteListButton } from "@/components/ShopCard"
import { productFacets } from "@/lib/productFacets"

const displayPhone = CONTACT.phone.replace(/^\+971(\d)(\d{3})(\d{4})$/, "+971 $1 $2 $3")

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
  keyInformation?: string
  /** Official specifications, label then value (src/content/productContent.ts). */
  specs?: [string, string][]
  keyFeatures?: string[]
}

/** Spec rows that rarely decide a purchase; the full table further down has them. */
const MINOR_SPEC = /weight|dimension|temperature|humidity|certification|buffer|mac|part number|console|surge/i
const MAX_FACTS = 6

/** Facts for the panel beside the photo: the datasheet's, else what the product name states. */
const quickFacts = (name: string, specs?: [string, string][]): [string, string][] => {
  const official = (specs ?? []).filter(([label, value]) => !MINOR_SPEC.test(label) && value.length <= 60).slice(0, MAX_FACTS)
  if (official.length) return official
  const f = productFacets(name)
  return (
    [
      ["Ports", f.ports ? String(f.ports) : ""],
      ["Port speed", f.speed ?? ""],
      ["PoE", f.poe ? "Yes" : ""],
      ["Uplinks", f.tenGig && f.speed !== "10G" ? "10G or SFP+" : ""],
      ["Management", f.management ?? ""],
    ] as [string, string][]
  ).filter(([, value]) => value)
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
  { id: -2, icon: "award", title: "Authorized partner", subtitle: "For the brands we sell" },
]

const scrollToSection = (id: string) => (event: React.MouseEvent) => {
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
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
        </button>
      ))}
    </div>
  </fieldset>
)

/**
 * The product page's details column and quote box. HamtoS is a
 * quotation-only store (Ikshama, 14 Dec 2026): no prices, cart or checkout.
 * Every product's one action is "Ask for Quotation", which opens the quote
 * form with the product (and any chosen options) prefilled.
 */
const ProductPurchase = ({
  image,
  name,
  heading,
  brand,
  productId,
  brandId,
  model,
  keyInformation,
  specs,
  keyFeatures = [],
}: ProductPurchaseProps) => {
  // The bar along the bottom appears once the quote box has scrolled out of
  // view, so the quote button is always one click away.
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
  const optionSummary = groups
    .map((group) => {
      const option = group.options[chosen[group.name] ?? 0]
      return option ? `${group.name}: ${option.name}` : null
    })
    .filter((line): line is string => Boolean(line))
    .join(", ")
  const quoteProduct = optionSummary ? `${name} (${optionSummary})` : name
  const [quantity, setQuantity] = useState("1")
  const step = (by: number) => setQuantity((q) => String(Math.min(99999, Math.max(1, (Number(q) || 1) + by))))
  const quoteHref = buildQuoteHref("ask-for-product", quoteProduct, Number(quantity) > 1 ? quantity : undefined)
  const facts = quickFacts(name, specs)
  const keyRows = keyInformation ? specRowsFromHtml(keyInformation) : []
  const title = heading || name
  return (
    <>
      {/* Details column */}
      <div className="min-w-0">
        {/* The product's own name, or its Phase 2 H1 (src/content/productContent.ts).
            No market name is appended: the brief keeps countries out of product names. */}
        <h1 className="text-[23px] font-bold leading-[1.25] text-ink md:text-[27px]">{title}</h1>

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

        {(reviewCount > 0 || questionCount > 0) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px]">
            {reviewCount > 0 && (
              <a href="#reviews" onClick={scrollToSection("reviews")} className="flex items-center gap-1.5 hover:underline">
                <RatingStars rating={averageRating} size={16} className="gap-0.5" fillClass="text-flash" emptyClass="text-line" />
                <span className="text-ink-body">
                  {reviewCount} customer {reviewCount === 1 ? "rating" : "ratings"}
                </span>
              </a>
            )}
            {questionCount > 0 && (
              <a href="#questions" onClick={scrollToSection("questions")} className="text-link hover:underline">
                {questionCount} answered {questionCount === 1 ? "question" : "questions"}
              </a>
            )}
          </div>
        )}

        {facts.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl bg-surface-accent/60 ring-1 ring-line dark:bg-fg/[0.04]">
            {facts.map(([label, value], i) => (
              <div key={label} className={`border-line px-4 py-3 ${i > 1 ? "border-t" : ""} ${i % 2 ? "border-l" : ""} ${i === facts.length - 1 && i % 2 === 0 ? "col-span-2" : ""}`}>
                <dt className="text-[13px] text-ink-grey">{label}</dt>
                <dd className="mt-0.5 break-words text-[15px] font-semibold leading-snug text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {specs && specs.length > facts.length && (
          <a href="#product-specs" onClick={scrollToSection("product-specs-heading")} className="mt-2.5 inline-block text-[14px] font-medium text-link hover:underline">
            See all {specs.length} specifications
          </a>
        )}

        {keyFeatures.length > 0 && (
          <ul className="mt-5 space-y-2 text-[14.5px] leading-[1.55] text-ink-body">
            {keyFeatures.slice(0, 5).map((f) => (
              <li key={f} className="flex gap-2.5">
                <Check size={17} className="mt-[3px] shrink-0 text-link" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        )}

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
        <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
          {badges.slice(0, 3).map((badge) => {
            const Icon = BADGE_ICONS[badge.icon] ?? ShieldCheck
            return (
              <li key={badge.id} className="flex items-start gap-3 text-[14px]">
                <Icon size={19} strokeWidth={1.75} className="mt-0.5 shrink-0 text-link" aria-hidden />
                <span>
                  <span className="font-semibold text-ink">{badge.title}</span>
                  {badge.subtitle && <span className="block text-[13.5px] text-ink-body">{badge.subtitle}</span>}
                </span>
              </li>
            )
          })}
        </ul>

        {brandLogo && brandId && (
          <div className="mt-5 flex items-center justify-end gap-4 border-y border-line py-3">
            <Link to={brandPath(brandId, brand)} aria-label={`${brand} products`} className="flex h-12 w-24 items-center justify-center rounded-lg bg-well p-2 ring-1 ring-line">
              <img src={brandLogo} alt={`${brand} logo`} width={88} height={40} className="max-h-full w-auto object-contain" />
            </Link>
          </div>
        )}

        {keyInformation && (
          <div className="mt-5">
            <h2 className="text-[17px] font-semibold text-ink">About this item</h2>
            {keyRows.length ? (
              <table className="mt-2 w-full text-[14.5px] leading-relaxed text-ink-body">
                <tbody>
                  {keyRows.map((row, i) => (
                    <tr key={`${row.label}-${i}`}>
                      <th scope="row" className="w-[34%] py-0.5 pr-3 text-left align-top font-normal text-ink-grey">{row.label}</th>
                      <td className="break-words py-0.5 align-top">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              // Not a table: the shop's own HTML from the ERP admin, as it is.
              <div
                className="product-key-info mt-2 text-[14.5px] leading-relaxed text-ink-body"
                dangerouslySetInnerHTML={{ __html: keyInformation }}
              />
            )}
          </div>
        )}
      </div>

      {/* Quote box */}
      <aside aria-label="Ask for quotation" className="lg:sticky lg:top-[124px] lg:self-start">
        <div ref={buyBoxRef} className="rounded-xl bg-card p-5 shadow-[0_14px_36px_-22px_rgb(0_40_70/0.5)] ring-1 ring-line">
          <p className="text-[20px] font-semibold leading-snug text-ink">Price on quotation</p>
          <p className="mt-1 text-[14px] leading-relaxed text-ink-body">Larger quantities get a lower unit price.</p>

          <div className="mt-4 flex items-center justify-between gap-3">
            <label htmlFor="quote-quantity" className="text-[14.5px] font-medium text-ink">
              Quantity
            </label>
            <div className="flex h-11 items-center rounded-lg ring-1 ring-line focus-within:ring-2 focus-within:ring-brand-300">
              <button type="button" onClick={() => step(-1)} disabled={Number(quantity) <= 1} aria-label="One fewer" className="flex h-11 w-11 items-center justify-center text-ink disabled:text-ink-grey disabled:opacity-50">
                <Minus size={16} aria-hidden />
              </button>
              <input
                id="quote-quantity"
                inputMode="numeric"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value.replace(/\D/g, "").slice(0, 5))}
                onBlur={() => setQuantity((q) => String(Math.max(1, Number(q) || 1)))}
                className="tabular h-full w-12 !bg-transparent text-center text-[15px] font-semibold text-ink outline-none"
              />
              <button type="button" onClick={() => step(1)} aria-label="One more" className="flex h-11 w-11 items-center justify-center text-ink">
                <Plus size={16} aria-hidden />
              </button>
            </div>
          </div>

          <Link
            to={quoteHref}
            className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-700 text-[15.5px] font-semibold text-white transition-colors hover:bg-brand-600"
          >
            <FileText size={17} aria-hidden />
            Ask for quotation
          </Link>
          <QuoteListButton
            long
            product={{ name, image, href: "" }}
            className="mt-2 h-11 w-full rounded-lg text-[14.5px] ring-1 ring-inset ring-line"
          />
          <a href={CONTACT.phoneHref} className="mt-3 flex items-center justify-center gap-2 text-[14px] font-medium text-link hover:underline">
            <PhoneCall size={15} aria-hidden />
            Or call {displayPhone}
          </a>

          <div className="mt-5 border-t border-line pt-4">
            <p className="text-[14px] font-semibold text-ink">What happens next</p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[13.5px] leading-relaxed text-ink-body marker:font-semibold marker:text-ink">
              <li>You send the quantity and delivery country.</li>
              <li>Our sales team replies with price, availability and lead time.</li>
              <li>You confirm and we ship the order.</li>
            </ol>
          </div>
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
        </div>
      </aside>

      {/* Tablet and desktop: once the quote box scrolls away, a bar along the
          bottom keeps the quote button in reach. */}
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
            <p className="truncate text-[14.5px] font-semibold text-ink">{title}</p>
            <p className="text-[13px] text-ink-grey">Price on quotation</p>
          </div>
          <Link
            to={quoteHref}
            tabIndex={buyBoxVisible ? -1 : undefined}
            className="flex h-11 shrink-0 items-center gap-2 rounded-lg bg-brand-700 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600"
          >
            <FileText size={17} aria-hidden />
            Ask for quotation
          </Link>
        </div>
      </div>

      <MobileQuoteBar href={quoteHref} />
    </>
  )
}

export default ProductPurchase
