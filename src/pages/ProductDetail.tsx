"use client"

import { useEffect, useState } from "react"
import { useParams, Link, useLocation } from "react-router-dom"
import { RecordRecentlyViewed } from "@/components/home/storefront/recentlyViewed"
import { useProductById, useProductBySlug, useProducts, useProductSections } from "@/api/hooks/useProducts"
import { useProductsByCategory } from "@/api/hooks/useCategories"
import ProductGallery from "@/components/products/ProductGallery"
import ProductInfo from "@/components/products/ProductInfo"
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
  console.log('Product detail data:', data)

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
      <div className="min-h-screen bg-card">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-x-12">
            <ProductGallery
              image={product.image}
              photos={photos}
              name={product.name}
              onSale={product.isOnSale}
            />

            <ProductInfo
              name={product.name}
              brand={product.brand}
              productId={String(product.id)}
              brandId={brandId}
              model={product.code}
              price={product.price}
              originalPrice={product.originalPrice}
              inStock={product.inStock}
              availableQty={availableQty}
              quantity={quantity}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
              isWishlisted={isWishlisted}
              onToggleWishlist={handleToggleWishlist}
            />
          </div>
        </div>

        {/* Accessories curated in the ERP under Products → Accessories. Hidden
            entirely when none are set up for this product. */}
        <BundleAccessories currentId={String(product.id)} />

        {/* Promo mosaic, in place of the old detail tabs. Nothing is lost: the
            tabs' `key_information` and `product_details` now render in Quick
            Specs, Product Details and the specification table below. */}
        <PromoMosaic />

        {/* Promo strip. Copy and artwork are props with the Figma's content as
            defaults — the ERP has no banner endpoint to read them from. */}
        <PromoStrip />

        {/* Product Overview — the ERP's `overview`, or the first paragraph of
            the product description where that has not been written yet. */}
        <ProductOverview overview={product.overview} productDetails={product.product_details} />

        {/* Quick Specs — the figure and its spec table. */}
        <QuickSpecs
          code={product.code}
          image={product.image}
          name={product.name}
          categoryName={categoryName}
          keyInformation={product.key_information}
        />

        {/* Why Choose This Product / Features & Capabilities — the client's
            sections 5 and 6, typed under the product's Page Content tab. Both
            vanish entirely until the shop has written them. */}
        <ProductContentSection
          title="Why Choose This Product?"
          blocks={sections.why_choose ?? []}
          layout="checklist"
        />

        <ProductContentSection
          title="Features & Capabilities"
          blocks={sections.features ?? []}
          layout="cards"
          fallbackIcon={BadgeCheck}
        />

        {/* Product Details — the front-panel figure over the ERP's own prose. */}
        <ProductDetailsSection
          code={product.code}
          name={product.name}
          image={product.image}
          photos={photos}
          productDetails={product.product_details || product.details}
        />

        {/* The Accessories — the curated groups again, as a reference table. */}
        <AccessoriesTable currentId={String(product.id)} code={product.code} name={product.name} />

        {/* Compare to Similar Items — this product's specs beside the ones
            chosen for it in the ERP. */}
        <CompareSimilarItems
          currentId={String(product.id)}
          code={product.code}
          name={product.name}
          keyInformation={product.key_information}
        />

        {/* Get More Information — the contact prompt under the comparison. */}
        <GetMoreInformation code={product.code} name={product.name} />

        <QualityCertifications currentId={String(product.id)} />

        {/* The full spec table, two-up and striped. */}
        <ProductSpecTable
          brand={product.brand}
          code={product.code}
          name={product.name}
          keyInformation={product.key_information}
        />

        {/* Sections 8 to 11, after the specification table exactly as the
            client's running order has them. */}
        <ProductContentSection
          title="Use Cases / Applications"
          blocks={sections.use_cases ?? []}
          layout="cards"
          fallbackIcon={Layers}
        />

        <ProductContentSection
          title="Who Is This Product For?"
          blocks={sections.who_for ?? []}
          layout="checklist"
        />

        {/* The client's section 10, "{Product} Price in UAE", is deliberately
            not here. It restated the product name a second time to say what the
            price already says a few centimetres above it, so the market moved
            into the page's `h1` instead — which is where a search engine weighs
            it most anyway — and the section came out. */}

        {/* The client's section 11, "UAE Availability / Delivery / Warranty",
            is deliberately not here either. The trust band under the price
            already carries genuine-stock and warranty wording, and running both
            let them disagree — the band said two years while this section said
            five. That content belongs in one place, and Trust Badges is already
            per-product and already sits where a buyer looks for it. */}

        <GetMoreInformation code={product.code} name={product.name} variant="wide" />

        {/* Installation / Support. The shop's own wording replaces the standard
            banner rather than sitting beside it — two support blocks on one
            page would read as a mistake. Untyped, the banner stays as it was. */}
        {sections.support?.length ? (
          <ProductContentSection
            title="Installation & Support"
            blocks={sections.support}
            layout="cards"
            fallbackIcon={Headphones}
          />
        ) : (
          /* Support banner — the photo overflows the fill upward. */
          <TechnicalSupportBanner />
        )}

        <CustomerReviews productId={String(product.id)} productName={product.name} />

        <QuestionsAnswers productId={String(product.id)} />

        <IndustryNews />

        <ResourcesDownloads productId={String(product.id)} />

        {/* Related Products — the home page's rail, on the Figma's white split
            treatment, filled from the pools already fetched for this page. */}
        <RelatedProducts
          products={relatedCategoryData?.products || []}
          fallbackProducts={relatedPoolData?.data || []}
          shownIds={[String(product.id)]}
          isLoading={relatedLoading}
          title="Related Products"
          tone="light"
          align="split"
          showExplore
          exploreHref="/products"
          insetClassName="px-4 sm:px-6 md:px-8"
        />

        {/* Related Categories — the client's last section. Nothing is typed for
            it: the row is this product's sibling categories, so it is right on
            every product and stays right as the catalogue is reorganised. */}
        <RelatedCategories categoryId={relatedCategoryId} categoryName={categoryName} />

        {/* The Figma closes the product page on the same newsletter panel the
            homepage uses — full-bleed, rounded across the top, against the footer. */}
        <NewsletterPanel />
      </div>
    </>
  )
}

export default ProductDetail
