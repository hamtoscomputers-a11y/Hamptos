"use client"

import { Fragment, useEffect, useState } from "react"
import { useParams, Link, useLocation } from "react-router-dom"
import { RecordRecentlyViewed } from "@/components/home/storefront/recentlyViewed"
import { useProductById, useProductBySlug, useProducts, useProductSections } from "@/api/hooks/useProducts"
import { useProductsByCategory } from "@/api/hooks/useCategories"
import ProductGallery from "@/components/products/ProductGallery"
import ProductPurchase from "@/components/products/ProductPurchase"
import { RecentlyViewedRail } from "@/components/home/storefront/HomeExtras"
import ProductOverview from "@/components/products/ProductOverview"
import PromoMosaic from "@/components/products/PromoMosaic"
import PromoStrip from "@/components/products/PromoStrip"
import QuickSpecs from "@/components/products/QuickSpecs"
import ProductDetailsSection from "@/components/products/ProductDetailsSection"
import AccessoriesTable from "@/components/products/AccessoriesTable"
import CompareSimilarItems from "@/components/products/CompareSimilarItems"
import QualityCertifications from "@/components/products/QualityCertifications"
import ProductSpecTable from "@/components/products/ProductSpecTable"
import TechnicalSupportBanner from "@/components/products/TechnicalSupportBanner"
import CustomerReviews from "@/components/products/CustomerReviews"
import QuestionsAnswers from "@/components/products/QuestionsAnswers"
import ResourcesDownloads from "@/components/products/ResourcesDownloads"
import RelatedProducts from "@/components/products/RelatedProducts"
import ProductContentSection from "@/components/products/ProductContentSection"
import RelatedCategories from "@/components/products/RelatedCategories"
import NewsletterPanel from "@/components/home/NewsletterPanel"
import Seo from "@/components/Seo"
import { buildProductSeo, displayProductName, productH1, TEST_PRODUCT_IDS } from "@/lib/productSeo"
import { quoteHref } from "@/lib/quote"
import { PRODUCT_INCLUDE } from "@/lib/routeChunks"
import { modelCode, specRowsFromHtml } from "@/lib/specRows"
import { prerenderedFor, type PrerenderedPage } from "@/lib/prerendered"
import { isProductNotFound } from "@/api/services/productService"
import { useProductContent } from "@/content/useProductContent"
import { ProductCopy, ProductFaqSection } from "@/components/products/ProductCopy"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { BadgeCheck, Headphones, Layers } from "lucide-react"

/** The sticky section nav's targets, in page order. */
const PAGE_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "specifications", label: "Specifications" },
  { id: "reviews", label: "Reviews" },
  { id: "questions", label: "Questions" },
]

