import { useEffect, useState } from "react"
import { FALLBACK_ISO, findDialCountry } from "./countryCodes"

const CACHE_KEY = "hamtos.visitorCountry"
const TIMEOUT_MS = 2500

/** Time zones of the priority markets, used when the IP lookup fails. */
const TZ_TO_ISO: Record<string, string> = {
  "Asia/Dubai": "AE",
  "Africa/Nairobi": "KE",
  "Africa/Lagos": "NG",
  "Africa/Accra": "GH",
  "Africa/Addis_Ababa": "ET",
  "Africa/Dar_es_Salaam": "TZ",
  "Africa/Kampala": "UG",
}

const fetchText = async (url: string): Promise<string> => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(url, { signal: controller.signal, credentials: "omit" })
    if (!response.ok) throw new Error(String(response.status))
    return (await response.text()).trim()
  } finally {
    window.clearTimeout(timer)
  }
}

/** Two free, key-less, CORS-enabled lookups; the first that answers wins. */
const lookups: Array<() => Promise<string>> = [
  async () => JSON.parse(await fetchText("https://get.geojs.io/v1/ip/country.json")).country,
  () => fetchText("https://ipapi.co/country/"),
]

const fromTimeZone = (): string | undefined => {
  try {
    return TZ_TO_ISO[Intl.DateTimeFormat().resolvedOptions().timeZone]
  } catch {
    return undefined
  }
}

let pending: Promise<string> | null = null

const detect = async (): Promise<string> => {
  for (const lookup of lookups) {
    try {
      const iso = (await lookup())?.toUpperCase()
      if (findDialCountry(iso)) return iso
    } catch {
      // try the next one
    }
  }
  return fromTimeZone() ?? FALLBACK_ISO
}

/**
 * The visitor's country (ISO code) from their IP, looked up in the browser.
 * Starts as the time-zone guess (or UAE) so the form is usable at once, then
 * updates when the lookup answers. Cached for the browser session.
 */
export const useVisitorCountry = (): string => {
  const [iso, setIso] = useState<string>(() => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY)
      if (cached && findDialCountry(cached)) return cached
    } catch {
      // storage blocked
    }
    return fromTimeZone() ?? FALLBACK_ISO
  })

  useEffect(() => {
    let active = true
    try {
      if (sessionStorage.getItem(CACHE_KEY)) return
    } catch {
      // storage blocked: look up anyway
    }
    pending ??= detect()
    pending.then((found) => {
      try {
        sessionStorage.setItem(CACHE_KEY, found)
      } catch {
        // ignore
      }
      if (active) setIso(found)
    })
    return () => {
      active = false
    }
  }, [])

  return iso
}
