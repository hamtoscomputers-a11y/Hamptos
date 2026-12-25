import { Link } from "react-router-dom"
import { Check, ChevronDown, MapPin } from "lucide-react"
import PdpSection from "./PdpSection"
import { AUTHORIZED_BRANDS, COUNTRIES_SERVED, type ProductContent } from "@/content/productContentTypes"
import { brandPath } from "@/lib/brands"
import { quoteHref as buildQuoteHref } from "@/lib/quote"

const PROSE = "max-w-[80ch] text-[15.5px] leading-[1.7] text-ink-body"
const LIST = "mt-3 space-y-2.5 text-[15px] leading-[1.6] text-ink-body"

/**
 * Phase 2 product copy (src/content/productContent.ts), in the brief's order:
 * introduction, overview, key features, technical specifications, benefits,
 * applications, compatibility, why choose it, request a quotation. Plain
 * markup with no browser-only APIs so the prerender can render it too.
 */
export const ProductCopy = ({ content, name }: { content: ProductContent; name: string }) => {
  const quoteHref = buildQuoteHref("ask-for-product", name)
  return (
    <>
      <PdpSection id="product-overview" title={`${content.model} overview`}>
        <div className="grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div className={PROSE}>
            <p className="text-[17px] leading-[1.6] text-ink">{content.intro}</p>
            {content.overview.map((para) => (
              <p key={para.slice(0, 24)} className="mt-3">
                {para}
              </p>
            ))}
          </div>
          <div className="rounded-xl bg-surface-accent/60 px-5 py-5 ring-1 ring-line dark:bg-fg/[0.04]">
            <h3 className="text-[16px] font-semibold text-ink">Key features</h3>
            <ul className={LIST}>
              {content.keyFeatures.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check size={17} className="mt-[4px] shrink-0 text-link" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PdpSection>

      <PdpSection
        id="product-specs"
        title={`${content.model} technical specifications`}
        description={
          <>
            From the manufacturer's official specifications (
            <a href={content.source} target="_blank" rel="noopener nofollow" className="text-link underline">
              {content.brand}{content.source.endsWith(".pdf") ? " datasheet" : " product page"}
            </a>
            ).
          </>
        }
        flush
      >
        <dl className="grid px-5 pb-3 pt-1 text-[14.5px] md:px-7 lg:grid-cols-2 lg:gap-x-12">
          {content.specs.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-line py-3">
              <dt className="text-ink-grey">{label}</dt>
              <dd className="font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </PdpSection>

      <PdpSection id="product-benefits" title={`${content.model} benefits and applications`}>
        <div className="grid gap-x-12 gap-y-7 md:grid-cols-2">
          <div>
            <h3 className="text-[16px] font-semibold text-ink">Main benefits</h3>
            <ul className={LIST}>
              {content.benefits.map((b) => (
                <li key={b} className="flex gap-2.5">
                  <Check size={17} className="mt-[4px] shrink-0 text-link" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[16px] font-semibold text-ink">Applications and use cases</h3>
            <ul className={LIST}>
              {content.useCases.map((u) => (
                <li key={u} className="flex gap-2.5">
                  <MapPin size={16} className="mt-[4px] shrink-0 text-ink-grey" aria-hidden />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-7 grid gap-x-12 gap-y-6 border-t border-line pt-6 text-[15px] leading-[1.65] text-ink-body md:grid-cols-2">
          <div>
            <h3 className="text-[16px] font-semibold text-ink">Compatibility</h3>
            <p className="mt-2">{content.compatibility}</p>
          </div>
          <div>
            <h3 className="text-[16px] font-semibold text-ink">Why choose the {content.model}?</h3>
            <p className="mt-2">{content.whyChoose}</p>
          </div>
        </div>
        <div className={PROSE}>
          {content.related.length > 0 && (
            <p className="mt-5">
              Related:{" "}
              {content.related.map(([label, slug], i) => (
                <span key={slug}>
                  {i > 0 && ", "}
                  <Link to={`/product/${slug}`} className="text-link underline">
                    {label}
                  </Link>
                </span>
              ))}
              {", "}
              <Link to={brandPath(content.brandId, content.brand)} className="text-link underline">
                All {content.brand} products
              </Link>
            </p>
          )}
        </div>
      </PdpSection>

      {/* The request form follows further down (QuotePanel); this line keeps the
          supply terms and a quote link in the prerendered text. */}
      <p className="container mx-auto px-4 pt-5 text-[15px] leading-[1.65] text-ink-body">
        {AUTHORIZED_BRANDS.has(content.brand) ? `HamtoS is an authorized partner for ${content.brand}. ` : ""}
        We supply business customers in {COUNTRIES_SERVED}.{" "}
        <Link to={quoteHref} className="font-semibold text-link underline">
          Ask for a quotation for the {content.model}
        </Link>
        .
      </p>
    </>
  )
}

export const ProductFaqSection = ({ content }: { content: ProductContent }) => (
  <PdpSection id="product-faq" title={`${content.model}: frequently asked questions`}>
    <div className="-my-2 divide-y divide-line">
      {content.faq.map(({ q, a }, i) => (
        <details key={q} open={i === 0} className="group">
          <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-[15.5px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {q}
            <ChevronDown size={18} className="shrink-0 text-ink-grey transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="max-w-[80ch] pb-4 text-[15px] leading-[1.7] text-ink-body">{a}</p>
        </details>
      ))}
    </div>
  </PdpSection>
)