/** The text this page was served with, and its own head tags, while the ERP is slow or silent. */
const PrerenderedProduct = ({ page }: { page: PrerenderedPage }) => (
  <>
    <Seo title={page.title} description={page.description} canonical={page.canonical} image={page.image || undefined} type="product" jsonLd={page.jsonLd} />
    <div
      className="bg-card text-ink [&_h1]:mb-4 [&_h1]:mt-3 [&_h1]:text-[26px] [&_h1]:font-semibold [&_h1]:leading-tight [&_h1+p>a]:mb-5 [&_h1+p>a]:inline-flex [&_h1+p>a]:h-11 [&_h1+p>a]:items-center [&_h1+p>a]:rounded-lg [&_h1+p>a]:bg-brand-700 [&_h1+p>a]:px-5 [&_h1+p>a]:font-semibold [&_h1+p>a]:text-white"
      dangerouslySetInnerHTML={{ __html: page.html }}
    />
  </>
)

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>()
  const location = useLocation()

  // Click-through from a card passes the id (and sometimes the payload) in
  // router state. A direct URL, refresh or shared link has only `:slug`.
  const stateData = location.state as { productData?: any; productId?: string } | null
  const productId = stateData?.productId
  const passedProductData = stateData?.productData
  const include = PRODUCT_INCLUDE

  const byId = useProductById(productId || "", include, {
    enabled: !passedProductData && !!productId,
  })
  const bySlug = useProductBySlug(slug || "", include, {
    enabled: !passedProductData && !productId && !!slug,
  })
  const responseData = productId ? byId.data : bySlug.data
  const isLoading = productId ? byId.isLoading : bySlug.isLoading
  const error = productId ? byId.error : bySlug.error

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

  // The written copy is a separate chunk per brand; routeChunks loads it alongside the product request.
  // Wait for it before rendering so the title and H1 do not change mid-view.
  const { ready: contentReady, content, trail } = useProductContent((data as any)?.id, (data as any)?.brand?.id)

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
  const prerendered = prerenderedFor(location.pathname)
  if ((isLoading && !passedProductData) || (data && !contentReady)) {
    if (prerendered) return <PrerenderedProduct page={prerendered} />
    return (
      <div role="status" aria-label="Loading product details" className="min-h-screen bg-card">
        <div className="container mx-auto grid animate-pulse gap-6 px-4 py-12 motion-reduce:animate-none md:grid-cols-2 lg:grid-cols-[minmax(0,4.6fr)_minmax(0,4.6fr)_280px] lg:gap-8">
          <div className="aspect-square rounded-xl bg-fg/[0.05]" />
          <div className="space-y-4">
            <div className="h-7 rounded bg-fg/[0.07]" />
            <div className="h-7 w-2/3 rounded bg-fg/[0.07]" />
            <div className="h-40 rounded-xl bg-fg/[0.05]" />
          </div>
          <div className="hidden h-80 rounded-xl bg-fg/[0.05] lg:block" />
        </div>
      </div>
    )
  }
  if ((error || !data) && !passedProductData) {
    console.error('Product detail error:', { error, responseData, data, productId, slug })
    // Only the ERP saying "no such product" takes a page out of search. When it
    // did not answer, the served text stays, or the page is left indexable.
    const missing = error ? isProductNotFound(error) : true
    if (!missing && prerendered) return <PrerenderedProduct page={prerendered} />
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Seo title={missing ? "Product not found | Hamtos Computers" : "Product details | Hamtos Computers"} noindex={missing} />
        <p className="text-[20px] font-semibold text-ink">This product could not be loaded</p>
        <p className="mx-auto mt-2 max-w-[54ch] text-[15px] text-ink-body">
          Refresh the page to try again, or tell us the model and quantity and we will quote it.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to={quoteHref("product-not-found", slug?.replace(/-/g, " "))} className="inline-flex h-11 items-center rounded-lg bg-brand-700 px-5 text-[14.5px] font-semibold text-white hover:bg-brand-600">
            Ask for quotation
          </Link>
          <Link to="/products" className="inline-flex h-11 items-center rounded-lg px-5 text-[14.5px] font-semibold text-ink ring-1 ring-line hover:ring-brand-300">
            See all products
          </Link>
        </div>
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
    // Most ERP codes are stock numbers (80992829). Those are not model names.
    code: modelCode((data as any)?.code),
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

  const specModel = content ? "" : specRowsFromHtml(product.key_information).find((r) => /^model$/i.test(r.label))?.value ?? ""

  const categoryName = typeof data.category === "object" && data.category ? (data.category as any).name : ""


  // Get photos - API returns photos array with photo_url
  const photos: string[] = data.photos && Array.isArray(data.photos) 
    ? data.photos.map((p: any) => p.photo_url || p.photo).filter(Boolean)
    : []

  // After fetching product data - use quantity from API
  const availableQty = Number(data.quantity || 0)

  const categoryId = typeof data.category === "object" && data.category ? (data.category as any).id : ""
  // Phase 2 copy written from the manufacturer's datasheet replaces the ERP
  // description, spec write-up and marketing sections for this product.
  const seo = buildProductSeo({
    id: product.id,
    content,
    trail,
    name: product.name,
    code: product.code,
    image: product.image,
    photos,
    brandName,
    price: product.price,
    inStock: product.inStock,
    categoryName,
    categoryId,
    meta: product.meta,
    overview: product.overview,
    details: product.details,
    product_details: product.product_details,
  })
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
        title={seo.title}
        description={seo.description}
        canonical={seo.canonical}
        image={seo.image}
        type="product"
        jsonLd={seo.jsonLd}
        noindex={TEST_PRODUCT_IDS.has(String(product.id))}
      />
      <div className="min-h-screen bg-canvas pb-20">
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
                {trail.map((c) => (
                  <Fragment key={c.path}>
                    <li aria-hidden>›</li>
                    <li>
                      <Link to={c.path} className="hover:text-link hover:underline">
                        {c.name}
                      </Link>
                    </li>
                  </Fragment>
                ))}
                <li aria-hidden>›</li>
                <li aria-current="page" className="min-w-0 max-w-[60ch] truncate text-ink-body">
                  {displayProductName(product.name)}
                </li>
              </ol>
            </nav>

            {/* Amazon's three columns: photos, what it is, how to buy it. */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[minmax(0,4.6fr)_minmax(0,4.6fr)_280px] lg:gap-8">
              <ProductGallery image={product.image} photos={photos} name={product.name} onSale={product.isOnSale} />
              <ProductPurchase
                image={product.image}
                name={product.name}
                heading={productH1(product.name, content?.h1)}
                brand={content?.brand ?? product.brand}
                productId={String(product.id)}
                brandId={brandId}
                model={content?.model ?? (product.code || specModel)}
                categoryName={categoryName}
                keyInformation={content ? "" : product.key_information}
                specs={content?.specs}
                keyFeatures={content?.keyFeatures}
              />
            </div>
          </div>
        </div>

        {/* Jump links to the long page's main parts, pinned under the header. */}
        <nav
          aria-label="Product sections"
          className="sticky top-[108px] z-30 mt-6 hidden border-y border-line bg-card/95 backdrop-blur md:block"
        >
          <ul className="container mx-auto flex gap-1 px-4">
            {PAGE_SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a href={id === "specifications" && content ? "#product-specs-heading" : `#${id}`} className="flex h-11 items-center px-3 text-[14px] font-medium text-ink-body hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div id="overview" className="scroll-mt-40">
          {content ? (
            <ProductCopy content={content} name={product.name} />
          ) : (
            <>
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
            </>
          )}
        </div>

        <div id="specifications" className="scroll-mt-40">
          {/* With Phase 2 copy the official spec table above replaces the ERP's
              key-information datasheet, which was wrong for some products, and
              brand, model and SKU are already beside the photo. */}
          {!content && (
            <ProductSpecTable
              brand={product.brand}
              code={product.code}
              name={product.name}
              sku={String(product.id)}
              category={categoryName}
              keyInformation={product.key_information}
            />
          )}
          <CompareSimilarItems
            currentId={String(product.id)}
            code={product.code}
            name={product.name}
            keyInformation={content ? "" : product.key_information}
          />
          <AccessoriesTable currentId={String(product.id)} code={product.code} name={product.name} />
          <QualityCertifications currentId={String(product.id)} />
        </div>

        {!content && (
          <>
        <ProductContentSection
          title="Use Cases / Applications"
          blocks={sections.use_cases ?? []}
          layout="cards"
          fallbackIcon={Layers}
        />
        <ProductContentSection title="Who Is This Product For?" blocks={sections.who_for ?? []} layout="checklist" />
          </>
        )}

        {content && <ProductFaqSection content={content} />}

        <QuotePanel
          source="product-panel"
          productName={product.name}
          title={`Get a price for the ${content?.model ?? displayProductName(product.name)}`}
          text="The product is already filled in. Add your quantity and where it should go."
          points={["How many you need", "The country and city for delivery", "Anything else you want on the same quotation"]}
        />

        {sections.support?.length ? (
          <ProductContentSection title="Installation & Support" blocks={sections.support} layout="cards" fallbackIcon={Headphones} />
        ) : null}

        <div id="reviews" className="scroll-mt-40">
          <CustomerReviews productId={String(product.id)} productName={product.name} />
        </div>

                <div id="questions" className="scroll-mt-40">
          <QuestionsAnswers productId={String(product.id)} name={product.name} code={product.code} />
        </div>

        <TechnicalSupportBanner product={product.code || product.name?.trim()} />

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

        {/* Marketing artwork from the ERP's Promo Banners, after the facts. */}
        <PromoMosaic />
        <PromoStrip />

        <NewsletterPanel />
      </div>
    </>
  )
}

export default ProductDetail
