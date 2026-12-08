import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { usePromoBanners } from "@/api/hooks/useProducts"

interface PromoStripProps {
  image?: string
  imageAlt?: string
  lines?: string[]
  tags?: string[]
  cta?: { label: string; href: string }
}

const DEFAULT_LINES = [
  "Connect The Internet More Convenient With Wireless Products.",
  "Choose Various Wireless Products To Build A WiFi Network, Including Access Points, Controllers, Etc.",
]
const DEFAULT_TAGS = ["WiFi 6 AP", "802.11ac Wave 2 AP", "Outdoor AP", "WLAN Controllers"]

/**
 * The product page's promo banner, from the ERP's Promo Banners → product
 * strip: artwork on the left fading into the brand-blue panel, the first line
 * as a headline, the second as supporting text, tags as chips and one CTA.
 */
const PromoStrip = ({ image, imageAlt, lines, tags, cta }: PromoStripProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const { data } = usePromoBanners()
  const banner = data?.product_strip?.[0]

  const resolvedImage = image ?? banner?.image ?? "/promo-strip.png"
  const resolvedAlt = imageAlt ?? banner?.alt ?? ""
  const resolvedLines =
    lines ?? (banner ? ([banner.heading, banner.subheading].filter(Boolean) as string[]) : DEFAULT_LINES)
  const resolvedTags = tags ?? (banner ? banner.tags : DEFAULT_TAGS)
  const resolvedCta = cta ?? {
    label: banner?.button_label || "Check Now",
    href: banner?.link || "/products",
  }
  const showImage = Boolean(resolvedImage) && resolvedImage !== failedSrc
  const [headline, ...rest] = resolvedLines
  // "CHECK NOW" in the ERP reads as shouting on a button; sentence case it.
  const ctaLabel = resolvedCta.label.charAt(0).toUpperCase() + resolvedCta.label.slice(1).toLowerCase()

  return (
    <section className="container mx-auto px-4 pt-5 md:pt-6" aria-label="Featured range">
      <div className="dark brand-surface flex flex-col rounded-2xl md:min-h-[180px] md:flex-row md:items-stretch">
        {showImage && (
          <div className="relative h-[130px] w-full shrink-0 md:h-auto md:w-[300px]">
            <img
              src={resolvedImage}
              alt={resolvedAlt}
              loading="lazy"
              onError={() => setFailedSrc(resolvedImage)}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Fades the artwork into the panel so the two read as one. */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#004672] to-transparent md:bg-gradient-to-l"
              aria-hidden
            />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-5 px-6 py-6 md:flex-row md:items-center md:justify-between md:gap-10 md:px-10">
          <div className="min-w-0 max-w-[760px]">
            {headline && <p className="text-[19px] font-semibold leading-snug text-white md:text-[22px]">{headline}</p>}
            {rest.map((line) => (
              <p key={line} className="mt-1.5 text-[14.5px] leading-relaxed text-white/75">
                {line}
              </p>
            ))}
            {resolvedTags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {resolvedTags.map((tag) => (
                  <li key={tag}>
                    <Link
                      to={`/products?search=${encodeURIComponent(tag)}`}
                      className="inline-flex h-8 items-center rounded-full bg-white/10 px-3.5 text-[13px] font-medium text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/20"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Link
            to={resolvedCta.href}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-white px-6 text-[15px] font-semibold text-[#004672] transition hover:bg-white/90 md:self-center"
          >
            {ctaLabel}
            <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PromoStrip
