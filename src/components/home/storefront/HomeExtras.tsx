import { ArrowUp, Cable, Cctv, FileText, LayoutGrid, Network, Phone, Router, Search, ShieldCheck, Wifi, Zap, type LucideIcon } from "lucide-react"
import { Link } from "react-router-dom"
import { toSearchHref } from "@/components/header/navigation"
import ProductCarouselSection from "../ProductCarouselSection"
import { useRecentlyViewed } from "./recentlyViewed"
import { quoteHref } from "@/lib/quote"

/**
 * The page's H1 and one line of what the shop sells — the words a search
 * engine weighs most, kept short so the shop itself stays the first thing
 * a visitor sees.
 */
export const HomeIntro = () => (
  <section aria-labelledby="home-heading" className="container mx-auto px-4 pb-2 pt-7 md:pt-9">
    <h1 id="home-heading" className="text-[22px] font-semibold leading-tight tracking-[-0.015em] text-ink md:text-[28px]">
      Networking and IT hardware, delivered across the UAE and Africa
    </h1>
    <p className="mt-1.5 max-w-[70ch] text-[15px] leading-relaxed text-ink-body">
      Switches, routers, firewalls, Wi-Fi, servers and storage from the brands IT teams rely on.
    </p>
  </section>
)

/** The site's categories, each with products behind it. */
const CIRCLES: { label: string; icon: LucideIcon; href: string }[] = [
  { label: "Switches", icon: Network, href: "/category/network-switches" },
  { label: "PoE switches", icon: Zap, href: "/category/network-switches/poe-switches" },
  { label: "Routers", icon: Router, href: "/category/routers-firewalls/routers" },
  { label: "Firewalls", icon: ShieldCheck, href: "/category/routers-firewalls/firewalls" },
  { label: "Wireless", icon: Wifi, href: "/category/wireless" },
  { label: "Cameras", icon: Cctv, href: "/category/smart-home-security" },
  { label: "IP Phones", icon: Phone, href: "/category/ip-telephony" },
  { label: "Accessories", icon: Cable, href: "/category/networking-accessories" },
]

/**
 * Sharaf DG's row of round category buttons: every range one tap away,
 * scrolling sideways on a phone rather than wrapping into a block.
 */
export const CategoryCircles = () => (
  <nav aria-label="Shop by range" className="container mx-auto px-4 py-5 md:py-6">
    <ul className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-1 scrollbar-hidden md:mx-0 md:grid md:grid-cols-10 md:gap-2 md:overflow-visible md:px-0">
      {CIRCLES.map(({ label, icon: Icon, href }) => (
        <li key={label} className="shrink-0">
          <Link to={href} className="group flex w-[76px] flex-col items-center gap-2 text-center md:w-auto">
            <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-card ring-1 ring-line transition group-hover:bg-raised group-hover:ring-brand-300 md:h-20 md:w-20">
              <Icon size={30} strokeWidth={1.5} className="text-link" aria-hidden />
            </span>
            <span className="text-[12.5px] leading-tight text-ink-body group-hover:text-ink">{label}</span>
          </Link>
        </li>
      ))}
      <li className="shrink-0">
        <Link to="/products" className="group flex w-[76px] flex-col items-center gap-2 text-center md:w-auto">
          <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-card ring-1 ring-line transition group-hover:bg-raised group-hover:ring-brand-300 md:h-20 md:w-20">
            <LayoutGrid size={30} strokeWidth={1.5} className="text-link" aria-hidden />
          </span>
          <span className="text-[12.5px] leading-tight text-ink-body group-hover:text-ink">All products</span>
        </Link>
      </li>
      <li className="shrink-0">
        <Link to={quoteHref("homepage")} className="group flex w-[76px] flex-col items-center gap-2 text-center md:w-auto">
          <span className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-brand-700 transition group-hover:bg-brand-600 md:h-20 md:w-20">
            <FileText size={30} strokeWidth={1.5} className="text-white" aria-hidden />
          </span>
          <span className="text-[12.5px] leading-tight text-ink-body group-hover:text-ink">Get a quote</span>
        </Link>
      </li>
    </ul>
  </nav>
)

/** Amazon's "your browsing history": only once the visitor has looked at two products. */
export const RecentlyViewedRail = ({ excludeId }: { excludeId?: string }) => {
  const items = useRecentlyViewed().filter((item) => item.id !== excludeId)
  if (items.length < 2) return null
  return (
    <ProductCarouselSection
      title="Recently viewed"
      subtitle="Pick up where you left off."
      products={items}
      isLoading={false}
      showExplore={false}
    />
  )
}

interface PromoSlide {
  image?: string
  link?: string
  caption?: string
  title?: string
}

const PromoTile = ({ slide }: { slide?: PromoSlide }) => {
  if (!slide?.image) return null
  const art = (
    <img
      src={slide.image}
      alt={slide.caption || slide.title || ""}
      loading="lazy"
      width={900}
      height={300}
      className="h-full w-full object-cover object-left"
    />
  )
  const frame = "block aspect-[3/1] overflow-hidden rounded-xl bg-surface-tile ring-1 ring-line"
  // ERP links are bare hostnames; only a real destination makes the tile a link.
  return slide.link ? (
    <a href={`https://${String(slide.link).replace(/^https?:\/\//, "")}`} className={frame}>
      {art}
    </a>
  ) : (
    <div className={frame}>{art}</div>
  )
}

/**
 * Two banners side by side, as Sharaf DG breaks up its rails. Fed with
 * slider artwork the hero does not show, so nothing repeats on the page.
 */
export const PromoPair = ({ left, right }: { left?: PromoSlide; right?: PromoSlide }) => {
  if (!left?.image && !right?.image) return null
  return (
    <section aria-label="Promotions" className="container mx-auto grid gap-4 px-4 py-6 md:grid-cols-2 md:py-8">
      <PromoTile slide={left} />
      <PromoTile slide={right} />
    </section>
  )
}

/**
 * Popular searches, as Sharaf DG lists its trending terms. Every term is one
 * the site already searches for from its menus, so each lands on results.
 */
const POPULAR = ["switch", "router", "firewall", "wireless", "server", "MikroTik", "Huawei", "TP-Link", "Ubiquiti", "D-Link"]

export const PopularSearches = () => (
  <section aria-labelledby="popular-heading" className="container mx-auto px-4 pb-2 pt-8">
    <h2 id="popular-heading" className="text-[16px] font-semibold text-ink">
      Popular searches
    </h2>
    <ul className="mt-3 flex flex-wrap gap-2">
      {POPULAR.map((term) => (
        <li key={term}>
          <Link
            to={toSearchHref(term)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-card px-3.5 text-[13.5px] text-ink-body ring-1 ring-line hover:text-ink hover:ring-brand-300"
          >
            <Search size={13} className="text-ink-grey" aria-hidden />
            {term}
          </Link>
        </li>
      ))}
    </ul>
  </section>
)

/** Amazon's full-width "Back to top" strip above the footer. */
export const BackToTop = () => (
  <button
    type="button"
    onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
    className="dark flex h-12 w-full items-center justify-center gap-2 bg-raised text-[13.5px] font-medium text-ink-body transition-colors hover:bg-fg/[0.06] hover:text-ink"
  >
    <ArrowUp size={15} aria-hidden />
    Back to top
  </button>
)
