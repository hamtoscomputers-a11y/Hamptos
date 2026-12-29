import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import { DUBAI, LAND_PATH, MAP_COUNTRIES } from "@/components/shop/deliveryMapData"
import { COUNTRY_INDEX } from "@/content/countryIndex"
import { quoteHref } from "@/lib/quote"

/**
 * HamtoS's own homepage ads (Ikshama, 28 Dec 2026). They replace the stock
 * artwork the ERP served in these places: gaming PCs, a clearance sale and a
 * Black Friday template, none of it sold here and none of it linked.
 *
 * The idea: one PoE switch, and its yellow patch cables run out of the ad into
 * the ads around it, to the phone, access point and camera it powers.
 *
 * Text is real text over cut-out product photos (public/images/ads), so it
 * stays sharp on a phone. Every spec here is on that model's own page. No
 * prices or discounts: the shop sells on quotation.
 */

const NAVY = "#06263B"
const CABLE = "#FFC21A"
const CABLE_EDGE = "#A87400"

const CTA = "inline-flex h-9 w-fit items-center whitespace-nowrap rounded-md px-3.5 text-[13.5px] font-semibold transition-colors"
const CTA_ON_DARK = `${CTA} bg-white text-[#06263B] group-hover:bg-[#FFC21A]`
const CTA_ON_LIGHT = `${CTA} bg-[#06263B] text-white group-hover:bg-[#004672]`

const TILE =
  "group relative block overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#1C8ACF]"

interface CopyProps {
  title: string
  body: string
  className?: string
  /** Narrows the words but not what is under them. */
  copyClassName?: string
  children: ReactNode
}

const Copy = ({ title, body, className = "", copyClassName, children }: CopyProps) => (
  <div className={`relative z-20 flex h-full flex-col justify-between gap-4 p-5 xl:p-6 ${className}`}>
    <div className={copyClassName}>
      <p className="text-balance text-[23px] font-bold leading-[1.1] tracking-[-0.02em] xl:text-[25px]">{title}</p>
      <p className="mt-2 text-[14px] leading-snug opacity-85">{body}</p>
    </div>
    {children}
  </div>
)

/** A cable with a darker edge, so it reads on pale tiles as well as navy ones. */
const Cable = ({ d }: { d: string }) => (
  <>
    <path d={d} stroke={CABLE_EDGE} strokeWidth={8} vectorEffect="non-scaling-stroke" />
    <path d={d} stroke={CABLE} strokeWidth={5} vectorEffect="non-scaling-stroke" />
  </>
)

/** The six countries and their routes from Dubai, for the yellow tile. */
const RouteMap = ({ className }: { className: string }) => (
  <svg viewBox="50 40 372 300" aria-hidden className={className}>
    <path d={LAND_PATH} fill={NAVY} fillOpacity={0.12} />
    {Object.entries(MAP_COUNTRIES).map(([slug, { d, c }]) => (
      <g key={slug}>
        <path d={d} fill={NAVY} stroke={CABLE} strokeWidth={1.5} />
        <path
          d={`M${DUBAI[0]},${DUBAI[1]}Q${(DUBAI[0] + c[0]) / 2},${(DUBAI[1] + c[1]) / 2 - 46} ${c[0]},${c[1]}`}
          fill="none"
          stroke="#fff"
          strokeWidth={2.5}
        />
        <circle cx={c[0]} cy={c[1]} r={4} fill="#fff" />
      </g>
    ))}
    <circle cx={DUBAI[0]} cy={DUBAI[1]} r={9} fill={NAVY} />
    <circle cx={DUBAI[0]} cy={DUBAI[1]} r={3.5} fill="#fff" />
  </svg>
)

/**
 * The five-ad block: a PoE switch and what it runs, then delivery.
 *
 * From `xl` the block keeps one fixed shape (1300 x 576), so the cable drawing
 * laid over it always meets the products. On smaller screens the ads are a
 * plain grid without the cables.
 */
