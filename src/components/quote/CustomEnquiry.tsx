import { useState, type FormEvent } from "react"
import { Plus, X } from "lucide-react"
import { useQuote } from "./QuoteDialog"

interface Row {
  id: number
  product: string
  quantity: string
}

const MAX_ROWS = 10
const input =
  "h-12 w-full rounded-lg border border-line bg-canvas px-3.5 text-[15px] text-ink placeholder:text-ink-grey focus:border-brand-300 focus:outline-none focus:ring-1 focus:ring-brand-300"

/**
 * For buyers whose product is not on the site: they type what they want, line
 * by line, and the quote form opens with those lines already filled in.
 */
export const CustomEnquiry = ({ title, text }: { title: string; text: string }) => {
  const { openQuote } = useQuote()
  const [rows, setRows] = useState<Row[]>([{ id: 0, product: "", quantity: "" }])

  const edit = (id: number, change: Partial<Row>) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...change } : r)))
  const add = () => setRows((all) => [...all, { id: Math.max(...all.map((r) => r.id)) + 1, product: "", quantity: "" }])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const filled = rows.map((r) => ({ product: r.product.trim(), quantity: r.quantity.trim() })).filter((r) => r.product)
    if (!filled.length) return
    openQuote({
      source: "custom-enquiry",
      productName: filled.map((r) => r.product).join("\n"),
      notes: filled.map((r) => `${r.product} - quantity: ${r.quantity}`).join("\n"),
    })
  }

  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <h2 id="enquiry-heading" className="text-[24px] font-semibold leading-tight text-ink md:text-[30px]">
          {title}
        </h2>
        <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.7] text-ink-body">{text}</p>
      </div>
      <form onSubmit={submit}>
        <div className="hidden gap-3 pb-1.5 text-[13px] font-medium text-ink-body sm:flex" aria-hidden>
          <span className="flex-1">Product</span>
          <span className="w-[110px]">Quantity</span>
          {rows.length > 1 && <span className="w-11" />}
        </div>
        <ul className="space-y-3">
          {rows.map((r, i) => (
            <li key={r.id} className="flex gap-2 sm:gap-3">
              <input
                aria-label={`Product ${i + 1}`}
                required={i === 0}
                maxLength={200}
                value={r.product}
                onChange={(e) => edit(r.id, { product: e.target.value })}
                placeholder="Brand, model or description"
                className={`${input} min-w-0 flex-1`}
              />
              <input
                aria-label={`Quantity ${i + 1}`}
                inputMode="numeric"
                maxLength={12}
                value={r.quantity}
                onChange={(e) => edit(r.id, { quantity: e.target.value })}
                placeholder="Qty"
                className={`${input.replace("w-full", "w-[72px] sm:w-[110px]")} shrink-0`}
              />
              {rows.length > 1 && (
                <button
                  type="button"
                  onClick={() => setRows((all) => all.filter((x) => x.id !== r.id))}
                  aria-label={`Remove product ${i + 1}`}
                  className="flex h-12 w-9 shrink-0 items-center justify-center rounded-lg text-ink-grey hover:bg-fg/[0.05] hover:text-ink sm:w-11"
                >
                  <X size={18} aria-hidden />
                </button>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={add}
            disabled={rows.length >= MAX_ROWS}
            className="inline-flex h-11 items-center gap-1.5 text-[14.5px] font-medium text-link hover:underline disabled:opacity-50"
          >
            <Plus size={17} aria-hidden />
            Add another product
          </button>
          <button type="submit" className="h-12 w-full rounded-lg bg-brand-700 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand-600 sm:w-auto">
            Ask for quotation
          </button>
        </div>
      </form>
    </div>
  )
}
