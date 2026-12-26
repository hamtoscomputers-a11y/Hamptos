import { useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { ShieldAlert } from "lucide-react"
import { QuoteListButton } from "@/components/ShopCard"
import { MODELS, RANGE_BRAND_NAMES, countryRanges, type CountryRange, type ModelKey } from "@/content/countryBrands"
import type { CountryPage } from "@/content/countryPages"
import { itemByHref } from "@/content/shopItems"
import { quoteHref } from "@/lib/quote"

/** One model: photo, what it is, where it fits. A model that is no longer listed fails the build. */
const Model = ({ id, use }: { id: ModelKey; use: string }) => {
  const { href, name, spec } = MODELS[id]
  const item = itemByHref(href)
  if (!item) {
    if (import.meta.env.SSR) throw new Error(`Country brand range: ${href} is not listed any more`)
    return null
  }
  return (
    <li className="group relative flex gap-3.5 rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300 sm:gap-4 sm:p-4">
      <span className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-lg bg-white p-1.5 sm:h-[104px] sm:w-[104px]">
        <img src={item.image || "/placeholder.svg"} alt={item.image ? name : ""} width={104} height={104} loading="lazy" className="h-full w-full object-contain" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-[15.5px] font-semibold leading-snug text-ink">
          <Link
            to={href}
            state={item.id != null ? { productId: item.id } : undefined}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-link"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-[14px] leading-[1.5] text-ink-body">{spec}.</p>
        <p className="mt-1.5 text-[14px] leading-[1.5] text-ink">{use}</p>
        <div className="-ml-2 mt-auto flex flex-wrap items-center gap-x-1 pt-1.5">
          <Link
            to={quoteHref("country-range", item.name)}
            aria-label={`Ask for a quotation: ${name}`}
            className="relative z-10 inline-flex h-10 items-center rounded-lg px-2 text-[13.5px] font-semibold text-link hover:underline"
          >
            Ask for quotation
          </Link>
          <QuoteListButton product={item} className="h-10 rounded-lg px-2 text-[13.5px]" />
        </div>
      </div>
    </li>
  )
}

const Range = ({ range, country, shade }: { range: CountryRange; country: string; shade: boolean }) => (
  <section id={range.brand} aria-labelledby={`${range.brand}-heading`} className={`scroll-mt-28 ${shade ? "border-y border-line bg-fg/[0.02]" : ""}`}>
    <div className="container mx-auto px-4 py-10 md:py-14">
      <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id={`${range.brand}-heading`} className="text-[24px] font-semibold leading-tight text-ink md:text-[30px]">
            {range.title}
          </h2>
          <div className="mt-5 hidden flex-wrap gap-3 lg:flex">
            <RangeActions range={range} country={country} />
          </div>
        </div>
        <div className="max-w-[68ch] space-y-3 text-[15.5px] leading-[1.7] text-ink-body">
          {range.text.map((t) => (
            <p key={t.slice(0, 24)}>{t}</p>
          ))}
        </div>
      </div>
      {range.notice && (
        <div className="mt-6 flex gap-3.5 rounded-xl bg-card p-4 ring-1 ring-line md:p-5">
          <ShieldAlert size={22} className="mt-0.5 shrink-0 text-link" aria-hidden />
          <div className="max-w-[90ch] text-[15px] leading-[1.65] text-ink-body">
            <h3 className="font-semibold text-ink">{range.notice.title}</h3>
            <p className="mt-1">
              {range.notice.text}{" "}
              <a href={range.notice.link[1]} target="_blank" rel="noopener noreferrer" className="font-medium text-link hover:underline">
                {range.notice.link[0]}
              </a>
            </p>
          </div>
        </div>
      )}
      <ul className="mt-7 grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {range.models.map(([id, use]) => (
          <Model key={id} id={id} use={use} />
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3 lg:hidden">
        <RangeActions range={range} country={country} />
      </div>
    </div>
  </section>
)

const RangeActions = ({ range, country }: { range: CountryRange; country: string }) => (
  <>
    <Link
      to={quoteHref("country-range", `${range.short} equipment for ${country}`)}
      className="inline-flex h-12 items-center rounded-lg bg-brand-700 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600"
    >
      Get a {range.short} price
    </Link>
    <Link
      to={`/brand/${range.brand}`}
      className="inline-flex h-12 items-center rounded-lg px-5 text-[15px] font-semibold text-ink ring-1 ring-inset ring-line transition hover:ring-brand-300"
    >
      All {RANGE_BRAND_NAMES[range.brand]} products
    </Link>
  </>
)

/** The country's four promoted brands, most wanted first, each with models, specifications and uses. */
export const CountryRanges = ({ page }: { page: CountryPage }) => {
  const ranges = countryRanges(page.slug)
  const { hash } = useLocation()
  // Links from the brand pages open the brand's own section (/kenya#ubiquiti).
  // The wait lets ScrollToTop, which runs on every route change, go first.
  useEffect(() => {
    if (!ranges.some((r) => `#${r.brand}` === hash)) return
    const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "auto" }), 60)
    return () => window.clearTimeout(timer)
  }, [hash, ranges])

  return (
    <>
      <nav aria-label={`Brands for ${page.country}`} className="border-t border-line">
        <div className="container mx-auto flex flex-wrap items-center gap-2 px-4 py-4">
          <span className="mr-2 w-full text-[14.5px] font-semibold text-ink sm:w-auto">Shop by brand</span>
          {ranges.map((r) => (
            <a key={r.brand} href={`#${r.brand}`} className="inline-flex h-11 items-center rounded-full bg-card px-4 text-[14.5px] font-medium text-ink ring-1 ring-inset ring-line transition hover:ring-brand-300">
              {r.short}
            </a>
          ))}
        </div>
      </nav>
      {ranges.map((r, i) => (
        <Range key={r.brand} range={r} country={page.country} shade={i % 2 === 0} />
      ))}
    </>
  )
}
