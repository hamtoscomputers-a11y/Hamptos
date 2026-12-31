/**
 * Phase 2 product copy, kept in the frontend because the ERP fields are not
 * writable from here. One file per brand in ./productCopy, one entry per ERP
 * product id, so a product page downloads its own brand's copy and no other. Every fact comes from the
 * manufacturer's own page listed in `source` (checked on the date in
 * `checked`); nothing is taken from the ERP spec table, which was found to be
 * wrong for several products (e.g. #157 OC400, #287 EFG).
 *
 * Rules (HamtoS brief, 9 Dec 2026): no country names in product names or H1s,
 * no invented specs, warranty or delivery promises, no keyword stuffing.
 * Products without an entry keep the ERP copy.
 */

import type { ProductContent } from "./productContentTypes"
import { COPY as dLink } from "./productCopy/dLink"
import { COPY as tpLink } from "./productCopy/tpLink"
import { COPY as ubiquiti } from "./productCopy/ubiquiti"
import { COPY as mikroTik } from "./productCopy/mikroTik"
import { COPY as grandstream } from "./productCopy/grandstream"
import { COPY as dahua } from "./productCopy/dahua"
import { COPY as hikvision } from "./productCopy/hikvision"
import { COPY as huawei } from "./productCopy/huawei"

export { AUTHORIZED_BRANDS, COUNTRIES_SERVED } from "./productContentTypes"
export type { ProductContent, ProductFaq } from "./productContentTypes"

/** Every brand's copy together. For the prerender only: the site loads one brand at a time (useProductContent). */
export const PRODUCT_CONTENT: Record<number, ProductContent> = {
  ...dLink,
  ...tpLink,
  ...ubiquiti,
  ...mikroTik,
  ...grandstream,
  ...dahua,
  ...hikvision,
  ...huawei,
}

export function getProductContent(id: string | number | undefined | null): ProductContent | undefined {
  if (id === undefined || id === null || id === "") return undefined
  return PRODUCT_CONTENT[Number(id)]
}
