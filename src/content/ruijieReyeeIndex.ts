/**
 * Lightweight list of the Ruijie Reyee model pages (slug, name, site hub), so
 * category hub pages can link to them without loading the full Ruijie content
 * chunk (ruijieReyee.ts, ~100 KB). Must match REYEE_PRODUCTS in
 * ruijieReyee.ts: the prerender build (src/prerender/entry.tsx) fails if the
 * two lists differ.
 */
export interface ReyeeLink {
  slug: string;
  name: string;
  /** Site category hub name (CategoryHub.name). */
  hub: string;
  /** Subcategory slugs (SubCategory.slug) in that hub whose page lists this model; read from the model name. */
  subs?: string[];
}

export const REYEE_LINKS: ReyeeLink[] = [
  { slug: "rg-rap2260g", name: "Ruijie Reyee RG-RAP2260(G) Wi-Fi 6 AX1800 Ceiling Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap2266", name: "Ruijie Reyee RG-RAP2266 Wi-Fi 6 AX3000 Ceiling Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap2260h", name: "Ruijie Reyee RG-RAP2260(H) Wi-Fi 6 AX6000 High-Density Ceiling Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap2200e", name: "Ruijie Reyee RG-RAP2200(E) Wi-Fi 5 Dual-Band Ceiling Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap2200f", name: "Ruijie Reyee RG-RAP2200(F) Wi-Fi 5 Dual-Band Ceiling Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap1200f", name: "Ruijie Reyee RG-RAP1200(F) Wi-Fi 5 Wall Plate Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap6262g", name: "Ruijie Reyee RG-RAP6262(G) Wi-Fi 6 AX1800 Outdoor Omni Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap6260h", name: "Ruijie Reyee RG-RAP6260(H) Wi-Fi 6 AX6000 High-Density Outdoor Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap62-od", name: "Ruijie Reyee RG-RAP62-OD Wi-Fi 6 AX3000 Indoor/Outdoor Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap72pro", name: "Ruijie Reyee RG-RAP72Pro Wi-Fi 7 BE5000 Ceiling Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap72pro-od", name: "Ruijie Reyee RG-RAP72Pro-OD Wi-Fi 7 BE5040 Indoor/Outdoor Access Point", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-eg105g-p-v3", name: "Ruijie Reyee RG-EG105G-P-V3 5-Port Gigabit Cloud Managed PoE Router", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-eg105g-v3", name: "Ruijie Reyee RG-EG105G-V3 5-Port Gigabit Cloud Managed Router", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-eg210g-p-v3", name: "Ruijie Reyee RG-EG210G-P-V3 10-Port Gigabit Cloud Managed PoE Router", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-eg305gh-p-e", name: "Ruijie Reyee RG-EG305GH-P-E 5-Port Gigabit High-Performance PoE Router", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-eg406xs", name: "Ruijie Reyee RG-EG406XS Multi-Gigabit Cloud Managed Router with 10G SFP+", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-es206gs-p", name: "Ruijie Reyee RG-ES206GS-P 6-Port Gigabit Smart Cloud Managed PoE Switch", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es209gc-p", name: "Ruijie Reyee RG-ES209GC-P 9-Port Gigabit Smart Cloud Managed PoE Switch", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es210gs-p", name: "Ruijie Reyee RG-ES210GS-P 10-Port Gigabit Smart Cloud Managed PoE Switch", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es205gc-p", name: "Ruijie Reyee RG-ES205GC-P 5-Port Gigabit Smart Cloud Managed PoE Switch", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es110gs-p-l", name: "Ruijie Reyee RG-ES110GS-P-L 10-Port Gigabit Unmanaged PoE Switch", hub: "Network Switches", subs: ["poe-switches", "unmanaged-switches"] },
  { slug: "rg-es118gs-p-l", name: "Ruijie Reyee RG-ES118GS-P-L 18-Port Gigabit Unmanaged PoE Switch", hub: "Network Switches", subs: ["poe-switches", "unmanaged-switches"] },
  { slug: "rg-es220gs-p", name: "Ruijie Reyee RG-ES220GS-P 20-Port Gigabit Smart Cloud Managed PoE Switch", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es228gs-lp", name: "Ruijie Reyee RG-ES228GS-LP 28-Port Gigabit Smart Cloud Managed PoE Switch", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es228gs-p", name: "Ruijie Reyee RG-ES228GS-P 28-Port Gigabit Smart Cloud Managed PoE Switch", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es05g-l", name: "Ruijie Reyee RG-ES05G-L 5-Port Gigabit Unmanaged Desktop Switch", hub: "Network Switches", subs: ["unmanaged-switches"] },
  { slug: "rg-airmetro460g", name: "Ruijie Reyee RG-AirMetro460G 5GHz Outdoor Wireless Bridge CPE", hub: "Wireless" },
  { slug: "rg-airmetro550g-b", name: "Ruijie Reyee RG-AirMetro550G-B 5GHz PTMP Base Station", hub: "Wireless" },
  { slug: "rg-est310-v2", name: "Ruijie Reyee RG-EST310 V2 5GHz Wireless Bridge Kit for CCTV", hub: "Wireless" },
  { slug: "rg-poe-af15", name: "Ruijie Reyee RG-POE-AF15 Gigabit PoE Injector, 52V 15.6W", hub: "Networking Accessories", subs: ["poe-injectors-power"] },
];

/** Models whose hub matches the hub's name or H1 ("Accessories" hub has H1 "Networking Accessories"). */
export const reyeeLinksInHub = (...hubNames: string[]) =>
  REYEE_LINKS.filter((p) => hubNames.includes(p.hub));

/** Models listed on a subcategory page of the hub. */
export const reyeeLinksInSub = (subSlug: string, ...hubNames: string[]) =>
  reyeeLinksInHub(...hubNames).filter((p) => p.subs?.includes(subSlug));
