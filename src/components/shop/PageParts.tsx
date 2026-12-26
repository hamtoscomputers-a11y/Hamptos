import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { BadgeCheck, ChevronDown, FileText, Truck } from "lucide-react"

const ACTION = "text-[15px] font-semibold transition-colors inline-flex h-11 items-center"
const SOLID = `${ACTION} gap-2 rounded-lg bg-white px-4 text-[#004672] hover:bg-white/90 sm:px-5`
const OUTLINE = `${ACTION} rounded-lg px-4 text-white ring-1 ring-inset ring-white/45 hover:bg-white/10 sm:px-5`

const MoreButton = ({ label, href, look }: { label: string; href: string; look: string }) =>
  href.startsWith("/") ? (
    <Link to={href} className={look}>
      {label}
    </Link>
  ) : (
    <a href={href} className={look}>
      {label}
    </a>
  )

/** Navy page header: breadcrumb, H1, intro, a quote button and one more link. */
export const PageBanner = ({
  crumbs,
  title,
  children,
  quote,
  more,
  moreFirst = false,
  aside,
}: {
  /** Trail before the current page, then the page itself without a link. */
  crumbs: { name: string; to?: string }[]
  title: string
  children: ReactNode
  quote: string
  /** The other button: a jump down the page, or a path of its own. */
  more: { label: string; href: string }
  /** Puts the other button first and in white. */
  moreFirst?: boolean
  aside?: ReactNode
}) => (
  <section className="brand-surface">
    <div className="container mx-auto flex items-center gap-10 px-4 py-6 md:py-8">
      <div className="min-w-0 flex-1">
        <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
          {crumbs.map((c, i) => (
            <span key={c.name}>
              {i > 0 && <> &rsaquo; </>}
              {c.to ? (
                <Link to={c.to} className="hover:text-white hover:underline">
                  {c.name}
                </Link>
              ) : (
                <span className="text-white">{c.name}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="mt-3 text-[28px] font-bold leading-[1.15] text-white md:text-[38px]">{title}</h1>
        <div className="mt-3 max-w-[68ch] space-y-2 text-[15px] leading-[1.65] text-white/85">{children}</div>
        <div className="mt-5 flex flex-wrap gap-3">
          {moreFirst && <MoreButton {...more} look={SOLID} />}
          <Link to={quote} className={moreFirst ? `${OUTLINE} gap-2` : SOLID}>
            <FileText size={17} aria-hidden />
            Ask for quotation
          </Link>
          {!moreFirst && <MoreButton {...more} look={OUTLINE} />}
        </div>
      </div>
      {aside && <div className="hidden shrink-0 lg:block">{aside}</div>}
    </div>
  </section>
)

/** Three product photos beside a banner's text. */
export const PhotoTrio = ({ photos }: { photos: string[] }) =>
  photos.length < 3 ? null : (
    <div className="grid w-[380px] grid-cols-2 gap-3" aria-hidden>
      {photos.slice(0, 3).map((src, i) => (
        <span key={src} className={`flex items-center justify-center rounded-xl bg-white p-2 ${i === 0 ? "col-span-2 h-[150px]" : "h-[110px]"}`}>
          <img src={src} alt="" width={280} height={110} className="h-full w-full object-contain" />
        </span>
      ))}
    </div>
  )

/** One photo per brand, so the banner shows the range and not one maker. A page with fewer than three brands spreads its picks over the list. */
export const photosByBrand = (items: { image?: string; brand?: string }[]) => {
  const seen = new Set<string>()
  const photos = items.filter((i) => i.image && !seen.has(i.brand ?? "") && seen.add(i.brand ?? "")).map((i) => i.image as string)
  if (photos.length >= 3) return photos
  const all = items.flatMap((i) => (i.image ? [i.image] : []))
  return [...new Set([0, 0.4, 0.8].flatMap((at) => all.slice(Math.floor(at * all.length)).slice(0, 1)))]
}

/** What a buyer wants settled before asking for a price. Confirmed facts only. */
export const Assurances = () => (
  <ul className="container mx-auto grid gap-x-8 gap-y-2 px-4 py-3.5 text-[14px] text-ink-body sm:grid-cols-3">
    {[
      { icon: BadgeCheck, text: "Authorized partner for the brands we sell" },
      { icon: Truck, text: "Delivery to Africa in 2–6 business days" },
      { icon: FileText, text: "Lower prices for bulk orders, on quotation" },
    ].map(({ icon: Icon, text }) => (
      <li key={text} className="flex items-center gap-2.5">
        <Icon size={18} className="shrink-0 text-link" aria-hidden />
        {text}
      </li>
    ))}
  </ul>
)

/** Questions that open on tap; the first is open. The answers stay in the HTML either way. */
export const FaqList = ({ items }: { items: { q: string; a: string }[] }) => (
  <div className="divide-y divide-line rounded-2xl bg-card px-5 ring-1 ring-line md:px-7">
    {items.map(({ q, a }, i) => (
      <details key={q} open={i === 0} className="group">
        <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[15.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
          {q}
          <ChevronDown size={18} className="shrink-0 text-ink-grey transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <p className="max-w-[80ch] pb-5 text-[15px] leading-[1.7] text-ink-body">{a}</p>
      </details>
    ))}
  </div>
)

/** A photo tile that jumps to a category further down the page. */
export const CategoryTile = ({ href, image, name, count }: { href: string; image?: string; name: string; count: number }) => (
  <a href={href} className="group flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-line transition hover:ring-brand-300">
    <span className="relative block h-[110px] bg-white sm:h-[140px]">
      {image && <img src={image} alt="" width={160} height={120} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-3" />}
    </span>
    <span className="flex-1 border-t border-line px-3 py-3">
      <span className="block text-[14.5px] font-semibold leading-snug text-ink first-letter:uppercase group-hover:text-link">{name}</span>
      <span className="tabular mt-0.5 block text-[13px] text-ink-grey">
        {count} {count === 1 ? "product" : "products"}
      </span>
    </span>
  </a>
)

/** A photo tile with a name and one line under it. */
export const PhotoTile = ({ to, state, image, name, note }: { to: string; state?: unknown; image?: string; name: string; note?: string }) => (
  <Link to={to} state={state} className="group flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-line transition hover:ring-brand-300">
    <span className="relative block h-[130px] bg-white sm:h-[160px]">
      {image && <img src={image} alt="" width={160} height={120} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-2" />}
    </span>
    <span className="flex-1 border-t border-line px-3 py-3">
      <span className="block text-[14.5px] font-semibold leading-snug text-ink group-hover:text-link">{name}</span>
      {note && <span className="tabular mt-0.5 block text-[13px] leading-snug text-ink-grey">{note}</span>}
    </span>
  </Link>
)
