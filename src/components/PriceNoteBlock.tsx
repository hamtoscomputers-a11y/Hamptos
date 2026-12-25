import { Link } from "react-router-dom"
import type { PriceNote } from "@/content/priceNote"

/** "Prices and quotes" card: what changes the price, and pages to compare. Plain markup, so the prerender renders it too. */
export const PriceNoteCard = ({ note }: { note: PriceNote }) => (
  <div className="rounded-2xl bg-card p-5 ring-1 ring-line md:p-6">
    <h2 className="text-[18px] font-semibold leading-snug text-ink">{note.title}</h2>
    <div className="mt-2 space-y-2.5 text-[14.5px] leading-[1.65] text-ink-body">
      {note.text.map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
    </div>
    {note.links && (
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {note.links.map(([label, href]) => (
          <li key={href}>
            <Link to={href} className="flex min-h-[44px] items-center py-2 text-[14.5px] font-medium text-link hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    )}
  </div>
)
