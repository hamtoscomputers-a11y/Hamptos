import { useEffect, useId, useMemo, useRef, useState } from "react"
import { Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useSearchSuggestions } from "@/api/hooks/useProducts"
import type { SearchSuggestion } from "@/api/types"
import { createSlug } from "@/lib/utils"
import { formatAed } from "@/components/home/productCard"

interface SearchBoxProps {
  value: string
  onChange: (value: string) => void
  onSubmit: (event: React.FormEvent) => void
  className?: string
  /** Distinct ids when the box renders twice (desktop and phone). */
  idSuffix?: string
}

/** Waits for typing to pause before asking the backend for suggestions. */
const useDebounced = (value: string, ms: number) => {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), ms)
    return () => window.clearTimeout(timer)
  }, [value, ms])
  return debounced
}

/**
 * The suggestions endpoint has answered in two shapes over time — bare, and
 * wrapped in the API's usual `data` envelope — so read either.
 */
const readSuggestions = (response: unknown): SearchSuggestion[] => {
  const body = response as { suggestions?: SearchSuggestion[]; data?: { suggestions?: SearchSuggestion[] } }
  return body?.suggestions ?? body?.data?.suggestions ?? []
}

const SUGGESTION_LIMIT = 6

/**
 * Header search with type-ahead product suggestions, marketplace style.
 *
 * A combobox per the ARIA pattern: arrows move through the list, Enter opens
 * the highlighted product or, with nothing highlighted, runs a full search.
 * Suggestions are only asked for after two characters and a 250ms pause, to
 * keep load off the shared-hosting backend.
 */
const SearchBox = ({ value, onChange, onSubmit, className = "", idSuffix = "" }: SearchBoxProps) => {
  const navigate = useNavigate()
  const listId = useId()
  const wrapper = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)

  const query = useDebounced(value.trim(), 250)
  const { data } = useSearchSuggestions(query, SUGGESTION_LIMIT, "products")
  const suggestions = useMemo(
    () => readSuggestions(data).filter((item) => item?.text).slice(0, SUGGESTION_LIMIT),
    [data],
  )
  const showList = open && value.trim().length >= 2 && suggestions.length > 0

  useEffect(() => setActive(-1), [query])

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", onPointer)
    return () => document.removeEventListener("pointerdown", onPointer)
  }, [])

  const openSuggestion = (item: SearchSuggestion) => {
    setOpen(false)
    navigate(`/product/${createSlug(item.text)}`, { state: { productId: item.id } })
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showList) return
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActive((index) => (index + 1) % suggestions.length)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActive((index) => (index <= 0 ? suggestions.length - 1 : index - 1))
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault()
      openSuggestion(suggestions[active])
    } else if (event.key === "Escape") {
      setOpen(false)
    }
  }

  const inputId = `site-search${idSuffix}`

  return (
    <form
      ref={wrapper}
      role="search"
      className={`relative ${className}`}
      onSubmit={(event) => {
        setOpen(false)
        onSubmit(event)
      }}
    >
      <label htmlFor={inputId} className="sr-only">
        Search products
      </label>
      <div className="page-theme flex h-11 overflow-hidden rounded-lg border border-white/15 bg-card transition-colors focus-within:border-brand-300 focus-within:ring-2 focus-within:ring-brand-300/60">
        <Search size={18} className="ml-3.5 shrink-0 self-center text-ink-grey" aria-hidden />
        <input
          id={inputId}
          type="search"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          value={value}
          onChange={(event) => {
            onChange(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search switches, firewalls, model numbers…"
          className="min-w-0 flex-1 !bg-transparent px-3 text-[15px] text-ink placeholder:text-ink-grey focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="submit"
          className="shrink-0 bg-brand-400 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
        >
          Search
        </button>
      </div>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Product suggestions"
          className="page-theme absolute inset-x-0 top-full z-[120] mt-2 overflow-hidden rounded-xl border border-line bg-raised py-1 text-ink shadow-2xl shadow-black/25"
        >
          {suggestions.map((item, index) => {
            const price = Number(item.promo_price) > 0 ? Number(item.promo_price) : Number(item.price)
            return (
              <li
                key={`${item.id}-${index}`}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === active}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => openSuggestion(item)}
                onPointerEnter={() => setActive(index)}
                className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${index === active ? "bg-fg/[0.06]" : ""}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md bg-well">
                  {item.image_url && (
                    <img src={item.image_url} alt="" width={44} height={44} className="h-full w-full object-contain" loading="lazy" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-1 text-[14px] text-ink">{item.text}</span>
                  {item.code && <span className="block text-[12px] text-ink-grey">Model {item.code}</span>}
                </span>
                {price > 0 && (
                  <span className="tabular shrink-0 text-[13px] font-semibold text-ink">AED {formatAed(price)}</span>
                )}
              </li>
            )
          })}
          <li role="presentation" className="border-t border-line px-3 pb-1 pt-2">
            <button
              type="submit"
              onPointerDown={(event) => event.preventDefault()}
              className="w-full rounded-md px-2 py-1.5 text-left text-[13px] font-medium text-link hover:bg-fg/[0.06]"
            >
              See all results for “{value.trim()}”
            </button>
          </li>
        </ul>
      )}
    </form>
  )
}

export default SearchBox
