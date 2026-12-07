import { ArrowRight, FileText, PhoneCall } from "lucide-react"
import { Link } from "react-router-dom"
import HeroSlider, { type Slide } from "../HeroSlider"
import { CONTACT } from "@/components/header/navigation"
import { useWebsiteBrands } from "@/api/hooks/useProducts"
import { readBrands } from "./types"

interface HomeHeroProps {
  slides: Slide[]
  isLoading?: boolean
}

/**
 * The ERP banners are 3:1 with their copy painted in on the left. From `xl`
 * the slider shares the row with the side column, so it deepens slightly to
 * 2.6:1 (a ~13% crop off the artwork's right, where the product shots have
 * room) to give the two side cards enough height. The slider sets the row
 * height; the side column fills it rather than pushing it taller.
 */
const SLIDER_ASPECT = "aspect-[2/1] sm:aspect-[5/2] lg:aspect-[3/1] xl:aspect-[2.6/1]"

const BrandCard = () => {
  const { data, isLoading } = useWebsiteBrands()
  const brands = readBrands(data).filter((brand) => brand.image).slice(0, 6)
  if (!isLoading && brands.length === 0) return null

  return (
    <div className="shrink-0 rounded-xl border border-line bg-card p-4">
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-semibold text-ink">Shop by brand</p>
        <a href="#brands" className="text-[13px] font-semibold text-link hover:underline">
          All brands
        </a>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {isLoading
          ? Array.from({ length: 6 }).map((_, index) => <li key={index} className="h-10 animate-pulse rounded-md bg-white/[0.05]" />)
          : brands.map((brand) => (
              <li key={brand.id}>
                <Link
                  to={`/brand/${brand.id}/products`}
                  className="flex h-10 items-center justify-center rounded-md bg-well px-2 ring-brand-300 transition hover:ring-2"
                  aria-label={`${brand.name} products`}
                >
                  <img src={brand.image} alt="" width={80} height={28} loading="lazy" className="max-h-7 w-auto max-w-full object-contain" />
                </Link>
              </li>
            ))}
      </ul>
    </div>
  )
}

/**
 * Storefront opening, after the Sharaf DG and Amazon homepages: the
 * promotions slider with a side column that answers the two things a trade
 * buyer looks for first — who to ask for a price, and which brands we carry.
 */
const HomeHero = ({ slides, isLoading = false }: HomeHeroProps) => (
  <section aria-label="Promotions" className="pt-4 md:pt-5">
    <div className="container mx-auto grid gap-4 px-4 xl:grid-cols-[minmax(0,1fr)_300px]">
      <HeroSlider slides={slides} isLoading={isLoading} aspectClassName={SLIDER_ASPECT} className="rounded-xl ring-1 ring-line" />

      <div className="relative hidden xl:block">
        <div className="absolute inset-0 flex flex-col gap-4">
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-brand-700/50 bg-gradient-to-br from-brand-700/35 via-card to-card p-5">
          <FileText size={22} className="text-link" aria-hidden />
          <p className="mt-2.5 text-[18px] font-semibold leading-snug text-ink">Equipping an office or a project?</p>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-body">Send the full list and get one quote.</p>
          <div className="mt-4 flex items-center gap-4">
            <Link
              to="/get-quote"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-700 px-4 text-[13.5px] font-semibold text-white hover:bg-brand-600"
            >
              Get a quote
              <ArrowRight size={15} aria-hidden />
            </Link>
            <a href={CONTACT.phoneHref} className="inline-flex items-center gap-1.5 text-[13px] text-ink-body hover:text-ink">
              <PhoneCall size={14} aria-hidden />
              Call sales
            </a>
          </div>
        </div>
        <BrandCard />
        </div>
      </div>
    </div>
  </section>
)

export default HomeHero
