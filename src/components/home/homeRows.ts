/**
 * The homepage's product rows: every category of the site, a few to a row.
 *
 * Light on purpose, because it sits in the main bundle: the products are
 * loaded when a row comes near the screen (see CategoryRow). The build fails
 * if a category here no longer exists, or if one on the site has no row.
 */
export interface HomeRowTab {
  label: string
  /** "hub" or "hub/sub" categories the tab shows, see src/content/categories.ts. */
  cats: string[]
  /** Page behind "See all". */
  href: string
}

export interface HomeRow {
  title: string
  /** What the row opens with. */
  all: Omit<HomeRowTab, "label">
  /** One tab per product type; a row without tabs shows only the mix. */
  tabs: HomeRowTab[]
}

const sub = (hub: string, slug: string, label: string): HomeRowTab => ({ label, cats: [`${hub}/${slug}`], href: `/category/${hub}/${slug}` })

/** A whole hub: its types take turns. The hub itself comes last, for products filed under no type. */
const hubRow = (title: string, hub: string, types: [slug: string, label: string][]): HomeRow => ({
  title,
  all: { cats: [...types.map(([slug]) => `${hub}/${slug}`), hub], href: `/category/${hub}` },
  tabs: types.map(([slug, label]) => sub(hub, slug, label)),
})

const ROUTING = "routers-firewalls"

export const HOME_ROWS = {
  switches: hubRow("Network switches", "network-switches", [
    ["poe-switches", "PoE switches"],
    ["managed-switches", "Managed"],
    ["smart-switches", "Smart"],
    ["unmanaged-switches", "Unmanaged"],
    ["core-aggregation-switches", "Core and 10G"],
    ["cloud-router-switches", "Cloud router switches"],
  ]),
  // No tabs: every product filed under Firewalls is a Huawei USG, so a
  // Firewalls tab would be one brand again. The other brands sell their
  // firewall as a security gateway (Ikshama, 26 Dec 2026: mix the brands).
  firewalls: {
    title: "Firewalls and security gateways",
    all: { cats: [`${ROUTING}/firewalls`, `${ROUTING}/gateways`], href: `/category/${ROUTING}` },
    tabs: [],
  },
  routers: {
    title: "Routers",
    all: { cats: [`${ROUTING}/routers`, `${ROUTING}/wifi-routers`, `${ROUTING}/mobile-routers`], href: `/category/${ROUTING}` },
    tabs: [sub(ROUTING, "routers", "Business routers"), sub(ROUTING, "wifi-routers", "Wi-Fi routers"), sub(ROUTING, "mobile-routers", "4G and 5G routers")],
  },
  wireless: hubRow("Wi-Fi and wireless", "wireless", [
    ["access-points", "Access points"],
    ["wireless-bridges", "Wireless bridges"],
    ["controllers", "Controllers"],
    ["mesh-wifi", "Mesh Wi-Fi"],
    ["range-extenders", "Range extenders"],
    ["wifi-adapters", "Wi-Fi adapters"],
  ]),
  cameras: hubRow("Security cameras and smart home", "smart-home-security", [
    ["security-cameras", "Security cameras"],
    ["video-recorders", "Video recorders"],
    ["smart-home-devices", "Smart home"],
    ["robot-vacuums", "Robot vacuums"],
    ["camera-accessories", "Camera accessories"],
  ]),
  telephony: hubRow("IP phones and telephony", "ip-telephony", [
    ["ip-phones", "IP phones"],
    ["ip-pbx-voip-gateways", "IP PBX and VoIP gateways"],
  ]),
  accessories: hubRow("Networking accessories", "networking-accessories", [
    ["sfp-modules", "SFP modules and cables"],
    ["fiber-media-converters", "Fibre and media converters"],
    ["poe-injectors-power", "PoE injectors and power"],
    ["usb-hubs-adapters", "USB hubs and adapters"],
    ["other-accessories", "Other accessories"],
  ]),
} satisfies Record<string, HomeRow>
