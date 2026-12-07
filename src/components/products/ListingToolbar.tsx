import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react"

export const SORT_OPTIONS = [
  { value: "popularity", label: "Popularity" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name_asc", label: "Name: A to Z" },
] as const

export type SortValue = (typeof SORT_OPTIONS)[number]["value"]
export type ViewMode = "grid" | "list"

export interface FilterChip {
  label: string
  onRemove: () => void
}

interface ListingToolbarProps {
  rangeStart: number
  rangeEnd: number
  total: number
  chips?: FilterChip[]
  onClearAll?: () => void
  sort: SortValue
  onSortChange: (value: SortValue) => void
  view: ViewMode
  onViewChange: (value: ViewMode) => void
  /** Phones: opens the filter drawer. */
  onOpenFilters?: () => void
}

const viewButton = (active: boolean) =>
  `flex h-9 items-center gap-1.5 px-3 text-[13px] transition-colors ${
    active ? "bg-brand-700 text-white" : "text-ink-body hover:bg-fg/[0.05] hover:text-ink"
  }`

/**
 * Results bar, after Microless's search page: the count, the filters in play
 * as removable chips, sort, and a list/grid switch. On phones a Filters
 * button opens the sidebar drawer.
 */
const ListingToolbar = ({
  rangeStart,
  rangeEnd,
  total,
  chips = [],
  onClearAll,
  sort,
  onSortChange,
  view,
  onViewChange,
  onOpenFilters,
}: ListingToolbarProps) => (
  <div className="border-b border-line pb-3">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="tabular text-[14px] text-ink-body" aria-live="polite">
        {total > 0 ? (
          <>
            <span className="font-semibold text-ink">
              {rangeStart}–{rangeEnd}
            </span>{" "}
            of {total} results
          </>
        ) : (
          "No results"
        )}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {onOpenFilters && (
          <button
            type="button"
            onClick={onOpenFilters}
            className="flex h-9 items-center gap-2 rounded-lg px-3 text-[13.5px] font-medium text-ink ring-1 ring-line lg:hidden"
          >
            <SlidersHorizontal size={15} aria-hidden />
            Filters
            {chips.length > 0 && (
              <span className="tabular flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-700 px-1 text-[11px] text-white">
                {chips.length}
              </span>
            )}
          </button>
        )}

        <label className="flex items-center gap-2 text-[13.5px] text-ink-body">
          <span className="hidden sm:inline">Sort by</span>
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value as SortValue)}
            className="h-9 rounded-lg border border-line bg-card px-2.5 text-[13.5px] text-ink focus:border-brand-300 focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <div role="group" aria-label="Layout" className="hidden overflow-hidden rounded-lg ring-1 ring-line sm:flex">
          <button type="button" onClick={() => onViewChange("list")} aria-pressed={view === "list"} className={viewButton(view === "list")}>
            <List size={15} aria-hidden />
            List
          </button>
          <button type="button" onClick={() => onViewChange("grid")} aria-pressed={view === "grid"} className={viewButton(view === "grid")}>
            <LayoutGrid size={15} aria-hidden />
            Grid
          </button>
        </div>
      </div>
    </div>

    {chips.length > 0 && (
      <ul className="mt-3 flex flex-wrap items-center gap-2" aria-label="Active filters">
        {chips.map((chip) => (
          <li key={chip.label}>
            <button
              type="button"
              onClick={chip.onRemove}
              aria-label={`Remove filter: ${chip.label}`}
              className="flex h-8 items-center gap-1.5 rounded-full bg-brand-700/10 pl-3 pr-2 text-[13px] text-ink ring-1 ring-brand-700/30 hover:bg-brand-700/20"
            >
              {chip.label}
              <X size={14} aria-hidden />
            </button>
          </li>
        ))}
        {onClearAll && chips.length > 1 && (
          <li>
            <button type="button" onClick={onClearAll} className="px-2 text-[13px] font-medium text-link hover:underline">
              Clear all
            </button>
          </li>
        )}
      </ul>
    )}
  </div>
)

export default ListingToolbar
