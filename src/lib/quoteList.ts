import { useSyncExternalStore } from "react"

/**
 * Products a visitor has ticked for one combined quotation. This is not a
 * cart: no prices, no quantities charged, no checkout. It only fills the
 * quote form with several product names at once. Kept for the browser session.
 */
export interface QuoteListItem {
  name: string
  image?: string
}

const KEY = "hamtos.quoteList"
const MAX = 40
const EMPTY: QuoteListItem[] = []

let items: QuoteListItem[] = EMPTY
let loaded = false
const listeners = new Set<() => void>()

function load() {
  if (loaded || typeof window === "undefined") return
  loaded = true
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "[]")
    if (Array.isArray(saved)) items = saved.filter((i) => typeof i?.name === "string")
  } catch {
    // Storage blocked or damaged: start empty.
  }
}

function set(next: QuoteListItem[]) {
  items = next
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage blocked: the list lasts until the page is closed.
  }
  listeners.forEach((l) => l())
}

export function toggleQuoteItem(item: QuoteListItem) {
  load()
  set(items.some((i) => i.name === item.name) ? items.filter((i) => i.name !== item.name) : [...items, item].slice(-MAX))
}

export const clearQuoteList = () => set(EMPTY)

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** The current list. Empty in the prerender. */
export const useQuoteList = (): QuoteListItem[] =>
  useSyncExternalStore(
    subscribe,
    () => {
      load()
      return items
    },
    () => EMPTY,
  )
