import HeroSlider, { type Slide } from "../HeroSlider"

interface HomeHeroProps {
  slides: Slide[]
  isLoading?: boolean
}

/**
 * Full-width promotions slider, as Amazon and Sharaf DG open their homepages.
 * The ERP's banners are 3:1 with their copy painted in on the left, so 3:1 is
 * held from `lg` up and the box deepens on smaller screens, cropping from the
 * right where the product photography has room to spare.
 */
const HomeHero = ({ slides, isLoading = false }: HomeHeroProps) => (
  <div className="container mx-auto px-4 pt-4 md:pt-5">
    <HeroSlider
      slides={slides}
      isLoading={isLoading}
      aspectClassName="aspect-[2/1] sm:aspect-[5/2] lg:aspect-[3/1]"
      className="rounded-xl"
    />
  </div>
)

export default HomeHero
