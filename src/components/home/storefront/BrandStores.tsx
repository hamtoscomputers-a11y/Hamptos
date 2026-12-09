import { Link } from "react-router-dom"
import { useWebsiteBrands } from "@/api/hooks/useProducts"
import { readBrands } from "./types"
import { brandDisplayName, brandPath } from "@/lib/brands"

/**
 * Brand stores, after the Sharaf DG brand tiles: each brand's logo on a light
 * plate (most brand logos are drawn for white backgrounds) with a plain
 * "Shop {brand}" label, so every tile carries a crawlable text link to the
 * brand page, not just an image.
 */
const BrandStores = () => {
  const { data, isLoading, error } = useWebsiteBrands()
  const brands = readBrands(data).filter((brand) => brand.image)

  if (error || (!isLoading && brands.length === 0)) return null

  return (
    <section id="brands" aria-labelledby="brands-heading" className="scroll-mt-32 py-7 md:py-10">
      <div className="container mx-auto px-4">
        <h2 id="brands-heading" className="text-[22px] font-semibold tracking-[-0.01em] text-ink md:text-[24px]">
          Shop by brand
        </h2>
        <p className="mt-1 text-[14px] text-ink-grey">Browse each vendor’s range in one place.</p>

        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {isLoading
            ? Array.from({ length: 6 }).map((_, index) => (
                <li key={index} className="h-[132px] animate-pulse rounded-xl bg-fg/[0.04]" />
              ))
            : brands.map((brand) => (
                <li key={brand.id}>
                  <Link
                    to={brandPath(brand.id, brand.name)}
                    className="group flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-fg/[0.04] transition hover:ring-brand-300/60"
                  >
                    <span className="m-2 flex h-20 items-center justify-center rounded-lg bg-well px-4">
                      <img
                        src={brand.image}
                        alt={`${brandDisplayName(brand.name)} logo`}
                        width={140}
                        height={48}
                        loading="lazy"
                        className="max-h-12 w-auto max-w-full object-contain"
                      />
                    </span>
                    <span className="px-3 pb-3 pt-1 text-[13.5px] font-medium text-ink-body group-hover:text-ink">
                      Shop {brandDisplayName(brand.name)}
                    </span>
                  </Link>
                </li>
              ))}
        </ul>
      </div>
    </section>
  )
}

export default BrandStores
