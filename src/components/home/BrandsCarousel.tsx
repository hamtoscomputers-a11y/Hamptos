import { Link } from "react-router-dom"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { useCarouselAutoplay } from "@/hooks/useCarouselAutoplay"
import { useWebsiteBrands } from "@/api/hooks/useProducts"
import { brandDisplayName, brandPath } from "@/lib/brands"

const TITLE = "Brands we carry"
const SUBTITLE = "Explore top trusted brands in IT products, all in one place."
const SKELETON_COUNT = 6

const ARROW =
  "hidden h-9 w-9 border-line bg-raised/95 text-ink shadow-lg shadow-black/40 hover:border-brand-300 hover:bg-raised sm:flex 2xl:bg-card 2xl:shadow-none"

/**
 * Slots per breakpoint, topping out at 6 — below the number of brands, so the
 * rail always has somewhere to scroll. Embla disables the loop (greying out both
 * arrows and stalling autoplay) the moment every slide fits on screen.
 */
const ITEM_BASIS = "basis-1/2 pl-4 sm:basis-1/3 md:basis-1/4 lg:basis-1/6"

/** Brand logo rail, linking into each brand's product listing. */
const BrandsCarousel = () => {
  const { setApi, pauseProps } = useCarouselAutoplay()
  const { data, isLoading, error } = useWebsiteBrands()
  const brands = (data?.data ?? []).filter((brand: any) => brand?.image)

  if (error || (!isLoading && brands.length === 0)) return null

  return (
    <section aria-label={TITLE} className="bg-surface-subtle py-10">
      <div className="container mx-auto px-4">
        <header className="mb-6">
          <h2 className="text-2xl font-semibold text-link">{TITLE}</h2>
          <p className="mt-1 text-sm text-ink">{SUBTITLE}</p>
        </header>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <div key={index} className="h-28 animate-pulse rounded-lg border border-surface-line bg-card" />
            ))}
          </div>
        ) : (
          <Carousel setApi={setApi} opts={{ align: "start", loop: true }} {...pauseProps}>
            <CarouselContent className="-ml-4">
              {brands.map((brand: any) => (
                <CarouselItem key={brand.id} className={ITEM_BASIS}>
                  <Link
                    to={brandPath(brand.id, brand.name)}
                    className="flex h-28 items-center justify-center rounded-lg border border-surface-line bg-card p-4 transition-shadow hover:shadow-md"
                  >
                    <img
                      src={brand.image}
                      alt={brandDisplayName(brand.name)}
                      loading="lazy"
                      className="max-h-16 max-w-full object-contain"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden"
                      }}
                    />
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className={`left-1 2xl:-left-11 ${ARROW}`} />
            <CarouselNext className={`right-1 2xl:-right-11 ${ARROW}`} />
          </Carousel>
        )}
      </div>
    </section>
  )
}

export default BrandsCarousel