export const AdWall = () => (
  <section aria-label="From HamtoS" className="container mx-auto px-4 pt-10">
    <div className="relative grid auto-rows-[240px] gap-4 md:grid-cols-2 xl:aspect-[1300/576] xl:auto-rows-auto xl:grid-cols-[344fr_220fr_204fr_120fr_348fr] xl:grid-rows-2">
      <Link to="/category/network-switches/poe-switches" className={`${TILE} bg-[#004672] text-white md:col-span-2 xl:col-span-4`}>
        <Copy
          title="One cable for power and data"
          body="The Omada ES228GMP has 24 PoE+ ports. Plug in the phones, access points and cameras, and skip the power sockets."
          className="max-w-[330px] xl:max-w-[38%]"
        >
          <span className={CTA_ON_DARK}>See PoE switches</span>
        </Copy>
        <img
          src="/images/ads/es228gmp.webp"
          alt="TP-Link Omada ES228GMP 28-port PoE+ switch"
          width={880}
          height={220}
          loading="lazy"
          className="absolute -right-24 bottom-5 w-[300px] max-w-none sm:-right-10 sm:bottom-1/4 sm:w-[430px] lg:right-8 xl:bottom-auto xl:right-[4%] xl:top-[24%] xl:w-[56%]"
        />
      </Link>

      <Link to="/category/ip-telephony" className={`${TILE} bg-[#CFE6F5] text-[#06263B]`}>
        <Copy title="A desk phone with no adapter" body="Grandstream GRP2670, 7-inch touchscreen, powered by PoE." className="max-w-[62%] xl:max-w-none">
          <span className={CTA_ON_LIGHT}>See IP phones</span>
        </Copy>
        <img
          src="/images/ads/grp2670.webp"
          alt="Grandstream GRP2670 IP phone"
          width={520}
          height={344}
          loading="lazy"
          className="absolute -right-8 bottom-4 z-10 w-[210px] lg:right-4 xl:-right-[6%] xl:bottom-[4%] xl:w-[62%]"
        />
      </Link>

      <Link to="/category/wireless/access-points" className={`${TILE} bg-[#14699F] text-white`}>
        <Copy title="Wi-Fi from the ceiling" body="Omada EAP773: Wi-Fi 7 on three bands." className="max-w-[58%] xl:max-w-[64%]">
          <span className={CTA_ON_DARK}>See access points</span>
        </Copy>
        <img
          src="/images/ads/eap773.webp"
          alt="TP-Link Omada EAP773 Wi-Fi 7 access point"
          width={476}
          height={475}
          loading="lazy"
          className="absolute -right-10 top-1/2 z-10 w-[190px] -translate-y-1/2 xl:-right-[16%] xl:top-[56%] xl:w-[58%]"
        />
      </Link>

      <Link to="/category/smart-home-security/security-cameras" className={`${TILE} bg-[#06263B] text-white xl:col-span-2`}>
        <Copy title="See who is at the gate" body="VIGI InSight S455, 5MP, colour at night, IP67." className="max-w-[58%] xl:max-w-[52%]">
          <span className={CTA_ON_DARK}>See security cameras</span>
        </Copy>
        <img
          src="/images/ads/insight-s455.webp"
          alt="TP-Link VIGI InSight S455 turret camera"
          width={420}
          height={380}
          loading="lazy"
          className="absolute -right-6 bottom-4 z-10 w-[190px] lg:right-4 xl:bottom-[10%] xl:right-[3%] xl:w-[46%]"
        />
      </Link>

      {/* Not one big link: each country has its own page. */}
      <div className="relative overflow-hidden rounded-xl bg-[#FFC21A] text-[#06263B] xl:col-span-2">
        <Copy title="Dubai to Africa in 2 to 6 business days" body="Pick your country" copyClassName="max-w-[52%] xl:max-w-[44%]">
          <ul className="flex flex-wrap gap-1.5 xl:gap-1 2xl:gap-1.5">
            {COUNTRY_INDEX.map(({ slug, country }) => (
              <li key={slug}>
                <Link
                  to={`/${slug}`}
                  className="inline-flex h-8 items-center rounded-md bg-[#06263B] px-2.5 text-[13px] xl:px-2 2xl:px-2.5 font-semibold text-white transition-colors hover:bg-[#004672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06263B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFC21A]"
                >
                  {country}
                </Link>
              </li>
            ))}
          </ul>
        </Copy>
        <RouteMap className="absolute right-3 top-3 z-10 w-[165px] xl:right-4 xl:w-[250px]" />
      </div>

      <svg aria-hidden viewBox="0 0 1300 576" preserveAspectRatio="none" fill="none" strokeLinecap="round" className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full xl:block">
        <Cable d="M590,182 C590,250 300,210 300,300 C300,360 330,400 290,440" />
        <Cable d="M660,182 C660,270 700,250 700,330 C700,370 690,380 680,410" />
        <Cable d="M740,182 C740,262 880,262 945,215 C985,186 1060,184 1170,192" />
      </svg>
    </div>
  </section>
)

/** Two wide ads side by side: a UniFi access point, and orders in quantity. */
export const AdPair = () => (
  <section aria-label="From HamtoS" className="container mx-auto grid gap-4 px-4 py-6 md:grid-cols-2 md:py-8">
    <Link to="/brand/ubiquiti/u7-pro-max" className={`${TILE} h-[230px] bg-[#DDE9F2] text-[#06263B]`}>
      {/* Coverage rings, centred on the access point. */}
      <svg aria-hidden viewBox="0 0 640 640" className="absolute -right-[230px] top-1/2 h-[640px] w-[640px] -translate-y-1/2 xl:-right-[190px]">
        {[310, 240, 170].map((r, i) => (
          <circle key={r} cx={320} cy={320} r={r} fill="#1C8ACF" fillOpacity={0.12 + i * 0.09} />
        ))}
      </svg>
      <img
        src="/images/ads/u7-pro-max.webp"
        alt="Ubiquiti UniFi U7 Pro Max access point"
        width={495}
        height={495}
        loading="lazy"
        className="absolute -right-[25px] top-1/2 z-10 w-[190px] -translate-y-1/2 lg:right-[-5px] xl:right-[32px]"
      />
      <Copy title="Wi-Fi for a full hall" body="UniFi U7 Pro Max. Wi-Fi 7, rated by Ubiquiti for 500+ devices." className="max-w-[56%] lg:max-w-[52%]">
        <span className={CTA_ON_LIGHT}>See the U7 Pro Max</span>
      </Copy>
    </Link>

    <Link to={quoteHref("home-ad-bulk")} className={`${TILE} h-[230px] bg-[#FFC21A] text-[#06263B]`}>
      {[0, 1, 2, 3, 4].map((n) => (
        <img
          key={n}
          src="/images/ads/es228gmp.webp"
          alt=""
          width={880}
          height={220}
          loading="lazy"
          className="absolute -right-[165px] w-[330px] lg:-right-[110px] max-w-none xl:-right-[50px] xl:w-[370px]"
          style={{ bottom: -18 + n * 43 }}
        />
      ))}
      <Copy title="Order one switch or two hundred" body="Send the list once. We price it as one order." className="max-w-[54%] lg:max-w-[50%]">
        <span className={CTA_ON_LIGHT}>Ask for Quotation</span>
      </Copy>
    </Link>
  </section>
)
