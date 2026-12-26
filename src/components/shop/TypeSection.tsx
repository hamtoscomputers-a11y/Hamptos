import { Check } from "lucide-react"
import { Link } from "react-router-dom"
import type { ShopCardProduct } from "@/components/ShopCard"
import { displayProductName } from "@/lib/brands"

const SOLID = "inline-flex h-12 items-center rounded-lg bg-brand-700 px-4 sm:px-6 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600"
const OUTLINE = "inline-flex h-12 items-center rounded-lg px-4 sm:px-6 text-[15px] font-semibold text-ink ring-1 ring-inset ring-line transition hover:ring-brand-300"

/** Two or three products on white: a row on phones, otherwise the first of three is large. Each opens its own page. */
const Photos = ({ products }: { products: ShopCardProduct[] }) => {
  const large = (i: number) => i === 0 && products.length > 2
  return (
    <ul className={`grid ${products.length > 2 ? "grid-cols-3" : "grid-cols-2"} gap-2.5 sm:grid-cols-2 sm:gap-3 md:gap-4`}>
      {products.map((p, i) => (
        <li key={p.href} className={large(i) ? "sm:col-span-2" : ""}>
          <Link to={p.href} state={p.id != null ? { productId: p.id } : undefined} className="group flex h-full flex-col rounded-xl bg-white p-2.5 ring-1 ring-line transition hover:ring-brand-300 sm:rounded-2xl sm:p-4">
            <span className={`relative block ${large(i) ? "h-[72px] sm:h-[170px] md:h-[210px]" : "h-[72px] sm:h-[90px] md:h-[110px]"}`}>
              <img src={p.image} alt="" width={420} height={210} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
            </span>
            <span className="mt-2 line-clamp-3 text-center text-[12px] sm:mt-3 sm:line-clamp-2 sm:text-[13.5px] leading-snug text-[#3d4a5a] group-hover:text-[#0b6fb3]">{displayProductName(p.name)}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

interface TypeSectionProps {
  /** Anchor, when something links to the section. */
  id?: string
  title: string
  text: string[]
  /** What to compare before asking for a price. */
  checks: [string, string][]
  photos: ShopCardProduct[]
  /** Photos on the left, and no white background. */
  flip: boolean
  button: { label: string; to: string }
  quote: string
  more: { label: string; to: string; state?: unknown }[]
}

/** One product type across the full width; photos change sides from one section to the next. */
export const TypeSection = ({ id, title, text, checks, photos, flip, button, quote, more }: TypeSectionProps) => (
  <section id={id} aria-label={title} className={`${id ? "scroll-mt-28 " : ""}${flip ? "" : "bg-card"}`}>
    <div className="container mx-auto grid items-center gap-x-16 gap-y-8 px-4 py-10 md:py-16 lg:grid-cols-2">
      <div className={flip ? "lg:order-last" : ""}>
        <h2 className="text-[24px] font-semibold leading-tight text-ink md:text-[30px]">{title}</h2>
        <div className="mt-3 max-w-[62ch] space-y-3 text-[15.5px] leading-[1.7] text-ink-body">
          {text.map((t) => (
            <p key={t.slice(0, 24)}>{t}</p>
          ))}
        </div>
        <dl className="mt-6 max-w-[62ch] space-y-3.5">
          {checks.map(([name, value]) => (
            <div key={name} className="flex gap-3">
              <Check size={18} className="mt-[3px] shrink-0 text-link" aria-hidden />
              <div className="text-[15px] leading-[1.6]">
                <dt className="font-semibold text-ink">{name}</dt>
                <dd className="text-ink-body">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to={button.to} className={SOLID}>
            {button.label}
          </Link>
          <Link to={quote} className={OUTLINE}>
            Ask for quotation
          </Link>
        </div>
        {more.length > 0 && (
          <p className="mt-4 flex flex-wrap gap-x-6 text-[14.5px]">
            {more.map(({ label, to, state }) => (
              <Link key={to} to={to} state={state} className="inline-flex min-h-[40px] items-center font-medium text-link hover:underline">
                {label}
              </Link>
            ))}
          </p>
        )}
      </div>
      <Photos products={photos} />
    </div>
  </section>
)
