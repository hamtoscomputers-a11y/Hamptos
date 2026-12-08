import { useState } from "react"
import PdpSection from "./PdpSection"

interface ProductDetailsSectionProps {
  code: string
  name: string
  image: string
  photos?: string[]
  productDetails?: string
}

/**
 * Product details: the ERP's long-form write-up beside a second product photo.
 * The text column is held to a readable measure, and lists and headings
 * inside the rich text get proper spacing so long write-ups scan.
 */
const ProductDetailsSection = ({ code, name, image, photos = [], productDetails }: ProductDetailsSectionProps) => {
  const figure = photos[1] || photos[0] || image
  const [hasImage, setHasImage] = useState(Boolean(figure))

  if (!productDetails && !figure) return null

  const label = code && !/^\d+$/.test(code) ? code : name

  return (
    <PdpSection id="product-details" title="Product details" description={`Features and design of the ${label}.`}>
      <div className={`grid gap-6 md:gap-10 ${hasImage && productDetails ? "md:grid-cols-[minmax(0,1fr)_minmax(0,320px)]" : ""}`}>
        {productDetails && (
          <div
            className="max-w-[80ch] text-[15px] leading-[1.7] text-ink-body [&_a]:text-link [&_a]:underline [&_b]:font-semibold [&_b]:text-ink [&_h3]:mb-1 [&_h3]:mt-5 [&_h3]:text-[16px] [&_h3]:font-semibold [&_h3]:text-ink [&_h4]:mt-4 [&_h4]:font-semibold [&_h4]:text-ink [&_li]:mt-1 [&_ol]:mt-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_p:first-child]:mt-0 [&_p]:mt-3 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5 marker:text-ink-grey [&_table]:mt-2 [&_table]:w-full [&_table]:border-collapse [&_td]:border-b [&_td]:border-line [&_td]:py-2.5 [&_td]:pr-4 [&_td]:align-top [&_td:first-child]:w-2/5 [&_td:first-child]:text-ink-grey [&_th]:border-b [&_th]:border-line [&_th]:py-2.5 [&_th]:pr-4 [&_th]:text-left [&_th]:font-semibold [&_th]:text-ink"
            dangerouslySetInnerHTML={{ __html: productDetails }}
          />
        )}
        {hasImage && (
          <figure className="md:order-last md:self-start">
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-white p-5 ring-1 ring-line">
              <img
                src={figure}
                alt={`${name}, front view`}
                loading="lazy"
                onError={() => setHasImage(false)}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <figcaption className="mt-2 text-[13px] text-ink-grey">{label}</figcaption>
          </figure>
        )}
      </div>
    </PdpSection>
  )
}

export default ProductDetailsSection
