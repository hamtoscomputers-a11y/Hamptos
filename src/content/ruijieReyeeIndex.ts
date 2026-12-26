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
  /** Product photo, for the category page cards. */
  image: string;
  /** Site category hub name (CategoryHub.name). */
  hub: string;
  /** Subcategory slugs (SubCategory.slug) in that hub whose page lists this model; read from the model name. */
  subs?: string[];
}

export const REYEE_LINKS: ReyeeLink[] = [
  { slug: "rg-rap2260g", name: "Ruijie Reyee RG-RAP2260(G) Wi-Fi 6 AX1800 Ceiling Access Point", image: "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-18/202251826473299.jpg", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap2266", name: "Ruijie Reyee RG-RAP2266 Wi-Fi 6 AX3000 Ceiling Access Point", image: "https://eo-sgp-cos.ruijie.com/background/other/2023-05-16/8d65b49286564d1494012cd0a407a380.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap2260h", name: "Ruijie Reyee RG-RAP2260(H) Wi-Fi 6 AX6000 High-Density Ceiling Access Point", image: "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/10-12/2022101229354944.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap2200e", name: "Ruijie Reyee RG-RAP2200(E) Wi-Fi 5 Dual-Band Ceiling Access Point", image: "https://eo-sgp-cos.ruijie.com/background/other/2023-11-16/e4b7da56a06b48cd899c1a8c2ba13685.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap2200f", name: "Ruijie Reyee RG-RAP2200(F) Wi-Fi 5 Dual-Band Ceiling Access Point", image: "https://eo-sgp-cos.ruijie.com/background/other/2023-11-16/5b3f4e7d743f4249be35324f3e3639fd.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap1200f", name: "Ruijie Reyee RG-RAP1200(F) Wi-Fi 5 Wall Plate Access Point", image: "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/6-23/202262359199673.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap6262g", name: "Ruijie Reyee RG-RAP6262(G) Wi-Fi 6 AX1800 Outdoor Omni Access Point", image: "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/8-17/202281731822386.jpg", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap6260h", name: "Ruijie Reyee RG-RAP6260(H) Wi-Fi 6 AX6000 High-Density Outdoor Access Point", image: "https://eo-sgp-cos.ruijie.com/background/other/2025-04-30/Frame%2010-20250430-102101.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap62-od", name: "Ruijie Reyee RG-RAP62-OD Wi-Fi 6 AX3000 Indoor/Outdoor Access Point", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-06-14/2e0cbd7b0d3f4199bb095fbe75532f1b.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap72pro", name: "Ruijie Reyee RG-RAP72Pro Wi-Fi 7 BE5000 Ceiling Access Point", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-08-05/ee811436ed1b4ba7abcc31970a65d323.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-rap72pro-od", name: "Ruijie Reyee RG-RAP72Pro-OD Wi-Fi 7 BE5040 Indoor/Outdoor Access Point", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-11-14/Frame%203-20241114-141614.png", hub: "Wireless", subs: ["access-points"] },
  { slug: "rg-eg105g-p-v3", name: "Ruijie Reyee RG-EG105G-P-V3 5-Port Gigabit Cloud Managed PoE Router", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/232132353c25439d86dd2a3bb9c8ac34.png", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-eg105g-v3", name: "Ruijie Reyee RG-EG105G-V3 5-Port Gigabit Cloud Managed Router", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/520e2284a2c74b028c861b66579c935a.png", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-eg210g-p-v3", name: "Ruijie Reyee RG-EG210G-P-V3 10-Port Gigabit Cloud Managed PoE Router", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-04-08/0c7030d2f7fd4a69a6c65be88da3bada.png", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-eg305gh-p-e", name: "Ruijie Reyee RG-EG305GH-P-E 5-Port Gigabit High-Performance PoE Router", image: "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/7-13/202271341372101.png", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-eg406xs", name: "Ruijie Reyee RG-EG406XS Multi-Gigabit Cloud Managed Router with 10G SFP+", image: "https://eo-sgp-cos.ruijie.com/background/other/2025-09-09/Frame%201-20250909-100402.png", hub: "Routers & Firewalls", subs: ["routers"] },
  { slug: "rg-es206gs-p", name: "Ruijie Reyee RG-ES206GS-P 6-Port Gigabit Smart Cloud Managed PoE Switch", image: "https://eo-sgp-cos.ruijie.com/background/other/2023-08-16/75b3a6fe28f24e829ac863e3b710eb78.png", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es209gc-p", name: "Ruijie Reyee RG-ES209GC-P 9-Port Gigabit Smart Cloud Managed PoE Switch", image: "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-10/202251027525239.png", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es210gs-p", name: "Ruijie Reyee RG-ES210GS-P 10-Port Gigabit Smart Cloud Managed PoE Switch", image: "https://eo-sgp-cos.ruijie.com/background/other/2023-08-16/439f2a83f8fe43ce8165a2ed4c6ce29f.png", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es205gc-p", name: "Ruijie Reyee RG-ES205GC-P 5-Port Gigabit Smart Cloud Managed PoE Switch", image: "https://eo-sgp-cos.ruijie.com/FU/Upload/Product/2022/5-30/20225304963997.png", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es110gs-p-l", name: "Ruijie Reyee RG-ES110GS-P-L 10-Port Gigabit Unmanaged PoE Switch", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/d6d29b6b20c541c8990568b1610c0ddb.jpg", hub: "Network Switches", subs: ["poe-switches", "unmanaged-switches"] },
  { slug: "rg-es118gs-p-l", name: "Ruijie Reyee RG-ES118GS-P-L 18-Port Gigabit Unmanaged PoE Switch", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/c3b08553b5eb41809612aeca9c68a8dd.png", hub: "Network Switches", subs: ["poe-switches", "unmanaged-switches"] },
  { slug: "rg-es220gs-p", name: "Ruijie Reyee RG-ES220GS-P 20-Port Gigabit Smart Cloud Managed PoE Switch", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-01-05/ed8ca5c947234a1b84dea5c94b03ba68.png", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es228gs-lp", name: "Ruijie Reyee RG-ES228GS-LP 28-Port Gigabit Smart Cloud Managed PoE Switch", image: "https://eo-sgp-cos.ruijie.com/background/other/2025-05-15/Frame%201-20250515-092641.png", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es228gs-p", name: "Ruijie Reyee RG-ES228GS-P 28-Port Gigabit Smart Cloud Managed PoE Switch", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-01-05/738c0fbe9bfe4118b8fc9c2ee14764eb.png", hub: "Network Switches", subs: ["poe-switches", "smart-switches"] },
  { slug: "rg-es05g-l", name: "Ruijie Reyee RG-ES05G-L 5-Port Gigabit Unmanaged Desktop Switch", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-02-08/fc29fc9e69414329afea9ebb1bb549e8.jpg", hub: "Network Switches", subs: ["unmanaged-switches"] },
  { slug: "rg-airmetro460g", name: "Ruijie Reyee RG-AirMetro460G 5GHz Outdoor Wireless Bridge CPE", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-06-07/daa9b026d4a7427eba36fb579950b6b4.png", hub: "Wireless", subs: ["wireless-bridges"] },
  { slug: "rg-airmetro550g-b", name: "Ruijie Reyee RG-AirMetro550G-B 5GHz PTMP Base Station", image: "https://eo-sgp-cos.ruijie.com/background/other/2024-06-06/17573b1b7fe14053b5843172b0e985ac.png", hub: "Wireless", subs: ["wireless-bridges"] },
  { slug: "rg-est310-v2", name: "Ruijie Reyee RG-EST310 V2 5GHz Wireless Bridge Kit for CCTV", image: "https://eo-sgp-cos.ruijie.com/background/other/2025-05-20/Frame%202-20250520-145953.png", hub: "Wireless", subs: ["wireless-bridges"] },
  { slug: "rg-poe-af15", name: "Ruijie Reyee RG-POE-AF15 Gigabit PoE Injector, 52V 15.6W", image: "https://eo-sgp-cos.ruijie.com/background/other/2023-10-28/5199a9370eb749238400957046b55bf8.png", hub: "Networking Accessories", subs: ["poe-injectors-power"] },
];

/** Models whose hub matches the hub's name or H1 ("Accessories" hub has H1 "Networking Accessories"). */
export const reyeeLinksInHub = (...hubNames: string[]) =>
  REYEE_LINKS.filter((p) => hubNames.includes(p.hub));

/** Models listed on a subcategory page of the hub. */
export const reyeeLinksInSub = (subSlug: string, ...hubNames: string[]) =>
  reyeeLinksInHub(...hubNames).filter((p) => p.subs?.includes(subSlug));
