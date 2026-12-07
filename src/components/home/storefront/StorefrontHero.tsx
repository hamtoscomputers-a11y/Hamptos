import { ChevronRight, LayoutGrid } from "lucide-react"
import { Link } from "react-router-dom"
import HeroSlider, { type Slide } from "../HeroSlider"
import { STORE_RANGES } from "./ranges"

interface StorefrontHeroProps {
  slides: Slide[]
  isLoading?: boolean
}

/**
 * The slider's box once it shares the row with the range rail.
 *
 * The ERP's banners are drawn at 3:1 with their headline and button painted in
 * against the left edge. At `lg` the slider column is ~1030px wide, so 3:1
 * gives ~345px, which the eight-row rail beside it stretches to fill. Narrower
 * screens deepen the ratio, as the full-bleed hero did, and crop from the
 * right so the painted-in copy survives.
 */
const SLIDER_ASPECT = "aspect-[2/1] sm:aspect-[5/2] lg:aspect-[3/1]"

/**
 * Storefront opening: a department rail beside the promotions slider.
 *
 * The rail puts every range one click from the landing view, the way a
 * marketplace homepage does, rather than leaving shoppers to scroll to a
 * category block. Below `lg` the rail would squeeze the artwork, so it folds
 * into a swipeable chip row under the slider instead.
 */
const StorefrontHero = ({ slides, isLoading = false }: StorefrontHeroProps) => (
  <section aria-label="Shop by range and current promotions" className="bg-white pt-3 lg:pt-5">
    <div className="container mx-auto px-4">
      <div className="grid gap-4 lg:grid-cols-[248px_minmax(0,1fr)]">
        <nav
          aria-label="Shop by range"
          className="hidden overflow-hidden rounded-xl border border-surface-muted bg-white lg:flex lg:flex-col"
        >
          <p className="flex items-center gap-2 bg-ink-navy px-4 py-3 text-[14px] font-semibold text-white">
            <LayoutGrid size={16} aria-hidden />
            Shop by range
          </p>
          <ul className="flex flex-1 flex-col justify-between py-1">
            {STORE_RANGES.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <Link
                  to={href}
                  className="group flex items-center gap-3 px-4 py-[7px] text-[14px] text-ink-title transition-colors hover:bg-surface-tint-blue hover:text-brand-700 focus-visible:bg-surface-tint-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-700"
                >
                  <Icon size={18} strokeWidth={1.75} className="shrink-0 text-brand-700" aria-hidden />
                  <span className="flex-1">{label}</span>
                  <ChevronRight
                    size={16}
                    className="text-ink-grey opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0">
          <HeroSlider
            slides={slides}
            isLoading={isLoading}
            aspectClassName={SLIDER_ASPECT}
            className="rounded-xl"
          />
        </div>
      </div>

      {/* Phone and tablet: the rail as a chip row. Scrolls sideways rather than
          wrapping, so it never pushes the first product rail off screen. */}
      <nav aria-label="Shop by range" className="-mx-4 mt-3 overflow-x-auto px-4 pb-1 lg:hidden">
        <ul className="flex w-max gap-2">
          {STORE_RANGES.map(({ label, icon: Icon, href }) => (
            <li key={label}>
              <Link
                to={href}
                className="flex h-10 items-center gap-2 rounded-full border border-surface-muted bg-white px-4 text-[13px] font-medium text-ink-title focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
              >
                <Icon size={16} strokeWidth={1.75} className="text-brand-700" aria-hidden />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </section>
)

export default StorefrontHero
