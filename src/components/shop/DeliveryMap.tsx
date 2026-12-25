import { DUBAI, LAND_PATH, MAP_COUNTRIES, MAP_VIEWBOX } from "./deliveryMapData"

/** Label position, beside the country where it is too small to hold its own name. */
const NAMES: Record<string, { name: string; at: [number, number]; anchor?: "start" | "end" }> = {
  kenya: { name: "Kenya", at: [330, 228], anchor: "start" },
  nigeria: { name: "Nigeria", at: [170, 206] },
  ghana: { name: "Ghana", at: [101, 212] },
  ethiopia: { name: "Ethiopia", at: [276, 158], anchor: "end" },
  tanzania: { name: "Tanzania", at: [326, 264], anchor: "start" },
  uganda: { name: "Uganda", at: [258, 216], anchor: "end" },
}

/** An arc from Dubai, lifted at its middle so six routes do not lie on each other. */
const route = ([x, y]: [number, number]) => {
  const [dx, dy] = DUBAI
  const lift = Math.hypot(dx - x, dy - y) * 0.22
  return `M${dx},${dy}Q${(dx + x) / 2},${(dy + y) / 2 - lift} ${x},${y}`
}

/**
 * Where HamtoS delivers: Dubai and the six African markets. With `active`
 * one country is picked out; without it all six are. For navy surfaces.
 */
export const DeliveryMap = ({ active, className = "" }: { active?: string; className?: string }) => {
  const keys = Object.keys(MAP_COUNTRIES)
  const on = (k: string) => !active || k === active
  return (
    <svg
      viewBox={MAP_VIEWBOX}
      role="img"
      aria-label={active ? `Map: delivery from Dubai to ${NAMES[active]?.name}` : "Map: delivery from Dubai to Kenya, Nigeria, Ghana, Ethiopia, Tanzania and Uganda"}
      className={className}
    >
      <path d={LAND_PATH} fill="#fff" fillOpacity={0.13} />
      {keys.map((k) => (
        <path key={k} d={MAP_COUNTRIES[k].d} fill={on(k) ? "#8fd0ff" : "#fff"} fillOpacity={on(k) ? 1 : 0.22} stroke="#00395d" strokeWidth={1} />
      ))}
      {keys.filter(on).map((k) => (
        <path key={k} d={route(MAP_COUNTRIES[k].c as [number, number])} fill="none" stroke="#fff" strokeWidth={active ? 2 : 1.4} strokeDasharray="4 4" />
      ))}
      <circle cx={DUBAI[0]} cy={DUBAI[1]} r={5} fill="#fff" />
      <text x={DUBAI[0]} y={DUBAI[1] - 12} textAnchor="middle" fill="#fff" fontSize={15} fontWeight={600}>
        Dubai
      </text>
      {keys.filter(on).map((k) => {
        const { name, at, anchor = "middle" } = NAMES[k]
        return (
          <text key={k} x={at[0]} y={at[1]} textAnchor={anchor} fill="#fff" fontSize={active ? 18 : 15} fontWeight={600}>
            {name}
          </text>
        )
      })}
    </svg>
  )
}
