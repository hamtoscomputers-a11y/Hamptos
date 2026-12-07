/** A brand row from `/website/brands`. Only the fields the storefront reads. */
export interface WebsiteBrand {
  id: string | number
  name: string
  code?: string
  image?: string
}

/** A category row from the ERP category tree. */
export interface ErpCategory {
  id: string
  name: string
  product_count?: number | string
  children?: ErpCategory[]
}

/** The brand list out of the API's `{ data: [...] }` envelope, named rows only. */
export const readBrands = (response: unknown): WebsiteBrand[] => {
  const rows = (response as { data?: unknown } | undefined)?.data
  return Array.isArray(rows) ? (rows as WebsiteBrand[]).filter((brand) => brand?.name) : []
}
