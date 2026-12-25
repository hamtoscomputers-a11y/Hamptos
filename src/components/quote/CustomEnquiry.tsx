import { useState, type FormEvent } from "react"
import { ArrowRight, BadgeCheck, PackageSearch, Plus, Truck, X } from "lucide-react"
import { useQuote } from "./QuoteDialog"

interface Row {
  id: number
  product: string
  quantity: string
}

const MAX_ROWS = 10
/** Things buyers ask for that are easy to miss on the site. A tap writes one into the list. */
const EXAMPLES = ["Rack servers", "IP phones", "SFP modules", "Firewall licences"]

const input =
  "h-12 w-full rounded-lg border border-line bg-canvas px-3.5 text-[15px] text-ink placeholder:text-ink-grey focus:border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-300"

/**
 * Full-width band for buyers whose product is not on the site: they write a
 * list, line by line, and the quote form opens with those lines filled in.
 */
export const CustomEnquiry = ({ place, delivery }: { /** Where we deliver, as it reads after "deliver to". */ place: string; /** Delivery line under the text. */ delivery: string }) => {
  const { openQuote } = useQuote()
  const [rows, setRows] = useState<Row[]>([{ id: 0, product: "", quantity: "" }])

  const nextId = (all: Row[]) => Math.max(...all.map((r) => r.id)) + 1
  const edit = (id: number, change: Partial<Row>) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...change } : r)))
  const add = () => setRows((all) => [...all, { id: nextId(all), product: "", quantity: "" }])

  const used = (example: string) => rows.some((r) => r.product.trim() === example)
  const addExample = (example: string) =>
    setRows((all) => {
      const empty = all.find((r) => !r.product.trim())
      if (empty) return all.map((r) => (r === empty ? { ...r, product: example } : r))
      return all.length < MAX_ROWS ? [...all, { id: nextId(all), product: example, quantity: "" }] : all
    })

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
    <section id="enquiry" aria-labelledby="enquiry-heading" className="brand-surface scroll-mt-28">
      <div className="container mx-auto grid items-center gap-x-16 gap-y-8 px-4 py-10 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <h2 id="enquiry-heading" className="text-balance text-[28px] font-bold leading-[1.12] text-white md:text-[40px]">
            Want a product that is not listed?
          </h2>
          <p className="mt-4 max-w-[46ch] text-balance text-[16.5px] leading-[1.6] text-white/90 md:text-[18px]">
            Tell us what it is. We will find it, price it and deliver it to {place}.
          </p>
          <ul className="mt-6 space-y-3 text-[15px] leading-snug text-white/85">
            {[
              { icon: PackageSearch, text: "We can supply more than you see on the site" },
              { icon: BadgeCheck, text: "Authorized partner for the brands we sell" },
              { icon: Truck, text: delivery },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon size={20} className="shrink-0 text-[#7cc4f5]" aria-hidden />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} className="rounded-2xl bg-card shadow-[0_24px_60px_-20px_rgb(0_14_28/0.65)]">
          <div className="px-4 pb-5 pt-5 sm:px-7 sm:pt-6">
            <p className="text-[18px] font-semibold text-ink">Write your list</p>
            <ol className="mt-4 space-y-2.5">
              {rows.map((r, i) => (
                <li key={r.id} className="flex items-center gap-2 sm:gap-3">
                  <span className="tabular hidden w-4 shrink-0 text-right text-[14px] text-ink-grey sm:block" aria-hidden>
                    {i + 1}
                  </span>
                  <input
                    aria-label={`Product ${i + 1}`}
                    required={!rows.some((x) => x.product.trim())}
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
                    className={`${input.replace("w-full", "w-[68px] sm:w-[84px]")} shrink-0`}
                  />
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setRows((all) => all.filter((x) => x.id !== r.id))}
                      aria-label={`Remove product ${i + 1}`}
                      className="flex h-12 w-8 shrink-0 items-center justify-center rounded-lg text-ink-grey hover:bg-fg/[0.05] hover:text-ink"
                    >
                      <X size={18} aria-hidden />
                    </button>
                  )}
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={add}
              disabled={rows.length >= MAX_ROWS}
              className="mt-1.5 inline-flex h-11 items-center gap-1.5 text-[14.5px] font-medium text-link hover:underline disabled:opacity-50 sm:ml-7"
            >
              <Plus size={17} aria-hidden />
              Add another product
            </button>

            <div className="mt-2 flex flex-wrap items-center gap-2" role="group" aria-label="Add an example to the list">
              <span className="text-[13.5px] text-ink-grey">For example</span>
              {EXAMPLES.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => addExample(e)}
                  disabled={used(e)}
                  className="h-9 rounded-full px-3.5 text-[13.5px] text-ink-body ring-1 ring-inset ring-line transition hover:text-ink hover:ring-brand-300 disabled:opacity-45"
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t-2 border-dashed border-line px-4 py-5 sm:px-7">
            <button
              type="submit"
              className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-6 text-[16px] font-semibold text-white transition-colors hover:bg-brand-600"
            >
              Ask for quotation
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
            <p className="mt-3 text-center text-[13.5px] text-ink-grey">Next we ask for your name, phone and email so we can send the price.</p>
          </div>
        </form>
      </div>
    </section>
  )
}
