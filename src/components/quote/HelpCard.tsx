import { Link } from "react-router-dom"
import { quoteHref } from "@/lib/quote"

/** Sits inside a product grid, for buyers who cannot pick a model themselves. */
export const HelpCard = ({ source, subject, poe = false }: { source: string; subject?: string; poe?: boolean }) => (
  <div className="flex h-full flex-col gap-4 rounded-xl bg-surface-accent px-5 py-5 ring-1 ring-brand-300/40 dark:bg-brand-700/25 sm:flex-row sm:items-center sm:justify-between sm:px-6">
    <div>
      <p className="text-[17px] font-semibold text-ink">Not sure which model fits?</p>
      <p className="mt-1 max-w-[62ch] text-[14.5px] leading-relaxed text-ink-body">
        {poe
          ? "Tell us how many cameras, phones or access points you have to power and we will suggest a switch and price it."
          : "Tell us about the site and what you need to connect. We will suggest a model and price it."}
      </p>
    </div>
    <Link
      to={quoteHref(source, subject)}
      className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-brand-700 px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-brand-600"
    >
      Get a recommendation
    </Link>
  </div>
)
