/** Countries for the phone country-code picker. ISO 3166-1 alpha-2 + dialling code. */
export interface DialCountry {
  iso: string
  name: string
  dial: string
}

/** Markets HamtoS sells to, shown first in the picker. */
export const PRIORITY_ISOS = ["AE", "KE", "NG", "GH", "ET", "TZ", "UG"]

/** Used when the visitor's country can't be found or isn't in the list. */
export const FALLBACK_ISO = "AE"

const ALL: DialCountry[] = [
  { iso: "AE", name: "United Arab Emirates", dial: "971" },
  { iso: "KE", name: "Kenya", dial: "254" },
  { iso: "NG", name: "Nigeria", dial: "234" },
  { iso: "GH", name: "Ghana", dial: "233" },
  { iso: "ET", name: "Ethiopia", dial: "251" },
  { iso: "TZ", name: "Tanzania", dial: "255" },
  { iso: "UG", name: "Uganda", dial: "256" },
  { iso: "DZ", name: "Algeria", dial: "213" },
  { iso: "AO", name: "Angola", dial: "244" },
  { iso: "AU", name: "Australia", dial: "61" },
  { iso: "BH", name: "Bahrain", dial: "973" },
  { iso: "BD", name: "Bangladesh", dial: "880" },
  { iso: "BE", name: "Belgium", dial: "32" },
  { iso: "BJ", name: "Benin", dial: "229" },
  { iso: "BW", name: "Botswana", dial: "267" },
  { iso: "BR", name: "Brazil", dial: "55" },
  { iso: "BF", name: "Burkina Faso", dial: "226" },
  { iso: "BI", name: "Burundi", dial: "257" },
  { iso: "CM", name: "Cameroon", dial: "237" },
  { iso: "CA", name: "Canada", dial: "1" },
  { iso: "TD", name: "Chad", dial: "235" },
  { iso: "CN", name: "China", dial: "86" },
  { iso: "CD", name: "Congo (DRC)", dial: "243" },
  { iso: "CG", name: "Congo (Republic)", dial: "242" },
  { iso: "CI", name: "Côte d’Ivoire", dial: "225" },
  { iso: "DJ", name: "Djibouti", dial: "253" },
  { iso: "EG", name: "Egypt", dial: "20" },
  { iso: "ER", name: "Eritrea", dial: "291" },
  { iso: "FR", name: "France", dial: "33" },
  { iso: "GA", name: "Gabon", dial: "241" },
  { iso: "GM", name: "Gambia", dial: "220" },
  { iso: "DE", name: "Germany", dial: "49" },
  { iso: "GN", name: "Guinea", dial: "224" },
  { iso: "IN", name: "India", dial: "91" },
  { iso: "IQ", name: "Iraq", dial: "964" },
  { iso: "IT", name: "Italy", dial: "39" },
  { iso: "JO", name: "Jordan", dial: "962" },
  { iso: "KW", name: "Kuwait", dial: "965" },
  { iso: "LB", name: "Lebanon", dial: "961" },
  { iso: "LS", name: "Lesotho", dial: "266" },
  { iso: "LR", name: "Liberia", dial: "231" },
  { iso: "LY", name: "Libya", dial: "218" },
  { iso: "MG", name: "Madagascar", dial: "261" },
  { iso: "MW", name: "Malawi", dial: "265" },
  { iso: "ML", name: "Mali", dial: "223" },
  { iso: "MU", name: "Mauritius", dial: "230" },
  { iso: "MA", name: "Morocco", dial: "212" },
  { iso: "MZ", name: "Mozambique", dial: "258" },
  { iso: "NA", name: "Namibia", dial: "264" },
  { iso: "NL", name: "Netherlands", dial: "31" },
  { iso: "NE", name: "Niger", dial: "227" },
  { iso: "OM", name: "Oman", dial: "968" },
  { iso: "PK", name: "Pakistan", dial: "92" },
  { iso: "PH", name: "Philippines", dial: "63" },
  { iso: "QA", name: "Qatar", dial: "974" },
  { iso: "RW", name: "Rwanda", dial: "250" },
  { iso: "SA", name: "Saudi Arabia", dial: "966" },
  { iso: "SN", name: "Senegal", dial: "221" },
  { iso: "SC", name: "Seychelles", dial: "248" },
  { iso: "SL", name: "Sierra Leone", dial: "232" },
  { iso: "SG", name: "Singapore", dial: "65" },
  { iso: "SO", name: "Somalia", dial: "252" },
  { iso: "ZA", name: "South Africa", dial: "27" },
  { iso: "SS", name: "South Sudan", dial: "211" },
  { iso: "ES", name: "Spain", dial: "34" },
  { iso: "LK", name: "Sri Lanka", dial: "94" },
  { iso: "SD", name: "Sudan", dial: "249" },
  { iso: "SZ", name: "Eswatini", dial: "268" },
  { iso: "TG", name: "Togo", dial: "228" },
  { iso: "TN", name: "Tunisia", dial: "216" },
  { iso: "TR", name: "Türkiye", dial: "90" },
  { iso: "GB", name: "United Kingdom", dial: "44" },
  { iso: "US", name: "United States", dial: "1" },
  { iso: "YE", name: "Yemen", dial: "967" },
  { iso: "ZM", name: "Zambia", dial: "260" },
  { iso: "ZW", name: "Zimbabwe", dial: "263" },
]

const priority = PRIORITY_ISOS.map((iso) => ALL.find((c) => c.iso === iso)!).filter(Boolean)
const rest = ALL.filter((c) => !PRIORITY_ISOS.includes(c.iso)).sort((a, b) => a.name.localeCompare(b.name))

/** Priority markets first, then everyone else A–Z. */
export const DIAL_COUNTRIES: DialCountry[] = [...priority, ...rest]
export const PRIORITY_COUNT = priority.length

export const findDialCountry = (iso: string | null | undefined): DialCountry | undefined =>
  iso ? DIAL_COUNTRIES.find((c) => c.iso === iso.toUpperCase()) : undefined
