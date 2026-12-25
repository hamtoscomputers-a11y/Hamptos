import { Link } from "react-router-dom"
import PdpSection from "./PdpSection"
import { AUTHORIZED_BRANDS, COUNTRIES_SERVED, type ProductContent } from "@/content/productContentTypes"
import { brandPath } from "@/lib/brands"
import { quoteHref as buildQuoteHref } from "@/lib/quote"

const PROSE = "max-w-[80ch] text-[15.5px] leading-[1.7] text-ink-body"
const LIST = "mt-2 list-disc space-y-1 pl-5 marker:text-ink-grey"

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
        <div className={PROSE}>
          <p>{content.intro}</p>
          {content.overview.map((para) => (
            <p key={para.slice(0, 24)} className="mt-3">
              {para}
            </p>
          ))}
          <h3 className="mt-6 text-[16px] font-semibold text-ink">Key features</h3>
          <ul className={LIST}>
            {content.keyFeatures.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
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
        <table className="w-full border-collapse text-[14.5px]">
          <tbody>
            {content.specs.map(([label, value]) => (
              <tr key={label} className="border-b border-line last:border-0">
                <th scope="row" className="w-2/5 px-5 py-2.5 text-left font-normal text-ink-grey md:px-7">
                  {label}
                </th>
                <td className="px-5 py-2.5 text-ink md:px-7">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PdpSection>

      <PdpSection id="product-benefits" title={`${content.model} benefits and applications`}>
        <div className={`grid gap-6 md:grid-cols-2 ${PROSE}`}>
          <div>
            <h3 className="text-[16px] font-semibold text-ink">Main benefits</h3>
            <ul className={LIST}>
              {content.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[16px] font-semibold text-ink">Applications and use cases</h3>
            <ul className={LIST}>
              {content.useCases.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className={PROSE}>
          <h3 className="mt-6 text-[16px] font-semibold text-ink">Compatibility</h3>
          <p className="mt-2">{content.compatibility}</p>
          <h3 className="mt-6 text-[16px] font-semibold text-ink">Why choose the {content.model}?</h3>
          <p className="mt-2">{content.whyChoose}</p>
          {content.related.length > 0 && (
            <p className="mt-3">
              Related:{" "}
              {content.related.map(([label, slug], i) => (
                <span key={slug}>
                  {i > 0 && ", "}
                  <Link to={`/product/${slug}`} className="text-link underline">
                    {label}
                  </Link>
                </span>
              ))}
              {" · "}
              <Link to={brandPath(content.brandId, content.brand)} className="text-link underline">
                All {content.brand} products
              </Link>
            </p>
          )}
        </div>
      </PdpSection>

      <PdpSection id="product-quote" title={`Request a quotation for the ${content.model}`}>
        <div className={PROSE}>
          <p>
            {AUTHORIZED_BRANDS.has(content.brand) ? `HamtoS is an authorized partner for ${content.brand}. ` : ""}
            HamtoS supplies business customers in {COUNTRIES_SERVED}. Send us the quantity you need and we will reply
            with pricing and availability for the {content.model}.
          </p>
          <p className="mt-4">
            <Link
              to={quoteHref}
              className="inline-flex h-10 items-center rounded-full bg-brand-700 px-5 text-[14px] font-semibold text-white hover:bg-brand-600"
            >
              Request a quote
            </Link>
          </p>
        </div>
      </PdpSection>
    </>
  )
}

export const ProductFaqSection = ({ content }: { content: ProductContent }) => (
  <PdpSection id="product-faq" title={`${content.model}: frequently asked questions`}>
    <dl className={PROSE}>
      {content.faq.map(({ q, a }) => (
        <div key={q} className="border-b border-line py-3 first:pt-0 last:border-0">
          <dt className="font-semibold text-ink">{q}</dt>
          <dd className="mt-1">{a}</dd>
        </div>
      ))}
    </dl>
  </PdpSection>
)
