"use client"

import BestSellingSection from "@/components/home/BestSellingSection"
import BrandWall from "@/components/home/BrandWall"
import NewFirewallsSection from "@/components/home/NewFirewallsSection"
import NewServersSection from "@/components/home/NewServersSection"
import NewGatewaysSection from "@/components/home/NewGatewaysSection"
import NewSwitchesSection from "@/components/home/NewSwitchesSection"
import NewWirelessSection from "@/components/home/NewWirelessSection"
import NewsletterPanel from "@/components/home/NewsletterPanel"
import PromoBanner from "@/components/home/PromoBanner"
import PromoTileBand from "@/components/home/PromoTileBand"
import BusinessQuoteBand from "@/components/home/storefront/BusinessQuoteBand"
import ServiceStrip from "@/components/home/storefront/ServiceStrip"
import StorefrontHero from "@/components/home/storefront/StorefrontHero"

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
    <div className="min-h-screen">
      <Seo canonical={`${SITE_URL}/`} jsonLd={homeJsonLd} />
      {/* The page's only h1. The page opens on the range rail and the hero
          artwork, which carries its headline inside the image, so the heading
          is kept for screen readers and crawlers. */}
      <h1 className="sr-only">Hamtos Computers - IT and networking hardware in Dubai</h1>

      {/* Storefront order: ranges and promotions first, the reassurance bar,
          then product rails interleaved with the brand wall, promo artwork and
          the business-quote prompt — so no two rails sit back to back for more
          than one screen. */}
      <StorefrontHero slides={slides} isLoading={slidesLoading} />

      <ServiceStrip />

      <BestSellingSection />

      <NewSwitchesSection />

      <div className="flex flex-col gap-8 bg-surface-band pb-10 pt-6 md:gap-[54px] md:pb-[70px] md:pt-9">
        <BrandWall />
        <NewServersSection />
      </div>

      <NewFirewallsSection />

      <PromoTileBand slides={slides} isLoading={slidesLoading} />

      <BusinessQuoteBand />

      <NewWirelessSection />

      <PromoBanner
        slide={clearanceSlide}
        aspectClassName="aspect-[1300/285]"
        contained
        className="mb-8 md:mb-12"
      />

      <NewGatewaysSection />

      <NewsletterPanel />
    </div>
  )
}

export default Index
