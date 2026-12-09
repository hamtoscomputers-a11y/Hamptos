import { Link } from "react-router-dom"
import { useWebsiteBrands } from "@/api/hooks/useProducts"
import { STORE_RANGES } from "./ranges"
import { readBrands } from "./types"
import { brandDisplayName, brandPath } from "@/lib/brands"

/**
 * Plain-language store description at the foot of the homepage.
 *
 * Marketplace homepages are almost all images and product rails, which gives
 * a search engine very little to read. This block states what the shop sells,
 * where it delivers and how businesses buy, in text, with a link to every
 * range and brand. Every claim in it is one the site already makes elsewhere
 * (header shipping notice, checkout payment options, the quote form).
 */
const AboutHamtos = () => {
  const { data } = useWebsiteBrands()
  const brands = readBrands(data)

  return (
    <section aria-labelledby="about-heading" className="border-t border-line py-10 md:py-14">
      <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="max-w-[72ch]">
          <h2 id="about-heading" className="text-[20px] font-semibold text-ink md:text-[22px]">
            IT and networking hardware from Hamtos Computers, Dubai
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-ink-body">
            <p>
              Hamtos Computers Trading LLC supplies network and IT equipment to businesses and individuals across the
              United Arab Emirates. The catalogue covers{" "}
              {STORE_RANGES.map((range, index) => (
                <span key={range.label}>
                  <Link to={range.href} className="text-link hover:underline">
                    {range.label === "IP Phones" ? "IP phones" : range.label.toLowerCase()}
                  </Link>
                  {index < STORE_RANGES.length - 2 ? ", " : index === STORE_RANGES.length - 2 ? " and " : ""}
                </span>
              ))}
              , with prices shown in UAE dirhams.
            </p>
            <h3 className="pt-2 text-[16px] font-semibold text-ink">Buying for a business</h3>
            <p>
              For an office fit-out, a branch roll-out or a data-centre project, send the full equipment list through the{" "}
              <Link to="/get-quote" className="text-link hover:underline">
                quote request form
              </Link>{" "}
              and the sales team will price the order in one reply.
            </p>
            <h3 className="pt-2 text-[16px] font-semibold text-ink">Delivery and payment</h3>
            <p>
              Orders ship across the UAE with express shipping, and cash on delivery is available at checkout. See the{" "}
              <Link to="/returns-and-refund-policy" className="text-link hover:underline">
                returns and refund policy
              </Link>{" "}
              for what happens after delivery.
            </p>
          </div>
        </div>

        {brands.length > 0 && (
          <div>
            <h3 className="text-[16px] font-semibold text-ink">Brands</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {brands.map((brand) => (
                <li key={brand.id}>
                  <Link
                    to={brandPath(brand.id, brand.name)}
                    className="inline-flex h-9 items-center rounded-full border border-line px-4 text-[14px] text-ink-body hover:border-brand-300 hover:text-ink"
                  >
                    {brandDisplayName(brand.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

export default AboutHamtos
