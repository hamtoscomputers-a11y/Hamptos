/**
 * Small drawings for the category pages' buying advice. Each one shows a fact
 * already stated in that page's text; none of them describes a single product
 * except the firewall chart, whose two figures are Huawei's for the USG6000E-S03.
 */
import type { ReactNode } from "react"

const Figure = ({ title, note, children }: { title: string; note: string; children: ReactNode }) => (
  <figure className="rounded-2xl bg-card p-5 ring-1 ring-line md:p-6">
    <figcaption className="text-[16px] font-semibold text-ink">{title}</figcaption>
    <div className="mt-4">{children}</div>
    <p className="mt-4 text-[13.5px] leading-relaxed text-ink-body">{note}</p>
  </figure>
)

const Bar = ({ label, value, width, strong = false }: { label: string; value: string; width: string; strong?: boolean }) => (
  <div>
    <div className="flex items-baseline justify-between gap-3 text-[14px]">
      <span className="text-ink-body">{label}</span>
      <span className="tabular font-semibold text-ink">{value}</span>
    </div>
    <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-fg/[0.07]">
      <div className={`h-full rounded-full ${strong ? "bg-brand-700 dark:bg-brand-400" : "bg-brand-400"}`} style={{ width }} />
    </div>
  </div>
)

/** Watts per port of the three PoE standards, to scale against 60 W. */
export const PoeLadder = () => (
  <Figure title="Watts each PoE port can give" note="Match the port to the device. Passive 24 V PoE, used by some outdoor radios, is a separate system and needs its own switch or injector.">
    <div className="space-y-4">
      <Bar label="PoE, 802.3af" value="up to 15.4 W" width="25.7%" />
      <Bar label="PoE+, 802.3at" value="up to 30 W" width="50%" />
      <Bar label="PoE++, 802.3bt" value="60 W or more" width="100%" strong />
    </div>
  </Figure>
)

export const FirewallThroughput = () => (
  <Figure title="Why the inspection figure matters" note="Huawei's own ratings for the USG6000E-S03 (02355YXH). Size a firewall on the lower one, because that is the speed you get with protection running.">
    <div className="space-y-4">
      <Bar label="Plain firewall" value="5 Gbit/s" width="100%" />
      <Bar label="With application control, IPS and antivirus" value="650 Mbit/s" width="13%" strong />
    </div>
  </Figure>
)

const PortRow = ({ count, rows, label, use }: { count: number; rows: 1 | 2; label: string; use: string }) => {
  const perRow = count / rows
  const w = perRow * 9 + 6
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
      <svg viewBox={`0 0 ${w} ${rows * 9 + 5}`} width={w} height={rows * 9 + 5} className="shrink-0" aria-hidden>
        <rect width={w} height={rows * 9 + 5} rx="2.5" className="fill-brand-700 dark:fill-brand-500" />
        {Array.from({ length: count }, (_, i) => (
          <rect key={i} x={4 + (i % perRow) * 9} y={4 + Math.floor(i / perRow) * 9} width="7" height="6" rx="1" fill="#fff" fillOpacity="0.88" />
        ))}
      </svg>
      <span className="text-[14px] text-ink-body">
        <span className="font-semibold text-ink">{label}</span> {use}
      </span>
    </li>
  )
}

export const PortSizes = () => (
  <Figure title="How many ports, and where the switch goes" note="Count the devices you will plug in, then leave a few ports spare.">
    <ul className="space-y-3.5">
      <PortRow count={8} rows={1} label="5 to 8 ports" use="sit on a desk or shelf" />
      <PortRow count={16} rows={2} label="16 ports" use="desk or rack" />
      <PortRow count={24} rows={2} label="24 ports" use="fit a 19-inch rack" />
      <PortRow count={48} rows={2} label="48 ports" use="fit a 19-inch rack" />
    </ul>
  </Figure>
)

const Node = ({ x, y, w, label, strong }: { x: number; y: number; w: number; label: string; strong?: boolean }) => (
  <g>
    <rect x={x} y={y} width={w} height="30" rx="6" className={strong ? "fill-brand-700 dark:fill-brand-400" : "fill-card stroke-brand-400"} strokeWidth="1.5" />
    <text x={x + w / 2} y={y + 19.5} textAnchor="middle" fontSize="12.5" className={strong ? "fill-white font-semibold" : "fill-ink"}>
      {label}
    </text>
  </g>
)

/** Where traffic between two VLANs goes: through a router, or inside the switch. */
export const LayerDiagram = () => (
  <Figure title="Staff to cameras: Layer 2 against Layer 3" note="On a Layer 2 switch, traffic between two VLANs climbs to a router and back. A Layer 3 switch routes it itself.">
    <svg viewBox="0 0 400 178" className="w-full max-w-[460px]" role="img" aria-label="On Layer 2 the router joins the staff and camera VLANs. On Layer 3 the switch does.">
      <g className="stroke-brand-400" strokeWidth="2" fill="none">
        <path d="M95 42V74M50 104V136M140 104V136" />
        <path d="M260 104V136M350 104V136" />
      </g>
      <Node x={45} y={12} w={100} label="Router" strong />
      <Node x={10} y={74} w={170} label="Layer 2 switch" />
      <Node x={10} y={136} w={80} label="Staff" />
      <Node x={100} y={136} w={80} label="Cameras" />
      <Node x={220} y={74} w={170} label="Layer 3 switch" strong />
      <Node x={220} y={136} w={80} label="Staff" />
      <Node x={310} y={136} w={80} label="Cameras" />
    </svg>
  </Figure>
)
