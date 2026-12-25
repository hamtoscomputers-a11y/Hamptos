import { Link } from "react-router-dom"
import type { PriceNote } from "@/content/priceNote"

/** Body of a "prices and quotes" block: text, pages to compare, quote button. Plain markup, so the prerender renders it too. */
export const PriceNoteBody = ({ note, quoteHref }: { note: PriceNote; quoteHref: string }) => (
  <div className="max-w-[80ch] text-[15px] leading-[1.7] text-ink-body">
    {note.text.map((p) => (
      <p key={p.slice(0, 32)} className="mt-2 first:mt-0">
        {p}
      </p>
    ))}
    {note.links && (
      <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-[14.5px] sm:grid-cols-2">
        {note.links.map(([label, href]) => (
          <li key={href}>
            <Link to={href} className="text-link hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    )}
    <p className="mt-4">
      <Link
        to={quoteHref}
        className="inline-flex h-10 items-center rounded-full bg-brand-700 px-5 text-[14px] font-semibold text-white hover:bg-brand-600"
      >
        Get a price
      </Link>
    </p>
  </div>
)

/** The same block as a page section, for the category and brand pages. */
export const PriceNoteSection = ({ note, quoteHref }: { note: PriceNote; quoteHref: string }) => (
  <section aria-labelledby="price-note" className="container mx-auto px-4 pt-8">
    <h2 id="price-note" className="mb-2 text-[20px] font-semibold text-ink">
      {note.title}
    </h2>
    <PriceNoteBody note={note} quoteHref={quoteHref} />
  </section>
)
