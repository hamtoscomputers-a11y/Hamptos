/**
 * The six country landing pages by name and slug only, for the footer, the
 * routes and the pages that link to them. The page copy (~38 KB of source)
 * stays in countryPages.ts, which only the country page chunk loads;
 * src/prerender/entry.tsx fails the build when the two lists differ.
 */
export interface CountryRef {
  slug: string
  country: string
}

export const COUNTRY_INDEX: CountryRef[] = [
  { slug: "kenya", country: "Kenya" },
  { slug: "nigeria", country: "Nigeria" },
  { slug: "ghana", country: "Ghana" },
  { slug: "ethiopia", country: "Ethiopia" },
  { slug: "tanzania", country: "Tanzania" },
  { slug: "uganda", country: "Uganda" },
]
