interface GeneralSpecsProps {
  brand: string
  model: string
  sku: string
  category?: string
  inStock: boolean
}

/**
 * The "General" block Microless opens its specifications with: the facts
 * every product has, two to a row, from fields the ERP always returns.
 */
const GeneralSpecs = ({ brand, model, sku, category, inStock }: GeneralSpecsProps) => {
  const rows = [
    ["Brand", brand],
    ["Model", model],
    ["Hamtos SKU", sku],
    ["Category", category],
    ["Availability", inStock ? "In stock" : "Confirmed on your quote"],
  ].filter(([, value]) => Boolean(value)) as [string, string][]

  return (
    <section className="container mx-auto px-4 pt-10" aria-labelledby="general-specs-heading">
      <h2 id="general-specs-heading" className="border-l-[3px] border-brand-700 pl-3 text-[18px] font-semibold leading-tight text-ink md:text-[20px]">
        General
      </h2>
      <dl className="mt-4 grid overflow-hidden rounded-xl bg-card ring-1 ring-line sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="border-b border-line px-4 py-3 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
            <dt className="text-[13px] font-semibold text-ink">{label}</dt>
            <dd className="mt-0.5 text-[14px] text-ink-body">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default GeneralSpecs
