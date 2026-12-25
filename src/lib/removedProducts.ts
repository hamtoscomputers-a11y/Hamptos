/**
 * Products taken off the storefront while their record still exists in the ERP,
 * by ERP id. The axios layer drops them from every response, so they cannot
 * appear in a listing, a rail, search or on their own page.
 *
 * All three are test records: 70 = "TEST", 71 = "Test Products new testing",
 * 494 = "asfdafsdf". Remove an id once its ERP record is deleted.
 */
export const REMOVED_PRODUCT_IDS = new Set(["70", "71", "494"])

/** Only product rows carry a `code` next to a name; brands and categories can share an id with a product. */
const isRemovedProduct = (value: unknown): boolean => {
  if (!value || typeof value !== "object") return false
  const row = value as { id?: unknown; name?: unknown; code?: unknown; price?: unknown }
  return "code" in row && "name" in row && "price" in row && REMOVED_PRODUCT_IDS.has(String(row.id))
}

/** A copy of an API payload without the removed products. A removed product answered on its own becomes null. */
export const withoutRemovedProducts = <T,>(payload: T): T => {
  if (Array.isArray(payload)) {
    return payload.filter((item) => !isRemovedProduct(item)).map(withoutRemovedProducts) as T
  }
  if (!payload || typeof payload !== "object") return payload
  if (isRemovedProduct(payload)) return null as T
  return Object.fromEntries(Object.entries(payload).map(([key, value]) => [key, withoutRemovedProducts(value)])) as T
}
