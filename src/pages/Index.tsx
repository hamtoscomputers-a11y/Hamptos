"use client"

import { AdPair, AdWall } from "@/components/home/HamtosAds"
import CategoryRow from "@/components/home/CategoryRow"
import MoreProducts from "@/components/home/MoreProducts"
import { HOME_ROWS } from "@/components/home/homeRows"
import NewsletterPanel from "@/components/home/NewsletterPanel"
import AboutHamtos from "@/components/home/storefront/AboutHamtos"
import BrandStores from "@/components/home/storefront/BrandStores"
import BusinessQuoteBand from "@/components/home/storefront/BusinessQuoteBand"
import { FIRST_SLIDES } from "@/components/home/HeroSlider"
import HomeHero from "@/components/home/storefront/HomeHero"
import { CategoryCircles, HomeIntro, PopularSearches, RecentlyViewedRail } from "@/components/home/storefront/HomeExtras"
import { ShopCardsTop } from "@/components/home/storefront/ShopCards"
import { CustomEnquiry } from "@/components/quote/CustomEnquiry"
import ServiceStrip from "@/components/home/storefront/ServiceStrip"

import { useWebsiteSlider } from "@/api/hooks/useProducts"
import Seo, { SITE_NAME, SITE_URL } from "@/components/Seo"

const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: "Hamtos Computers Trading LLC",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    email: "info@hamtos.com",
    telephone: "+97142528481",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop No. 14, Gateway Hotel Building",
      addressLocality: "Bur Dubai, Dubai",
      addressCountry: "AE",
    },
    sameAs: [
      "https://www.facebook.com/hamtoscomputers/",
      "https://x.com/HamtosComputers",
      "https://www.linkedin.com/company/hamtos-trading/",
      "https://www.youtube.com/@HamtosComputers",
      "https://www.instagram.com/hamtoscomputers/",
      "https://www.pinterest.com/hamtoscomputers/",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/products?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  },
]

const Index = () => {
  const { data: sliderData } = useWebsiteSlider()
  const slides = sliderData?.data ?? FIRST_SLIDES

  return (
    <div className="min-h-screen bg-canvas">
      <Seo canonical={`${SITE_URL}/`} jsonLd={homeJsonLd} />

      {/* Order, after Amazon and Sharaf DG: the promotions slider, the H1,
          round category buttons, the ask-for-any-product band, Amazon's
          four-card row, reassurance, the visitor's own history, then one
          product row per category broken up by banners and the business
          prompt, a long list from every category, brands, and text for search engines last. The slider shows ERP slides 1–3; the ads
          further down are our own (HamtosAds.tsx) and take nothing from the ERP. */}
      <HomeHero slides={slides} />

      <HomeIntro />

      <CategoryCircles />

      {/* High up on purpose (Ikshama, 25 Dec 2026): buyers should know at once
          that they can ask for products the site does not list. */}
      <div className="mb-8">
        <CustomEnquiry place="the UAE or Africa" delivery="Delivery to Africa in 2–6 business days" />
      </div>

      <ShopCardsTop />

      <ServiceStrip />

      <RecentlyViewedRail />

      {/* One row per category, brands mixed (Ikshama, 26 Dec 2026). */}
      <CategoryRow row={HOME_ROWS.switches} />

      <CategoryRow row={HOME_ROWS.firewalls} tone="blue" />

      <AdPair />

      <CategoryRow row={HOME_ROWS.wireless} />

      <AdWall />

      <CategoryRow row={HOME_ROWS.routers} tone="blue" />

      <CategoryRow row={HOME_ROWS.cameras} />

      <BusinessQuoteBand />

      <CategoryRow row={HOME_ROWS.telephony} />

      <CategoryRow row={HOME_ROWS.accessories} tone="blue" />

      <MoreProducts />

      <BrandStores />

      <PopularSearches />

      <AboutHamtos />

      <NewsletterPanel />
    </div>
  )
}

export default Index
