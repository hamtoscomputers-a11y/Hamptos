import type React from "react"
import ProductCard from "./ProductCard" // Assuming ProductCard is already responsive or will be made responsive
import { Link } from "react-router-dom"
import { Search } from "lucide-react" // Only Search is used from lucide-react
import arrowRight from "../assets/arrow.svg"
import { createSlug } from "@/lib/utils"
import { displayProductName } from "@/lib/brands"

interface Product {
  id: string
  name: string
  price: number
  netPrice?: number
  promoPrice?: number
  originalPrice?: number
  image: string
  brand: string
  inStock: boolean
  isOnSale?: boolean
  rating?: number
  reviews?: number
  BXGY?: any
  quantity?: number
  quantity_available?: number // Added based on ProductCard props
}

interface ProductGridProps {
  products: Product[]
  title?: string
  description?: string
  showViewAll?: boolean
  viewMode?: "grid" | "list"
  isLoading?: boolean
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  title,
  description,
  showViewAll = true,
  viewMode = "grid",
  isLoading = false,
}) => {
  // Filter valid products
  const validProducts = products?.filter((product) => product && product?.price !== undefined && product?.id && product?.name) || []

  const LoadingSkeleton = () => (
    <div
      className={`grid gap-3 sm:gap-6 ${
        viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-1"
      }`}
    >
      {Array.from({ length: viewMode === "grid" ? 10 : 5 }).map((_, i) => (
        <div key={i} className="animate-pulse bg-card rounded-lg shadow-sm p-4">
          <div className="bg-gray-200 rounded-lg h-32 sm:h-40 md:h-48 mb-4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-6 bg-gray-200 rounded w-1/3"></div>
          </div>
        </div>
      ))}
    </div>
  )

  // Enhanced empty state
  const EmptyState = () => (
    <div className="text-center py-12 sm:py-16 px-4">
      <div className="mx-auto w-20 h-20 sm:w-24 sm:h-24 bg-fg/[0.05] rounded-full flex items-center justify-center mb-4 sm:mb-6">
        <Search className="w-10 h-10 sm:w-12 sm:h-12 text-ink-grey" />
      </div>
      <h3 className="text-lg sm:text-xl font-semibold text-ink mb-2">No products found</h3>
      <p className="text-ink-body mb-4 sm:mb-6 max-w-xs sm:max-w-md mx-auto text-sm sm:text-base">
        We couldn't find any products matching your criteria. Try adjusting your search or browse our categories.
      </p>
      <Link
        to="/products"
        className="inline-flex items-center px-4 py-2 bg-brand-700 text-white rounded-lg hover:bg-brand-600 transition-colors duration-200 text-sm sm:text-base"
      >
        Browse Products
      </Link>
    </div>
  )

  // List view: one row per product, as on Microless's list mode — photo,
  // name and brand, then price, stock and the next action on the right.
  const ProductListItem = ({ product }: { product: Product }) => {
    const to = `/product/${createSlug(product.name)}`
    const price = product.promoPrice && product.promoPrice < product.price ? product.promoPrice : product.price
    const was = price < product.price ? product.price : undefined
    return (
      <article className="group relative flex gap-4 rounded-xl bg-card p-3 ring-1 ring-line transition hover:ring-brand-300/60 sm:p-4">
        <span className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-well p-2 sm:h-32 sm:w-32">
          <img src={product.image || "/placeholder.svg"} alt="" loading="lazy" width={128} height={128} className="max-h-full max-w-full object-contain" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-[12.5px] text-ink-grey">{product.brand}</p>
            <h3 className="mt-0.5 line-clamp-2 text-[15px] leading-snug text-ink">
              <Link to={to} state={{ productId: product.id }} className="after:absolute after:inset-0 after:content-[''] group-hover:text-link">
                {displayProductName(product.name)}
              </Link>
            </h3>
            <p className={`mt-1.5 text-[13px] ${product.inStock ? "text-success-dark" : "text-ink-grey"}`}>
              {product.inStock ? "In stock" : "Out of stock"}
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="tabular text-ink">
              <span className="text-[12px] text-ink-body">AED </span>
              <span className={`text-[19px] font-bold ${was ? "text-deal" : ""}`}>
                {price.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </p>
            {was && (
              <p className="tabular text-[12px] text-ink-grey line-through">
                AED {was.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            )}
            {!product.inStock && (
              <Link
                to={`/get-quote?source=ask-for-product&productName=${encodeURIComponent(product.name)}`}
                className="relative z-10 mt-2 inline-block text-[13px] font-semibold text-link hover:underline"
              >
                Get a quote
              </Link>
            )}
          </div>
        </div>
      </article>
    )
  }

  return (
    <section className={title ? "px-4 py-6 sm:py-8 md:py-10" : "pt-4"}>
      {title && (
        <div className="flex flex-col sm:flex-row items-center justify-between mb-4 sm:mb-6">
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <h2 className="text-xl sm:text-2xl font-semibold text-link">{title}</h2>
            {description && (
              <p className="text-ink-body mt-1 font-normal text-sm sm:text-base max-w-md mx-auto sm:mx-0">
                {description}
              </p>
            )}
          </div>
          {showViewAll && window.location.pathname !== "/products" && validProducts.length > 0 && (
            <Link
              to="/products"
              className="inline-flex p-2 justify-center rounded gap-2 items-center bg-[#1A74BB] text-white font-bold transition-colors duration-200 group text-sm sm:text-[14px]"
            >
              <span>Explore All</span>
              <img
                src={arrowRight} // Using placeholder for arrowRight
                alt="arrow-right"
                className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200"
              />
            </Link>
          )}
        </div>
      )}

      {isLoading ? (
        <LoadingSkeleton />
      ) : validProducts.length > 0 ? (
        <div className={`transition-all duration-300 ${viewMode === "list" ? "space-y-3 sm:space-y-4" : ""}`}>
          {viewMode === "grid" ? (
            <div
              className={`grid grid-cols-2 md:grid-cols-3 ${
                window.location.href.includes("/products") ? "gap-3 lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-5 gap-4 sm:gap-6"
              } items-stretch`}
            >
              {validProducts.map((product) => (
                <div key={product.id} className="h-full flex">
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    netPrice={product.netPrice}
                    promoPrice={product.promoPrice}
                    originalPrice={product.originalPrice}
                    image={product.image}
                    brand={product.brand}
                    inStock={product.inStock}
                    isOnSale={product.isOnSale}
                    rating={product.rating}
                    reviews={product.reviews}
                    BXGY={product.BXGY}
                    quantity_available={product.quantity_available || product.quantity} // Use quantity_available or quantity
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {validProducts.map((product) => (
                <ProductListItem key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <EmptyState />
      )}

    </section>
  )
}

export default ProductGrid
