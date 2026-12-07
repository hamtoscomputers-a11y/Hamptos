"use client"

import { useEffect, useState } from "react"
import { useParams, Link, useLocation } from "react-router-dom"
import { RecordRecentlyViewed } from "@/components/home/storefront/recentlyViewed"
import { useProductById, useProductBySlug, useProducts, useProductSections } from "@/api/hooks/useProducts"
import { useProductsByCategory } from "@/api/hooks/useCategories"
import ProductGallery from "@/components/products/ProductGallery"
import GeneralSpecs from "@/components/products/GeneralSpecs"
import ProductPurchase from "@/components/products/ProductPurchase"
import { RecentlyViewedRail } from "@/components/home/storefront/HomeExtras"
import BundleAccessories from "@/components/products/BundleAccessories"
import ProductOverview from "@/components/products/ProductOverview"
import PromoMosaic from "@/components/products/PromoMosaic"
import PromoStrip from "@/components/products/PromoStrip"
import QuickSpecs from "@/components/products/QuickSpecs"
import ProductDetailsSection from "@/components/products/ProductDetailsSection"
import AccessoriesTable from "@/components/products/AccessoriesTable"
import CompareSimilarItems from "@/components/products/CompareSimilarItems"
import GetMoreInformation from "@/components/products/GetMoreInformation"
import QualityCertifications from "@/components/products/QualityCertifications"
import ProductSpecTable from "@/components/products/ProductSpecTable"
import TechnicalSupportBanner from "@/components/products/TechnicalSupportBanner"
import CustomerReviews from "@/components/products/CustomerReviews"
import QuestionsAnswers from "@/components/products/QuestionsAnswers"
import IndustryNews from "@/components/products/IndustryNews"
import ResourcesDownloads from "@/components/products/ResourcesDownloads"
import RelatedProducts from "@/components/products/RelatedProducts"
import ProductContentSection from "@/components/products/ProductContentSection"
import RelatedCategories from "@/components/products/RelatedCategories"
import NewsletterPanel from "@/components/home/NewsletterPanel"
import { addToCart } from "@/store/cartSlice"
import { toggleWishlistItem } from "@/store/wishlistSlice"
import type { AppDispatch, RootState } from "@/store"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "@/hooks/use-toast"
import Seo, { SITE_NAME, SITE_URL, toDescription } from "@/components/Seo"
import { createSlug } from "@/lib/utils"
import { BadgeCheck, Headphones, Layers } from "lucide-react"

