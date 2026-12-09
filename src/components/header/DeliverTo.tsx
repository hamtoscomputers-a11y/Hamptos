import { useEffect, useState } from "react"
import { MapPin } from "lucide-react"
import { useVisitorCountry } from "@/components/quote/useVisitorCountry"

/** Countries HamtoS delivers to, in the order shown in the picker. */
export const DELIVERY_COUNTRIES = [
  { iso: "AE", name: "UAE", full: "United Arab Emirates" },
  { iso: "KE", name: "Kenya", full: "Kenya" },
  { iso: "NG", name: "Nigeria", full: "Nigeria" },
  { iso: "GH", name: "Ghana", full: "Ghana" },
  { iso: "ET", name: "Ethiopia", full: "Ethiopia" },
  { iso: "TZ", name: "Tanzania", full: "Tanzania" },
  { iso: "UG", name: "Uganda", full: "Uganda" },
] as const

export type DeliveryCountry = (typeof DELIVERY_COUNTRIES)[number]

const STORAGE_KEY = "hamtos.deliverTo"
const EVENT = "hamtos:deliverTo"

const byIso = (iso: string | null | undefined) => DELIVERY_COUNTRIES.find((c) => c.iso === iso)

const readStored = () => {
  try {
    return byIso(localStorage.getItem(STORAGE_KEY))
  } catch {
    return undefined
  }
}

/**
 * The delivery country shown in the header: the visitor's own pick if they
 * made one, else their IP country when it is one we deliver to, else UAE.
 */
export const useDeliverTo = (): [DeliveryCountry, (iso: string) => void] => {
  const visitorIso = useVisitorCountry()
  const [picked, setPicked] = useState<DeliveryCountry | undefined>(readStored)

  useEffect(() => {
    const sync = () => setPicked(readStored())
    window.addEventListener(EVENT, sync)
    window.addEventListener("storage", sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener("storage", sync)
    }
  }, [])

  const choose = (iso: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, iso)
    } catch {
      // storage blocked: keep it for this page only
    }
    setPicked(byIso(iso))
    window.dispatchEvent(new Event(EVENT))
  }

  return [picked ?? byIso(visitorIso) ?? DELIVERY_COUNTRIES[0], choose]
}

/** Header "Deliver to" line with a country dropdown. */
export const DeliverToPicker = ({ className = "" }: { className?: string }) => {
  const [country, choose] = useDeliverTo()

  return (
    <label className={`relative shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-1.5 py-1 text-ink hover:bg-fg/[0.06] ${className}`}>
      <MapPin size={20} strokeWidth={1.75} className="text-ink-body" aria-hidden />
      <span className="text-[12px] leading-tight text-ink-body">
        Deliver to
        <span className="block text-[14px] font-semibold text-ink">
          {country.name}
          <span aria-hidden className="ml-1 text-[10px] text-ink-body">▾</span>
        </span>
      </span>
      <select
        aria-label="Deliver to"
        value={country.iso}
        onChange={(event) => choose(event.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        {DELIVERY_COUNTRIES.map((c) => (
          <option key={c.iso} value={c.iso}>
            {c.full}
          </option>
        ))}
      </select>
    </label>
  )
}
