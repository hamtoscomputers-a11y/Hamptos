import { Link } from "react-router-dom"

/** Phones: a bar along the bottom keeps the quote button on screen from the first view to the last. */
export const MobileQuoteBar = ({ href }: { href: string }) => (
  <div className="fixed inset-x-0 bottom-0 z-[90] flex items-center gap-3 border-t border-line bg-card/95 px-4 py-3 backdrop-blur md:hidden">
    <div className="min-w-0 flex-1">
      <p className="truncate text-[15px] font-semibold text-ink">Price on quotation</p>
      <p className="text-[12px] text-ink-grey">Bulk pricing available</p>
    </div>
    <Link to={href} className="flex h-11 shrink-0 items-center rounded-lg bg-brand-700 px-6 text-[15px] font-semibold text-white">
      Ask for quotation
    </Link>
  </div>
)