/** The sticky section nav's targets, in page order. */
const PAGE_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "specifications", label: "Specifications" },
  { id: "reviews", label: "Reviews" },
  { id: "questions", label: "Questions" },
]

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>()
  const location = useLocation()
  const [quantity, setQuantity] = useState(1)

  // Click-through from a card passes the id (and sometimes the payload) in
  // router state. A direct URL, refresh or shared link has only `:slug`.
  const stateData = location.state as { productData?: any; productId?: string } | null
  const productId = stateData?.productId
  const passedProductData = stateData?.productData
  const include = "brand,category,photos"

  const byId = useProductById(productId || "", include, {
    enabled: !passedProductData && !!productId,
  })
  const bySlug = useProductBySlug(slug || "", include, {
    enabled: !passedProductData && !productId && !!slug,
  })
  const responseData = productId ? byId.data : bySlug.data
  const isLoading = productId ? byId.isLoading : bySlug.isLoading
  const error = productId ? byId.error : bySlug.error
  const dispatch = useDispatch<AppDispatch>()
  // Read before the early returns below, so the hook order stays stable.
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items)

  // Use passed data if available, otherwise use fetched data
  const apiResponse = passedProductData || responseData
  const data = (apiResponse as any)?.data || apiResponse

  // Pools for the Related Product rail. Same category first; the catalogue-wide
  // pool covers a category that holds nothing but this product. Both must be
  // called before the early returns below, so they read straight off `data`.
  const relatedCategoryId = (data as any)?.category?.id || ""
  const { data: relatedCategoryData, isLoading: relatedLoading } = useProductsByCategory(relatedCategoryId, {
    limit: 20,
    start: 1,
    include: "brand,category,photos",
  })
  const { data: relatedPoolData } = useProducts({ limit: 20, start: 0, include: "brand,category,photos" })

  // The written sections typed under the product's Page Content tab. One
  // request for all seven, keyed by section; anything the shop has not written
  // is simply absent, and the section it feeds does not render.
  const { data: sectionData } = useProductSections(String((data as any)?.id || ""))
  const sections = sectionData ?? {}

  // Scroll to top when component mounts and when tab changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if ("scrollBehavior" in document.documentElement.style) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" })
    } else {
      window.scrollTo(0, 0)
    }
  }, [])

  // Show loading only if we're fetching and don't have passed data
  if (isLoading && !passedProductData)
    return <div className="container mx-auto px-4 py-8 text-center text-gray-600">Loading product details...</div>
  if ((error || !data) && !passedProductData) {
    console.error('Product detail error:', { error, responseData, data, productId, slug })
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500">
        <Seo title="Product not found | Hamtos Computers" noindex />
        Failed to load product details.
      </div>
    )
  }

  // Debug: Log the received data

  // Map API product to UI format
  let brandName = "Hamtos"
  let brandId: string | number | undefined
  if (typeof data.brand === "object" && data.brand && "name" in data.brand) {
    brandName = (data.brand as { name: string }).name
    brandId = (data.brand as { id?: string | number }).id
  } else if (typeof data.brand === "string") {
    brandName = data.brand
  }

  // Handle pricing - use unit_price or net_price if available, otherwise use price
  const priceValue = (data as any)?.unit_price || (data as any)?.net_price || data.price
  const originalPrice = Number(priceValue)
  const currentPrice = (data as any)?.promo_price ? Number((data as any).promo_price) : Number(priceValue)
  const showOriginalPrice = (data as any)?.promo_price && Number((data as any).promo_price) < Number(priceValue)

  // Get image URL - API returns image_url directly, or construct from image field
  const imageUrl = (data as any)?.image_url || 
                   (data.image ? `${import.meta.env.VITE_REACT_APP_API_URI}/assets/uploads/${data.image}` : null) ||
                   "/placeholder.svg?height=300&width=200"

  const product = {
    id: data.id,
    code: (data as any)?.code || "",
    name: data.name,
    price: currentPrice,
    originalPrice: showOriginalPrice ? originalPrice : undefined,
    image: imageUrl,
    brand: brandName,
    product_details: (data as any)?.product_details || "",
    // The ERP's Product Overview field. Null until it has been written, which
    // is why the section falls back to the description's first paragraph.
    overview: (data as any)?.overview || "",
    details: (data as any)?.details || "",
    inStock: Number(data.quantity || 0) > 0,
    isOnSale: !!showOriginalPrice,
    // No rating fields here: the product endpoint carries none, and the rating
    // line reads the review summary straight from its own endpoint instead.
    meta: (data as any)?.metadata || "",
    BXGY: (data as any)?.BXGY || null,
    key_information: (data as any)?.key_information || "",
  }

  const isWishlisted = wishlistItems.some((item) => item.id === Number(product.id))

  const handleToggleWishlist = () => {
    dispatch(
      toggleWishlistItem({
        id: Number(product.id),
        name: product.name,
        brand: product.brand,
        price: product.price,
        promoPrice: product.originalPrice,
        image: product.image,
        slug: (data as any)?.slug,
      }),
    )
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Saved to wishlist",
      description: product.name,
    })
  }

  const handleAddToCart = ({
    unitPrice,
    listPrice,
    optionSummary,
    optionsKey,
  }: {
    unitPrice: number
    listPrice: number
    optionSummary?: string
    optionsKey?: string
  }) => {
    const onSale = listPrice > unitPrice
    dispatch(
      addToCart({
        item: {
          id: Number(product.id),
          name: product.name,
          // CartPage charges `promoPrice || price` and strikes through `price`
          // when promoPrice is set. So `price` is the list, `promoPrice` is
          // the amount actually charged.
          price: onSale ? listPrice : unitPrice,
          promoPrice: onSale ? unitPrice : undefined,
          image: product.image,
          brand: product.brand,
          BXGY: product.BXGY,
          quantity_available: availableQty,
          optionSummary,
          optionsKey,
        },
        quantity: quantity,
      }),
    )
    toast({
      title: "Added to cart!",
      description: `${quantity} ${product.name} added to cart`,
    })
  }

  const categoryName = typeof data.category === "object" && data.category ? (data.category as any).name : ""


  // Get photos - API returns photos array with photo_url
  const photos: string[] = data.photos && Array.isArray(data.photos) 
    ? data.photos.map((p: any) => p.photo_url || p.photo).filter(Boolean)
    : []

  // After fetching product data - use quantity from API
  const availableQty = Number(data.quantity || 0)

  // One canonical URL per product: the name slug the product cards link to.
  // The same product also opens at its ERP code (/product/00294645); both
  // forms point search engines here.
  const canonicalUrl = `${SITE_URL}/product/${createSlug(product.name || "")}`
  const seoDescription =
    toDescription(product.meta) ||
    toDescription(product.overview) ||
    toDescription(product.details) ||
    toDescription(product.product_details) ||
    `Buy ${product.name} from ${SITE_NAME}, IT and networking hardware distributor in Dubai, UAE.`
  const categoryId = typeof data.category === "object" && data.category ? (data.category as any).id : ""
  const productJsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      ...(product.image.startsWith("http") ? { image: [product.image, ...photos.filter((u) => u.startsWith("http"))] } : {}),
      description: seoDescription,
      ...(product.code ? { sku: product.code } : {}),
      ...(brandName && brandName !== "Hamtos" ? { brand: { "@type": "Brand", name: brandName } } : {}),
      ...(product.price > 0
        ? {
            offers: {
              "@type": "Offer",
              url: canonicalUrl,
              priceCurrency: "AED",
              price: product.price.toFixed(2),
              availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              seller: { "@type": "Organization", name: SITE_NAME },
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        ...(categoryName && categoryId
          ? [{ "@type": "ListItem", position: 2, name: categoryName, item: `${SITE_URL}/products?category=${categoryId}` }]
          : []),
        { "@type": "ListItem", position: categoryName && categoryId ? 3 : 2, name: product.name, item: canonicalUrl },
      ],
    },
  ]

  return (
    <>
      <RecordRecentlyViewed
        product={{
          id: String(product.id),
          name: product.name,
          slug: (data as { slug?: string })?.slug || "",
          image: product.image,
          price: product.price,
          originalPrice: product.originalPrice,
          discountPercent:
            product.originalPrice && product.originalPrice > product.price
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : undefined,
          inStock: product.inStock,
        }}
      />
      <Seo
        title={`${product.name} | ${SITE_NAME} UAE`}
        description={seoDescription}
        canonical={canonicalUrl}
        image={product.image.startsWith("http") ? product.image : undefined}
        type="product"
        jsonLd={productJsonLd}
      />
      <div className="min-h-screen bg-canvas pb-20 md:pb-0">
        <div className="bg-card">
          <div className="container mx-auto px-4 pb-8 pt-4 md:pt-5">
            {/* Breadcrumb trail, matching the BreadcrumbList in the page's JSON-LD. */}
            <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-ink-grey">
              <ol className="flex min-w-0 flex-wrap items-center gap-1.5">
                <li>
                  <Link to="/" className="hover:text-link hover:underline">
                    Home
                  </Link>
                </li>
                {categoryName && relatedCategoryId && (
                  <>
                    <li aria-hidden>›</li>
                    <li>
                      <Link to={`/products?category=${relatedCategoryId}`} className="hover:text-link hover:underline">
                        {categoryName}
                      </Link>
                    </li>
                  </>
                )}
                <li aria-hidden>›</li>
                <li aria-current="page" className="min-w-0 max-w-[60ch] truncate text-ink-body">
                  {product.name}
                </li>
              </ol>
            </nav>

            {/* Amazon's three columns: photos, what it is, how to buy it. */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[minmax(0,4.6fr)_minmax(0,4.6fr)_280px] lg:gap-8">
              <ProductGallery image={product.image} photos={photos} name={product.name} onSale={product.isOnSale} />
              <ProductPurchase
                name={product.name}
                brand={product.brand}
                productId={String(product.id)}
                brandId={brandId}
                model={product.code}
                categoryName={categoryName}
                price={product.price}
                originalPrice={product.originalPrice}
                inStock={product.inStock}
                availableQty={availableQty}
                keyInformation={product.key_information}
                quantity={quantity}
                onQuantityChange={setQuantity}
                onAddToCart={handleAddToCart}
                isWishlisted={isWishlisted}
                onToggleWishlist={handleToggleWishlist}
              />
            </div>
          </div>
        </div>

        {/* Accessories curated in the ERP, Amazon's "frequently bought together". */}
        <BundleAccessories currentId={String(product.id)} />

        {/* Jump links to the long page's main parts, pinned under the header. */}
        <nav
          aria-label="Product sections"
          className="sticky top-[108px] z-30 mt-6 hidden border-y border-line bg-card/95 backdrop-blur md:block"
        >
          <ul className="container mx-auto flex gap-1 px-4">
            {PAGE_SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} className="flex h-11 items-center px-3 text-[14px] font-medium text-ink-body hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div id="overview" className="scroll-mt-40">
          <ProductOverview overview={product.overview} productDetails={product.product_details} />
          <ProductContentSection title="Why Choose This Product?" blocks={sections.why_choose ?? []} layout="checklist" />
          <ProductContentSection
            title="Features & Capabilities"
            blocks={sections.features ?? []}
            layout="cards"
            fallbackIcon={BadgeCheck}
          />
          <QuickSpecs
            code={product.code}
            image={product.image}
            name={product.name}
            categoryName={categoryName}
            keyInformation={product.key_information}
          />
          <ProductDetailsSection
            code={product.code}
            name={product.name}
            image={product.image}
            photos={photos}
            productDetails={product.product_details || product.details}
          />
        </div>

        <div id="specifications" className="scroll-mt-40">
          <GeneralSpecs
            brand={product.brand}
            model={product.code}
            sku={String(product.id)}
            category={categoryName}
            inStock={product.inStock}
          />
          <ProductSpecTable brand={product.brand} code={product.code} name={product.name} keyInformation={product.key_information} />
          <CompareSimilarItems
            currentId={String(product.id)}
            code={product.code}
            name={product.name}
            keyInformation={product.key_information}
          />
          <AccessoriesTable currentId={String(product.id)} code={product.code} name={product.name} />
          <QualityCertifications currentId={String(product.id)} />
        </div>

        <ProductContentSection
          title="Use Cases / Applications"
          blocks={sections.use_cases ?? []}
          layout="cards"
          fallbackIcon={Layers}
        />
        <ProductContentSection title="Who Is This Product For?" blocks={sections.who_for ?? []} layout="checklist" />

        {/* Marketing artwork from the ERP's Promo Banners, after the facts. */}
        <PromoMosaic />
        <PromoStrip />

        {sections.support?.length ? (
          <ProductContentSection title="Installation & Support" blocks={sections.support} layout="cards" fallbackIcon={Headphones} />
        ) : (
          <TechnicalSupportBanner />
        )}

        <div id="reviews" className="scroll-mt-40">
          <CustomerReviews productId={String(product.id)} productName={product.name} />
        </div>

        <div id="questions" className="scroll-mt-40">
          <QuestionsAnswers productId={String(product.id)} />
          <GetMoreInformation code={product.code} name={product.name} variant="wide" />
        </div>

        <ResourcesDownloads productId={String(product.id)} />

        <RelatedProducts
          products={relatedCategoryData?.products || []}
          fallbackProducts={relatedPoolData?.data || []}
          shownIds={[String(product.id)]}
          isLoading={relatedLoading}
          title="Similar products"
          tone="light"
          align="split"
          showExplore
          exploreHref="/products"
        />

        <RecentlyViewedRail excludeId={String(product.id)} />

        <RelatedCategories categoryId={relatedCategoryId} categoryName={categoryName} />

        <IndustryNews />

        <NewsletterPanel />
      </div>
    </>
  )
}

export default ProductDetail
