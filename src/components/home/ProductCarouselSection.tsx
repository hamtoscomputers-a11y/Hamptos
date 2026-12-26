import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import ProductCarouselCard from "./ProductCarouselCard"
import type { CardProduct } from "./productCard"

export interface CarouselTab {
  /** Shown on the tab. */
  label: string
}

interface ProductCarouselSectionProps {
  title: string
  /** Omitted by rails the Figma shows as a bare heading, e.g. Related Product. */
  subtitle?: string
  products: CardProduct[]
  isLoading: boolean
  /**
   * A refresh behind products that are already on screen — a tab change, say.
   * Dims the track in place rather than tearing it down for a skeleton.
   */
  isRefreshing?: boolean
  error?: unknown
  /** Destination for the Explore All action. */
  exploreHref?: string
  /**
   * Curated filter tabs under the heading. They re-fetch the rail in place —
   * the owning section holds the selection and swaps the products it passes
   * down. Only Explore All leaves the page, carrying the active tab with it.
   */
  tabs?: CarouselTab[]
  activeTab?: string
  onTabChange?: (label: string) => void
  /**
   * `dark` renders the navy full-bleed treatment, `blue` the brand-blue band.
   * Cards stay white in every case.
   */
  tone?: "light" | "dark" | "blue" | "brand"
  /**
   * Wrapper classes for the `<section>`. Defaults to the rail's own white band
   * with its standard vertical rhythm; a rail nested inside a coloured band
   * passes its own so it does not paint a white stripe through it.
   */
  frameClassName?: string
  /**
   * Horizontal padding on the content column. Defaults to the home page's
   * `px-4`, which every rail there shares. A page whose other sections step
   * their padding up at wider breakpoints passes its own, so the rail's
   * heading and first card line up with the section above rather than sitting
   * a gutter to the left of it.
   */
  insetClassName?: string
  /** Centred heading with no Explore All, per the Related Product frame. */
  align?: "split" | "center"
  showExplore?: boolean
  /**
   * Attached to the `<section>`, for a caller that defers its own fetching
   * until the rail is scrolled near. It has to land on an element this
   * component always renders — which is why such a caller passes `isLoading`
   * while it waits: an empty rail returns `null` below, and a rail that is not
   * in the document can never be observed into view.
   */
  containerRef?: React.Ref<HTMLElement>
  /** Two lines of cards that scroll together, once there are enough to fill the width. */
  lines?: 1 | 2
}

const SKELETON_COUNT = 5
/** Fewer cards than this would leave a half-empty second line on a desktop. */
const MIN_FOR_TWO_LINES = 10

const TONE = {
  // Dark-only storefront: every tone is a shade of the navy canvas. `blue`
  // and `dark` keep their names so existing callers need no change; they now
  // mark a band one step lighter than the page, to separate sections.
  light: {
    section: "bg-canvas",
    title: "text-ink",
    subtitle: "text-ink-grey",
    explore: "text-link hover:text-ink",
    arrow: "border-line bg-raised/95 text-ink shadow-lg shadow-black/40 hover:border-brand-300 hover:bg-raised",
  },
  blue: {
    section: "bg-surface-band",
    title: "text-ink",
    subtitle: "text-ink-grey",
    explore: "text-link hover:text-ink",
    arrow: "border-line bg-raised/95 text-ink shadow-lg shadow-black/40 hover:border-brand-300 hover:bg-raised",
  },
  // A full-width band in the brand blue (#004672). Cards inside keep the page
  // theme, so they read as white tiles on the blue in the light theme.
  brand: {
    section: "brand-surface",
    title: "text-white",
    subtitle: "text-white/75",
    explore: "text-white hover:text-white/80",
    arrow: "border-white/30 bg-white text-[#004672] shadow-lg shadow-black/30 hover:bg-white/90",
  },
  dark: {
    section: "bg-surface-band",
    title: "text-ink",
    subtitle: "text-ink-grey",
    explore: "text-link hover:text-ink",
    arrow: "border-line bg-raised/95 text-ink shadow-lg shadow-black/40 hover:border-brand-300 hover:bg-raised",
  },
} as const

/**
 * Filter tab. The Figma draws these 49px tall with a 4px gutter: the active
 * one filled `brand-700` with white text, the rest white with a 1px
 * `brand-700` outline and matching label.
 *
 * A button, not a link: selecting a tab swaps the rail's contents where it
 * stands rather than navigating away from the homepage.
 */
const Tab = ({ label, isActive, onSelect }: { label: string; isActive: boolean; onSelect: () => void }) => (
  <button
    type="button"
    role="tab"
    aria-selected={isActive}
    onClick={onSelect}
    className={`inline-flex h-9 shrink-0 items-center rounded-full border px-4 text-[13.5px] font-medium transition-colors ${
      isActive
        ? "border-brand-700 bg-brand-700 text-white"
        : "border-line bg-card text-ink-body hover:border-brand-300 hover:text-ink"
    }`}
  >
    {label}
  </button>
)

/**
 * Shared home-page product carousel: heading block, Explore All action, and a
 * five-up track with gutter arrows.
 *
 * Both the best-seller and featured rails render through this, so their layout
 * can only drift deliberately. Callers own data fetching and pass mapped
 * products in.
 */
