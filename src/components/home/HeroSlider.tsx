import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { useEffect, useState } from "react"
import type { CarouselApi } from "@/components/ui/carousel"
import heroCopies from "@/content/heroSlides.json"
import { useCarouselAutoplay } from "@/hooks/useCarouselAutoplay"

export interface Slide {
  id?: string | number
  image?: string
  title?: string
  link?: string
}

/**
 * Small WebP copies of the ERP slides, served from our own host, so the
 * homepage's largest image does not wait for the ERP. Keyed by the ERP address:
 * a slide changed in the ERP has no copy here and is shown from the ERP as
 * before. The phone file is the left half, the part a phone shows anyway.
 */
const COPIES = new Map(heroCopies.map((c) => [c.image, c]))

/** What the homepage opens with until the ERP has answered. */
export const FIRST_SLIDES: Slide[] = heroCopies.map(({ image }) => ({ image }))

interface HeroSliderProps {
  slides: Slide[]
  isLoading?: boolean
  /**
   * Box ratio for the artwork. Defaults to the full-bleed hero's ratios; the
   * storefront homepage sets the slider inside a narrower centre column and
   * passes its own.
   */
  aspectClassName?: string
  /** Extra classes on the section — corners, margins — for a framed hero. */
  className?: string
}

/**
 * The Figma hero is a 1751x583 frame — a 3:1 ratio that resolves to 576px at
 * the design width. Held only from `lg` up: the ERP's artwork carries its own
 * headline and CTA, and at phone widths 3:1 crops them out, so the ratio
 * deepens as the viewport narrows.
 */
const HERO_ASPECT = "aspect-[2/1] sm:aspect-[5/2] lg:aspect-[3/1]"

/**
 * Well slower than the thin rails: a hero slide carries a headline and a CTA,
 * so it has to stay put long enough to read and click.
 */
const AUTOPLAY_MS = 6000

/**
 * The Figma opens the hero at y=174 against a header that ends at y=166 —
 * a deliberate 8px of white between the category rail and the artwork.
 */
const HEADER_GAP = "mt-2"

/**
 * How many slides the hero takes off the top of `/website/slider`.
 *
 * Slides 4 and 5 in the ERP are the old LG and clearance artwork, taken off
 * the site on 28 Dec 2026. Widening this range would publish them again.
 */
const HERO_SLIDE_COUNT = 3

/**
 * Full-bleed hero carousel. Slides are live content from
 * `/api/v1/website/slider`, so this renders whatever the ERP returns and
 * degrades to a placeholder rather than assuming any slide exists.
 *
 * Image only, with no text layer over it. The Figma draws the headline, body
 * and CTA as separate elements, but every banner the ERP serves already has
 * that copy painted into the artwork, and the endpoint returns no field to
 * source it from — `image`, `link` and `caption` are the whole payload. An
 * overlay would print a second headline and a second button across the first.
 * Marketing controls the whole frame from the ERP admin instead; move the copy
 * back into markup only once the slider payload can carry it.
 */
const HeroSlider = ({
  slides,
  isLoading = false,
  aspectClassName = HERO_ASPECT,
  className = HEADER_GAP,
}: HeroSliderProps) => {
  // Ahead of the early returns below, so the hook order stays stable while the
  // slides are still loading.
  const { setApi, pauseProps } = useCarouselAutoplay(AUTOPLAY_MS)
  const [api, setLocalApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    onSelect()
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  // The slides out of view wait until the page has finished loading.
  const [showAll, setShowAll] = useState(false)
  useEffect(() => {
    const show = () => setShowAll(true)
    if (document.readyState === "complete") {
      const timer = window.setTimeout(show, 1000)
      return () => window.clearTimeout(timer)
    }
    window.addEventListener("load", show, { once: true })
    return () => window.removeEventListener("load", show)
  }, [])

  const visibleSlides = slides.filter((slide) => !!slide.image).slice(0, HERO_SLIDE_COUNT)
    // The ERP holds the same artwork twice under two file names; once is enough.
    .filter((slide, i, all) => {
      const file = COPIES.get(slide.image ?? "")?.wide ?? slide.image
      return all.findIndex((s) => (COPIES.get(s.image ?? "")?.wide ?? s.image) === file) === i
    })

  if (isLoading) {
    return <div className={`w-full animate-pulse bg-surface-accent ${className} ${aspectClassName}`} aria-hidden />
  }

  if (visibleSlides.length === 0) return null

  return (
    <section aria-label="Promotions" className={`overflow-hidden bg-card ${className}`}>
      <Carousel
        setApi={(next) => {
          setApi(next)
          setLocalApi(next)
        }}
        className="w-full"
        opts={{ align: "start", loop: visibleSlides.length > 1 }}
        {...pauseProps}
      >
        <CarouselContent className="ml-0">
          {visibleSlides.map((slide, index) => {
            const copy = COPIES.get(slide.image ?? "")
            return (
            <CarouselItem key={slide.id ?? `slide-${index}`} className="pl-0">
              {index > 0 && !showAll ? (
                <div className={`w-full bg-surface-accent ${aspectClassName}`} aria-hidden />
              ) : (
              <picture>
              {copy && <source media="(max-width: 639px)" srcSet={copy.phone} type="image/webp" />}
              <img
                src={copy?.wide ?? slide.image}
                alt={slide.title || ""}
                // The artwork's headline and CTA sit against the left edge; at
                // sub-`lg` widths the box is proportionally taller than the
                // banner's native 3:1 art, so `object-cover` has to crop
                // width to fill it. Centered cropping trims that copy first —
                // anchoring left instead crops the product photography on the
                // right, which has room to spare.
                className={`w-full object-cover object-left ${aspectClassName}`}
                loading={index === 0 ? "eager" : "lazy"}
                {...(index === 0 ? { fetchpriority: "high" } : {})}
              />
              </picture>
              )}
            </CarouselItem>
            )
          })}
        </CarouselContent>

        {visibleSlides.length > 1 && (
          <>
            <CarouselPrevious className="left-4 border-line bg-raised/90 text-ink hover:bg-raised" />
            <CarouselNext className="right-4 border-line bg-raised/90 text-ink hover:bg-raised" />
            {/* Slide dots, as the Sharaf DG hero carries: where you are in
                the set, and a direct jump to any slide. */}
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5 md:bottom-4">
              {visibleSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Show slide ${index + 1} of ${visibleSlides.length}`}
                  aria-current={index === current ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all ${index === current ? "w-6 bg-white" : "w-1.5 bg-white/45 hover:bg-white/70"}`}
                />
              ))}
            </div>
          </>
        )}
      </Carousel>
    </section>
  )
}

export default HeroSlider
