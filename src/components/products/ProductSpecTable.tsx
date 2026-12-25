import { useMemo, useState } from "react"
import { ChevronDown } from "lucide-react"
import PdpSection from "./PdpSection"
import { parseSpecGroups, type SpecGroup } from "./ProductSpecifications"

interface ProductSpecTableProps {
  brand: string
  code: string
  name: string
  sku?: string
  category?: string
  inStock?: boolean
  keyInformation?: string
}

/** Rows shown before "Show all", so a 60-row datasheet does not bury the page. */
const PREVIEW_ROWS = 12

/**
 * Specifications, in one card: a "General" group from fields every product
 * has, then the datasheet groups parsed from the ERP's key-information table.
 *
 * Read as a definition list, label left and value right, with hairlines
 * between rows rather than zebra fills — the striped four-column table this
 * replaces made long datasheets hard to scan. Long sheets open on the first
 * twelve rows with a "Show all" toggle.
 */
const ProductSpecTable = ({ brand, code, name, sku, category, inStock, keyInformation }: ProductSpecTableProps) => {
  const [expanded, setExpanded] = useState(false)

  const groups = useMemo<SpecGroup[]>(() => {
    const general: SpecGroup = {
      title: "General",
      rows: [
        { label: "Brand", value: brand },
        { label: "Model", value: code },
        { label: "Hamtos SKU", value: sku ?? "" },
        { label: "Category", value: category ?? "" },
        { label: "Availability", value: inStock === undefined ? "" : inStock ? "In stock" : "Confirmed on your quote" },
      ].filter((row) => row.value),
    }
    const sheet = keyInformation ? parseSpecGroups(keyInformation).filter((group) => group.rows.length) : []
    return [general, ...sheet.map((group) => ({ ...group, title: group.title || "Technical details" }))]
  }, [brand, code, sku, category, inStock, keyInformation])

  const total = groups.reduce((sum, group) => sum + group.rows.length, 0)
  const collapsible = total > PREVIEW_ROWS + 3

  // Trim the groups to the preview budget, keeping whole groups where they fit.
  const visible = useMemo(() => {
    if (expanded || !collapsible) return groups
    let budget = PREVIEW_ROWS
    const out: SpecGroup[] = []
    for (const group of groups) {
      if (budget <= 0) break
      out.push({ ...group, rows: group.rows.slice(0, budget) })
      budget -= group.rows.length
    }
    return out
  }, [groups, expanded, collapsible])

  return (
    <PdpSection
      id="specifications"
      title={`Specifications for ${name?.trim() || [brand, code].filter(Boolean).join(" ")}`}
      description={`${total} ${total === 1 ? "detail" : "details"} from the manufacturer's datasheet and our catalogue.`}
      flush
    >
      <div className="divide-y divide-line">
        {visible.map((group) => (
          <div key={group.title} className="px-5 py-4 md:px-7 md:py-5">
            <h3 className="text-[15px] font-semibold text-ink">{group.title}</h3>
            <dl className="mt-2 grid gap-x-10 md:grid-cols-2">
              {group.rows.map((row, index) => (
                <div
                  key={`${row.label}-${index}`}
                  className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-t border-line/70 py-2.5 text-[14px] first:border-t-0 md:[&:nth-child(2)]:border-t-0"
                >
                  <dt className="text-ink-body">{row.label}</dt>
                  <dd className="whitespace-pre-line break-words font-medium text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      {collapsible && (
        <div className="border-t border-line px-5 py-3 md:px-7">
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            className="flex items-center gap-1.5 text-[14px] font-semibold text-link hover:underline"
          >
            {expanded ? "Show fewer specifications" : `Show all ${total} specifications`}
            <ChevronDown size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden />
          </button>
        </div>
      )}
    </PdpSection>
  )
}

export default ProductSpecTable