const ProductCarouselSection = ({
  title,
  subtitle,
  products,
  isLoading,
  isRefreshing = false,
  error,
  exploreHref = "/products",
  tabs = [],
  activeTab,
  onTabChange,
  tone = "light",
  frameClassName,
  insetClassName = "px-4",
  align = "split",
  showExplore = true,
  containerRef,
  lines = 1,
}: ProductCarouselSectionProps) => {
  const [api, setApi] = useState<CarouselApi>()

  // Declared ahead of the early return below so the hook order stays stable.
  // Changing tab while the track is scrolled would otherwise leave the new
  // products already part-scrolled, opening on the third or fourth card.
  // Jumps rather than animates: the cards underneath are being replaced, so
  // sliding back through them reads as the rail scrolling itself.
  useEffect(() => {
    api?.scrollTo(0, true)
  }, [api, activeTab])

  // A failed rail is dropped entirely rather than left as an empty frame. An
  // empty *tab*, though, keeps the section up — the tabs have to stay reachable
  // so the visitor can pick another one.
  if (error || (!isLoading && products.length === 0 && tabs.length === 0)) return null

  const styles = TONE[tone]
  // Two lines: the second half of the list runs under the first.
  const half = lines === 2 && products.length >= MIN_FOR_TWO_LINES ? Math.ceil(products.length / 2) : products.length
  const columns = products.slice(0, half).map((product, i) => [product, ...products.slice(half + i, half + i + 1)])
  const arrowTop = half < products.length ? "top-1/2" : "top-[30%]"

  return (
    <section ref={containerRef} aria-label={title} className={frameClassName ?? `py-7 md:py-10 ${styles.section}`}>
      <div className={`container mx-auto ${insetClassName}`}>
        <header
          className={`flex gap-4 ${
            align === "center" ? "flex-wrap justify-center text-center" : "items-start justify-between"
          }`}
        >
          <div className="min-w-0 max-w-[640px]">
            <h2 className={`text-[22px] font-semibold leading-tight tracking-[-0.01em] md:text-[24px] ${styles.title}`}>{title}</h2>
            {subtitle && <p className={`mt-1 text-[14px] leading-[20px] ${styles.subtitle}`}>{subtitle}</p>}
          </div>

          {showExplore && (
            /* 158x49 in the Figma: a white pill outlined in the brand blue
               rather than filled with it, so the filled tab below is the only
               solid block of colour in the heading. */
            <Link
              to={exploreHref}
              className={`inline-flex h-9 shrink-0 items-center gap-1.5 text-[14px] font-semibold transition-colors ${styles.explore}`}
            >
              See all
              <ArrowRight size={17} aria-hidden />
            </Link>
          )}
        </header>

        {tabs.length > 0 && (
          <div role="tablist" aria-label={`${title} filters`} className="scrollbar-hidden -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 py-px sm:mx-0 sm:flex-wrap sm:px-0">
            {tabs.map((tab) => (
              <Tab
                key={tab.label}
                label={tab.label}
                isActive={tab.label === activeTab}
                onSelect={() => onTabChange?.(tab.label)}
              />
            ))}
          </div>
        )}

        {/* Only the very first load gets a skeleton. Once a track is on
            screen a tab change dims it and swaps the cards underneath, rather
            than collapsing to placeholders and snapping back — which read as
            the section reloading itself. */}
        <div
          className={`mt-5 transition-opacity duration-200 ${isRefreshing ? "opacity-50" : "opacity-100"}`}
          aria-busy={isRefreshing || undefined}
        >
          {isLoading && products.length === 0 ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: SKELETON_COUNT * lines }).map((_, index) => (
                <div key={index} className="animate-pulse overflow-hidden rounded-xl bg-card">
                  <div className="m-2 aspect-[4/3] rounded-lg bg-surface-placeholder" />
                  <div className="space-y-2 p-5">
                    <div className="h-3 w-16 rounded bg-gray-100" />
                    <div className="h-4 w-full rounded bg-gray-100" />
                    <div className="h-4 w-20 rounded bg-gray-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            /* A tab the catalogue has nothing for. The rail stays in place so
               the other tabs remain one click away. */
            <p className="py-10 text-center text-[14px] text-ink-body">
              No products in this range right now.
            </p>
          ) : (
            // The track spans the full container width so the first card lines
            // up with the heading and the last card with the Explore All
            // button. Arrows sit outside it, in the page margin, and only
            // appear at widths where that margin actually exists.
            <Carousel setApi={setApi} opts={{ align: "start", loop: false }}>
              <CarouselContent className="-ml-3">
                {columns.map((column) => (
                  <CarouselItem key={column[0].id} className="flex basis-[46%] flex-col gap-3 pl-3 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                    {column.map((product) => (
                      <div key={product.id} className={half < products.length ? "" : "flex-1"}>
                        <ProductCarouselCard product={product} />
                      </div>
                    ))}
                  </CarouselItem>
                ))}
              </CarouselContent>
              {/* 36px, and parked 21px clear of the track — the Figma places
                  them at 157 and 1536 against a 215..1515 content column.
                  Below that the arrows have no margin to sit in, so they
                  overlap the track instead — pinned to the image well's
                  vertical middle (~30% down the card) rather than the card's
                  own middle, which falls on the product title. */}
              <CarouselPrevious
                className={`left-1 ${arrowTop} hidden h-9 w-9 -translate-y-1/2 sm:flex 2xl:top-1/2 2xl:-left-[57px] ${styles.arrow}`}
              />
              <CarouselNext
                className={`right-1 ${arrowTop} hidden h-9 w-9 -translate-y-1/2 sm:flex 2xl:top-1/2 2xl:-right-[57px] ${styles.arrow}`}
              />
            </Carousel>
          )}
        </div>
      </div>
    </section>
  )
}

export default ProductCarouselSection
