import { useLocation } from "react-router-dom"
import Seo, { SITE_URL } from "@/components/Seo"
import { CountryShopBody } from "@/components/country/CountryShopBody"
import { getCountryPage, type CountryPage } from "@/content/countryPages"

/** Structured data: WebPage serving the country, plus breadcrumbs. No FAQPage (not eligible for rich results). */
export function countryJsonLd(page: CountryPage) {
  const url = `${SITE_URL}/${page.slug}`
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.metaTitle,
      description: page.metaDescription,
      inLanguage: "en",
      about: { "@type": "Thing", name: "Networking equipment" },
      publisher: {
        "@type": "Organization",
        name: "Hamtos Computers Trading LLC",
        url: SITE_URL,
        areaServed: { "@type": "Country", name: page.country },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.country, item: url },
      ],
    },
  ]
}

/** Route component: the page is picked by its path, so App.tsx needs only the light COUNTRY_INDEX. */
const CountryLandingPage = () => {
  const page = getCountryPage(useLocation().pathname.split("/").filter(Boolean)[0] ?? "")
  if (!page) return null
  return (
    <>
      <Seo title={page.metaTitle} description={page.metaDescription} canonical={`${SITE_URL}/${page.slug}`} jsonLd={countryJsonLd(page)} />
      <CountryShopBody page={page} />
    </>
  )
}

export default CountryLandingPage
