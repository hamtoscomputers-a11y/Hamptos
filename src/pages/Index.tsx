"use client"

import BestSellingSection from "@/components/home/BestSellingSection"
import NewFirewallsSection from "@/components/home/NewFirewallsSection"
import NewServersSection from "@/components/home/NewServersSection"
import NewGatewaysSection from "@/components/home/NewGatewaysSection"
import NewSwitchesSection from "@/components/home/NewSwitchesSection"
import NewWirelessSection from "@/components/home/NewWirelessSection"
import NewsletterPanel from "@/components/home/NewsletterPanel"
import PromoBanner from "@/components/home/PromoBanner"
import PromoTileBand from "@/components/home/PromoTileBand"
import AboutHamtos from "@/components/home/storefront/AboutHamtos"
import BrandStores from "@/components/home/storefront/BrandStores"
import BusinessQuoteBand from "@/components/home/storefront/BusinessQuoteBand"
import DealsRail from "@/components/home/storefront/DealsRail"
import HomeHero from "@/components/home/storefront/HomeHero"
import RangeTiles from "@/components/home/storefront/RangeTiles"
import ServiceStrip from "@/components/home/storefront/ServiceStrip"

import { usePromoBanners, useWebsiteSlider } from "@/api/hooks/useProducts"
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
    sameAs: ["https://www.facebook.com/hamtoscomputers/", "https://x.com/HamtosComputers"],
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
  const { data: sliderData, isLoading: slidesLoading } = useWebsiteSlider()
  const slides = sliderData?.data ?? []

  /**
   * The clearance banner's own artwork, from the Promo Banners block.
   *
   * Falls back to the fifth slider row, which is where it used to come from —
   * and which the tile band above also drew, so the same picture appeared
   * twice on one screen. Filling in the block separates them.
   */
  const { data: promoBanners } = usePromoBanners()
  const clearance = (promoBanners?.home_clearance_banner ?? []).find((banner) => banner.image)
  const clearanceSlide = clearance
    ? { image: clearance.image as string, link: clearance.link ?? "", caption: clearance.alt ?? "" }
    : slides?.[4]

  return (
    <div className="min-h-screen bg-canvas">
      <Seo canonical={`${SITE_URL}/`} jsonLd={homeJsonLd} />

      {/* Order, after the reference marketplaces: promotions, then what the
          shop sells (the visible H1 and range cards), reassurance, deals and
          best sellers, brands, then range rails broken up by the business
          prompt and banner, and a text section for search engines last. */}
      <HomeHero slides={slides} isLoading={slidesLoading} />

      <RangeTiles />

      <ServiceStrip />

      <DealsRail />

      <BestSellingSection />

      <BrandStores />

      <NewSwitchesSection />

      <NewServersSection />

      <NewFirewallsSection />

      <BusinessQuoteBand />

      <PromoTileBand slides={slides} isLoading={slidesLoading} />

      <NewWirelessSection />

      <PromoBanner
        slide={clearanceSlide}
        aspectClassName="aspect-[1300/285]"
        contained
        className="mb-8 md:mb-12"
      />

      <NewGatewaysSection />

      <AboutHamtos />

      <NewsletterPanel />
    </div>
  )
}

export default Index
