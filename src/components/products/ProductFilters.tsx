import { useState, type ReactNode } from "react"
import { ChevronRight, Minus, Plus } from "lucide-react"

interface Option {
  id: string
  name: string
  /** Products in this option, when the ERP reports it. */
  count?: number
}

interface ProductFiltersProps {
  categories: Option[]
  subcategories: Option[]
  brands: (Option & { code: string })[]
  category: string
  subcategory: string
  brand: string
  onCategoryChange: (id: string) => void
  onSubcategoryChange: (id: string) => void
  onBrandChange: (code: string) => void
}

/**
 * A sidebar section. `collapsible` is omitted for the sections the Figma shows
 * without a collapse chip, which then always render open.
 */
const Section = ({
  title,
  children,
  collapsible = false,
}: {
  title: string
  children: ReactNode
  collapsible?: boolean
}) => {
  const [open, setOpen] = useState(true)

  return (
    <div className="border-b border-line pb-4 last:border-b-0 last:pb-0">
      <div className="mb-2.5 flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-ink">{title}</h3>

        {collapsible && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={`${open ? "Collapse" : "Expand"} ${title}`}
            className="flex h-[18px] w-6 items-center justify-center rounded-[3px] bg-surface-chip text-link transition-opacity hover:opacity-80"
          >
            {open ? <Minus size={12} aria-hidden /> : <Plus size={12} aria-hidden />}
          </button>
        )}
      </div>

      {open && children}
    </div>
  )
}

/** Square outline checkbox, sized to the Figma's option rows. */
const CheckOption = ({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (next: boolean) => void
}) => (
  <label className="flex min-h-[34px] cursor-pointer items-center gap-2.5 text-[14px] text-ink-body">
    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      className="h-[18px] w-[18px] shrink-0 cursor-pointer accent-[#0b6fb3]"
    />
    {label}
  </label>
)

/** Filter rail for the category / all-products listing, per the Figma sidebar frame. */
const ProductFilters = ({
  categories,
  subcategories,
  brands,
  category,
  subcategory,
  brand,
  onCategoryChange,
  onSubcategoryChange,
  onBrandChange,
}: ProductFiltersProps) => (
  <div className="flex flex-col gap-4">
    <Section title="Category" collapsible>
      <ul>
        {categories.map((item) => {
          const isActive = category === item.id

          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onCategoryChange(isActive ? "" : item.id)}
                aria-pressed={isActive}
                className={`flex min-h-[34px] w-full items-center justify-between gap-2 text-left text-[14px] transition-colors hover:text-link ${
                  isActive ? "font-semibold text-link" : "text-ink-body"
                }`}
              >
                <span className="truncate">
                  {item.name}
                  {item.count ? <span className="tabular ml-1 text-ink-grey">({item.count})</span> : null}
                </span>
                {isActive && subcategories.length > 0 && (
                  <ChevronRight size={14} className="flex-shrink-0" aria-hidden />
                )}
              </button>

              {/* The Figma nests children under the open category. */}
              {isActive && subcategories.length > 0 && (
                <ul className="mb-1 pl-3">
                  {subcategories.map((sub) => (
                    <li key={sub.id}>
                      <button
                        type="button"
                        onClick={() => onSubcategoryChange(subcategory === sub.id ? "" : sub.id)}
                        aria-pressed={subcategory === sub.id}
                        className={`min-h-[30px] text-left text-[14px] transition-colors hover:text-link ${
                          subcategory === sub.id ? "font-semibold text-link" : "text-ink-grey"
                        }`}
                      >
                        {sub.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </Section>

    <Section title="Brands" collapsible>
      <div>
        {brands.map((item) => (
          <CheckOption
            key={item.id}
            label={item.count ? `${item.name} (${item.count})` : item.name}
            checked={brand === item.code}
            onChange={(next) => onBrandChange(next ? item.code : "")}
          />
        ))}
      </div>
    </Section>

    {/* No price or stock filter: HamtoS is quotation-only (14 Dec 2026). */}

  </div>
)

export default ProductFilters
