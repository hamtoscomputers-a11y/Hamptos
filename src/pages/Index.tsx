"use client"

import BestSellingSection from "@/components/home/BestSellingSection"
import NewFirewallsSection from "@/components/home/NewFirewallsSection"
import NewServersSection from "@/components/home/NewServersSection"
import NewGatewaysSection from "@/components/home/NewGatewaysSection"
import NewSwitchesSection from "@/components/home/NewSwitchesSection"
import NewWirelessSection from "@/components/home/NewWirelessSection"
import NewsletterPanel from "@/components/home/NewsletterPanel"
import PromoTileBand from "@/components/home/PromoTileBand"
import AboutHamtos from "@/components/home/storefront/AboutHamtos"
import BrandStores from "@/components/home/storefront/BrandStores"
import BusinessQuoteBand from "@/components/home/storefront/BusinessQuoteBand"
import HomeHero from "@/components/home/storefront/HomeHero"
import { CategoryCircles, HomeIntro, PopularSearches, PromoPair, RecentlyViewedRail } from "@/components/home/storefront/HomeExtras"
import { ShopCardsMore, ShopCardsTop } from "@/components/home/storefront/ShopCards"
import { CustomEnquiry } from "@/components/quote/CustomEnquiry"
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

      {/* Order, after Amazon and Sharaf DG: the promotions slider, the H1,
          round range buttons, the ask-for-any-product band, Amazon's four-card row, reassurance, deals and
          the visitor's own history, best sellers, banners, a second card row,
          brands, then range rails broken up by the business prompt, and text
          for search engines last. The slider shows slides 1–3 and the banner
          pair 4–5, so no artwork repeats. */}
      <HomeHero slides={slides} isLoading={slidesLoading} />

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

      <BestSellingSection />

      <PromoPair left={slides?.[3]} right={clearanceSlide} />

      <ShopCardsMore />

      <BrandStores />

      <NewSwitchesSection />

      <NewServersSection />

      <NewFirewallsSection />

      <BusinessQuoteBand />

      <PromoTileBand slides={slides} isLoading={slidesLoading} />

      <NewWirelessSection />

      <NewGatewaysSection />

      <PopularSearches />

      <AboutHamtos />

      <NewsletterPanel />
    </div>
  )
}

export default Index
