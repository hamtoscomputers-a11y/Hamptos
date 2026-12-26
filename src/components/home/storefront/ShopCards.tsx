import { FileText, PhoneCall } from "lucide-react"
import { Link } from "react-router-dom"
import { CONTACT } from "@/components/header/navigation"
import { useInViewOnce } from "@/hooks/useInViewOnce"
import { HOME_ROWS, type HomeRow } from "../homeRows"
import { useMixedProducts } from "../useMixedProducts"
import { displayProductName } from "@/lib/brands"
import { quoteHref } from "@/lib/quote"

/**
 * Amazon's homepage card: a heading, four pictures in a 2x2 grid, and one
 * "see more" link. No borders — the card separates from the canvas by tone
 * alone, which keeps a grid of them quiet.
 */
const Card = ({ title, href, more, children }: { title: string; href: string; more: string; children: React.ReactNode }) => (
  <article className="flex flex-col rounded-xl bg-card p-4 sm:p-5">
    <h3 className="text-[17px] font-semibold leading-snug text-ink">
      <Link to={href} className="hover:text-link">
        {title}
      </Link>
    </h3>
    <div className="mt-3.5 flex-1">{children}</div>
    <Link to={href} className="mt-4 text-[13.5px] font-semibold text-link hover:underline">
      {more}
    </Link>
  </article>
)

const Skeleton = () => (
  <ul className="grid grid-cols-2 gap-3">
    {Array.from({ length: 4 }).map((_, index) => (
      <li key={index}>
        <div className="aspect-square animate-pulse rounded-lg bg-fg/[0.05]" />
        <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-fg/[0.05]" />
      </li>
    ))}
  </ul>
)

/** Four of a row's products, each from another brand where the range has them. */
const RangeCard = ({ row, title, more, enabled }: { row: HomeRow; title: string; more: string; enabled: boolean }) => {
  const { products, isLoading } = useMixedProducts(row.all.cats, 4, enabled)
  return (
    <Card title={title} href={row.all.href} more={more}>
      {isLoading ? (
        <Skeleton />
      ) : (
        <ul className="grid grid-cols-2 gap-3">
          {products.map((product) => (
            <li key={product.id}>
              <Link to={product.href ?? "/products"} state={product.id === product.href ? undefined : { productId: product.id }} className="group block" title={displayProductName(product.name)}>
                <span className="block aspect-square overflow-hidden rounded-lg bg-well">
                  {product.image && (
                    <img
                      src={product.image}
                      alt={displayProductName(product.name)}
                      width={150}
                      height={150}
                      loading="lazy"
                      className="h-full w-full object-contain p-2.5 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  )}
                </span>
                <span className="mt-1.5 line-clamp-1 text-[12.5px] text-ink-body group-hover:text-ink">{displayProductName(product.name)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

/**
 * Where Amazon puts its sign-in card, the trade buyer's first question:
 * how to get one price for a whole list. Opens the quote popup.
 */
const QuoteCard = () => (
  <article className="flex flex-col justify-between gap-5 rounded-xl bg-gradient-to-br from-brand-700/40 via-card to-card p-5">
    <div>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-700/25">
        <FileText size={22} className="text-link" aria-hidden />
      </span>
      <h3 className="mt-4 text-[20px] font-semibold leading-snug text-ink">Buying for a business?</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-body">
        Send the full equipment list and get one quote for the whole order.
      </p>
    </div>
    <div className="space-y-3">
      <Link
        to={quoteHref("homepage")}
        className="flex h-11 items-center justify-center rounded-lg bg-brand-700 text-[15px] font-semibold text-white hover:bg-brand-600"
      >
        Request a quote
      </Link>
      <a href={CONTACT.phoneHref} className="flex items-center justify-center gap-2 text-[13.5px] text-ink-body hover:text-ink">
        <PhoneCall size={15} aria-hidden />
        Call sales on {CONTACT.phone}
      </a>
    </div>
  </article>
)

/** Swipe row on phones (cards would otherwise stack into a long column); a grid from `sm`. */
const ROW =
  "-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 scrollbar-hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 xl:grid-cols-4 [&>*]:w-[80%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto"

/** The card row straight under the hero. */
export const ShopCardsTop = () => {
  const { ref, inView } = useInViewOnce<HTMLElement>()
  return (
    <section ref={ref} aria-label="Shop by range" className="container mx-auto px-4">
      <div className={ROW}>
        <RangeCard row={HOME_ROWS.switches} title="Network switches" more="Shop all switches" enabled={inView} />
        <RangeCard row={HOME_ROWS.firewalls} title="Firewalls and security" more="Shop all firewalls" enabled={inView} />
        <RangeCard row={HOME_ROWS.wireless} title="Wi-Fi for every floor" more="Shop all wireless" enabled={inView} />
        <QuoteCard />
      </div>
    </section>
  )
}
