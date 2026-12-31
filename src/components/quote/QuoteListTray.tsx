import { useLocation } from "react-router-dom"
import { X } from "lucide-react"
import { COUNTRY_INDEX } from "@/content/countryIndex"
import { displayProductName } from "@/lib/brands"
import { clearQuoteList, toggleQuoteItem, useQuoteList } from "@/lib/quoteList"
import { useQuote } from "./QuoteDialog"

/**
 * Bar along the bottom that appears once a product is on the quote list, and
 * opens the normal quote form with every product filled in. Product pages
 * already have their own bottom bar, so there it sits just above it. Country
 * pages have that bar on phones only.
 */
export const QuoteListTray = () => {
  const items = useQuoteList()
  const { openQuote } = useQuote()
  const { pathname } = useLocation()
  const onProduct = pathname.startsWith("/product/")
  const onCountry = COUNTRY_INDEX.some((c) => pathname.replace(/\/$/, "") === `/${c.slug}`)
  if (!items.length) return null
  const count = `${items.length} ${items.length === 1 ? "product" : "products"}`

  return (
    <section
      aria-label="Your quote list"
      className={`fixed inset-x-0 z-[95] px-3 sm:px-4 ${onProduct ? "bottom-[76px]" : onCountry ? "bottom-[76px] md:bottom-3" : "bottom-3"}`}
    >
      <div className="dark mx-auto flex max-w-[760px] items-center gap-3 rounded-xl bg-[#00304f] px-3 py-2.5 text-white shadow-[0_12px_32px_-8px_rgb(0_0_0/0.55)] ring-1 ring-white/15 sm:px-4">
        <ul className="hidden shrink-0 gap-1.5 sm:flex">
          {items.slice(-4).map((item) => (
            <li key={item.name}>
              <button
                type="button"
                onClick={() => toggleQuoteItem(item)}
                aria-label={`Remove ${displayProductName(item.name)} from the quote list`}
                title={displayProductName(item.name)}
                className="group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg bg-white p-1"
              >
                {item.image ? <img src={item.image} alt="" className="max-h-full max-w-full object-contain" /> : null}
                <span className="absolute inset-0 hidden items-center justify-center bg-[#00304f]/85 text-white group-hover:flex group-focus-visible:flex">
                  <X size={16} aria-hidden />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14.5px] font-semibold" aria-live="polite">
            {count} on your quote list
          </p>
          <button type="button" onClick={clearQuoteList} className="text-[13px] text-white/75 underline-offset-2 hover:text-white hover:underline">
            Clear list
          </button>
        </div>
        <button
          type="button"
          onClick={() => openQuote({ source: "quote-list", productName: items.map((i) => displayProductName(i.name)).join("\n") })}
          className="h-11 shrink-0 rounded-lg bg-white px-4 text-[14.5px] font-semibold text-[#004672] transition-colors hover:bg-white/90 sm:px-6"
        >
          Ask for quotation
        </button>
      </div>
    </section>
  )
}
