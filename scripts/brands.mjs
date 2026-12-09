// Brand URL slugs for the build scripts. Keep in step with src/lib/brands.ts.
export const BRAND_SLUGS = {
  21: "d-link",
  26: "tp-link",
  27: "ubiquiti",
  28: "mikrotik",
  29: "grandstream",
  30: "dahua",
  31: "hikvision",
  32: "fanvil",
  33: "huawei",
}

const DISPLAY_NAMES = {
  tplink: "TP-Link", "tp-link": "TP-Link", dlink: "D-Link", "d-link": "D-Link", ubiquiti: "Ubiquiti",
  mikrotik: "MikroTik", grandstream: "Grandstream", hikvision: "Hikvision", dahua: "Dahua",
  huawei: "Huawei", fanvil: "Fanvil",
}

const createSlug = (name) =>
  name.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "")

export const brandDisplayName = (name) => {
  const raw = String(name ?? "").trim()
  return DISPLAY_NAMES[raw.toLowerCase()] ?? raw
}

export const brandSlug = (id, name) => BRAND_SLUGS[String(id)] || (name ? createSlug(brandDisplayName(name)) : "")
