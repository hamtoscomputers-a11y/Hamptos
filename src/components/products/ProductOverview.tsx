import { useMemo } from "react"
import PdpSection from "./PdpSection"
import { fixBrandSpelling } from "@/lib/brands"

interface ProductOverviewProps {
  overview?: string
  productDetails?: string
}

/** The text of the first paragraph, or of the whole block when it has none. */
const firstParagraph = (html: string): string => {
  if (typeof DOMParser === "undefined") return ""
  // Cells, rows and list items end with a space so a table or list without
  // paragraphs reads "Ports 24 x 1G Uplinks …" rather than running together.
  const spaced = html.replace(/<\/(td|th|tr|li|h\d|div)>|<br\s*\/?>/gi, (tag) => `${tag} `)
  const doc = new DOMParser().parseFromString(spaced, "text/html")
  const paragraph = doc.querySelector("p")
  return (paragraph?.textContent ?? doc.body.textContent ?? "").replace(/\s+/g, " ").trim()
}

/**
 * Description: the product's own overview, or the opening paragraph of its
 * details when the ERP has no overview. Plain readable prose in the shared
 * card, at a comfortable line length.
 */
const ProductOverview = ({ overview, productDetails }: ProductOverviewProps) => {
  const text = useMemo(() => {
    const own = (overview ?? "").trim()
    if (own) return fixBrandSpelling(firstParagraph(own) || own)
    return productDetails ? fixBrandSpelling(firstParagraph(productDetails)) : ""
  }, [overview, productDetails])

  if (!text) return null

  return (
    <PdpSection id="product-overview" title="Description">
      <p className="max-w-[80ch] text-[15.5px] leading-[1.7] text-ink-body">{text}</p>
    </PdpSection>
  )
}

export default ProductOverview
