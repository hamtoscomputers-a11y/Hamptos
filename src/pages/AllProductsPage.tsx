"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Seo, { ALL_PRODUCTS_META } from "@/components/Seo"
import ProductFilters from "@/components/products/ProductFilters"
import ListingToolbar, { type FilterChip, type ViewMode, SORT_OPTIONS, type SortValue } from "@/components/products/ListingToolbar"
import Pagination from "@/components/products/Pagination"
import { HelpCard } from "@/components/quote/HelpCard"
import { QuotePanel } from "@/components/quote/QuotePanel"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useProductSearch, useProducts, useProductsByBrand, useBrands } from "@/api/hooks/useProducts"
import { CATEGORY_TREE_PARAMS, useProductsByCategory, useCategories } from "@/api/hooks/useCategories"
import ProductGrid from "@/components/ProductGrid"
import { FileText, X } from "lucide-react"
import { brandDisplayName } from "@/lib/brands"
import { quoteHref } from "@/lib/quote"
import { findModels } from "@/content/shopItems"

/** Shown on the unfiltered page: the category pages, which carry their own filters and buying advice. */
const CATEGORY_SHORTCUTS = [
  { name: "Network switches", to: "/category/network-switches", image: "/images/models/ubiquiti/usw-enterprise-24-poe.webp" },
  { name: "PoE switches", to: "/category/network-switches/poe-switches", image: "/images/models/d-link/dgs-1100-08pv2.webp" },
  { name: "Routers and firewalls", to: "/category/routers-firewalls", image: "/images/models/tp-link/er7206.webp" },
  { name: "Access points", to: "/category/wireless/access-points", image: "/images/models/tp-link/eap670.webp" },
  { name: "IP phones and PBX", to: "/category/ip-telephony", image: "/images/models/grandstream/grp2615.webp" },
  { name: "Cameras and smart home", to: "/category/smart-home-security", image: "/images/models/tp-link/tapo-c200.webp" },
  { name: "Accessories", to: "/category/networking-accessories", image: "/images/models/d-link/dem-310gt.webp" },
]

const ProductsPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(location.search)
  const page = Number(params.get("page") || 1)
  const search = params.get("search") || ""
  const category = params.get("category") || ""
  const subcategory = params.get("subcategory") || ""
  const parent_id = params.get("parent_id") || ""
  const brand = params.get("brand") || ""
  const limit = 20
  // Always use high limit when category or brand is selected to ensure we get all products for frontend filtering
  // This is necessary because we filter by brand/subcategory on the frontend
  const effectiveLimit = (category || brand) ? 1000 : limit
  // The ERP ignores `order_by` (verified against the live API), so ordering is
  // done here. Sorting one server page would only order the 20 rows already on
  // screen.
  const hasExplicitSort = (params.get("sort") || "popularity") !== "popularity"
  const allProductsLimit = hasExplicitSort ? 1000 : limit

  const resultsRef = useRef<HTMLDivElement>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false) // State for mobile sidebar
  // List or grid, remembered in this browser like Microless's own switch.
  const [view, setViewState] = useState<ViewMode>(() => {
    try {
      return window.localStorage.getItem("hamtos_listing_view") === "list" ? "list" : "grid"
    } catch {
      return "grid"
    }
  })
  const setView = (next: ViewMode) => {
    setViewState(next)
    try {
      window.localStorage.setItem("hamtos_listing_view", next)
    } catch {
      // Storage blocked: the choice just lasts for this visit.
    }
  }
  const sortParam = params.get("sort") || "popularity"
  const sort: SortValue = (SORT_OPTIONS.some((o) => o.value === sortParam) ? sortParam : "popularity") as SortValue

  // Scroll to top when component mounts and when tab changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if ("scrollBehavior" in document.documentElement.style) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" })
    } else {
      window.scrollTo(0, 0)
    }
  }, [])

  // Fetch categories for sidebar
  // Same shared arguments as the header, which is mounted on every page — so
  // this listing reads the tree the header already fetched instead of asking
  // for its own copy of the same payload.
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories(CATEGORY_TREE_PARAMS)
  const categories = categoriesData?.data || []

  // Get subcategories based on selected category or all subcategories
  const subcategories = useMemo(() => {
    if (!category) {
      // Show all subcategories from all categories
      return categories.flatMap((cat: any) => cat.children || [])
    }
    // Show subcategories of selected category
    const selectedCat = categories.find((cat: any) => String(cat.id) === category)
    return selectedCat?.children || []
  }, [categories, category])

  // Fetch brands for sidebar
  const { data: brandsData, isLoading: brandsLoading } = useBrands({ limit: 100 })
  const brands = brandsData?.data || []

  // 1. Search - disable when both search and brand are active (we use brandData instead)
  // Otherwise use server-side pagination
  const searchLimit = (search && brand) ? 1000 : limit
  const searchStart = (search && brand) ? 1 : (page - 1) * limit + 1
  const {
    data: searchData,
    isLoading: searchLoading,
    error: searchError,
  } = useProductSearch({
    q: search,
    limit: searchLimit,
    start: searchStart, // Get all results if brand filter is active
    type: "all",
    include: "brand,category,photos",
  })
  // Note: When both search and brand are active, we use brandData, not searchData
  
  // Main category products - always use high limit when category is selected for frontend filtering
  // Explicitly set start: 1 to ensure we get the first page with all products
  const {
    data: categoryData,
    isLoading: categoryLoading,
    error: categoryError,
  } = useProductsByCategory(category, {
    limit: effectiveLimit,
    start: 1,
    include: "brand,category,photos",
    parent_id: parent_id || undefined,
  });

  // Products by brand - always use high limit to get all products for filtering
  const {
    data: brandData,
    isLoading: brandLoading,
    error: brandError,
  } = useProductsByBrand(brand, {
    limit: brand ? effectiveLimit : limit,
    start: 1, // Explicitly set start to 1 to get first page
    include: "brand,category,photos",
  });

  // Debug: Log when brand data changes (especially when both search and brand are active)
  useEffect(() => {
    if (brand && brandData) {
      console.log('Brand data updated:', {
        brand,
        search,
        productsCount: brandData?.products?.length || 0,
        total: brandData?.total || 0,
        brandName: brandData?.brand?.name,
        isLoading: brandLoading,
        error: brandError
      })
    }
  }, [brand, brandData, search, brandLoading, brandError])

  // All products
  const {
    data: allData,
    isLoading: allLoading,
    error: allError,
  } = useProducts({
    limit: allProductsLimit,
    // The ERP's `start` is a 1-based row offset, so page 2 of 20 begins at 21.
    // Sending 20 here re-served row 20, which put the previous page's last
    // product at the top of the next one. Matches the search query above.
    start: allProductsLimit === limit ? (page - 1) * limit + 1 : 1,
    include: "brand,category,photos",
  });

  const navigationState = location.state as { products?: any[]; categoryId?: string; parentId?: string } | undefined

  // Models on static pages (/brand/<brand>/<model>), which the ERP does not
  // know. They follow the ERP products in the same list. The ERP's own
  // category ids do not cover them, so a category filter leaves them out.
  const brandLabel = brand ? brandDisplayName(brandData?.brand?.name) : ""
  const models = useMemo(
    () =>
      navigationState?.products || category || subcategory || (brand && !brandLabel)
        ? []
        : findModels(search, brandLabel || undefined).map((m) => ({ id: m.href, name: m.name, image_url: m.image, brand: { name: m.brand }, href: m.href })),
    [navigationState, category, subcategory, brand, brandLabel, search],
  )

  // Decide which data to show and apply filters on frontend
  const products = useMemo(() => {
    console.log('🔄 Products memo recalculating:', { 
      search, 
      brand, 
      hasSearchData: !!searchData,
      hasBrandData: !!brandData,
      searchProductsCount: searchData?.results?.products?.length || 0,
      brandProductsCount: brandData?.products?.length || 0,
      category 
    })
    let baseProducts: any[] = [];
    if (navigationState?.products) {
      baseProducts = navigationState.products;
    } else if (search && brand) {
      // When both search and brand are active: use brand products API, then filter by search term
      // This ensures we get products from the selected brand that match the search
      baseProducts = brandData?.products || [];
      console.log('📦 Using brand products (will filter by search):', { 
        count: baseProducts.length, 
        brand,
        search,
        brandDataExists: !!brandData,
        brandLoading,
        brandError,
        sampleProduct: baseProducts[0] ? {
          id: baseProducts[0].id,
          name: baseProducts[0].name,
          brand: baseProducts[0].brand
        } : null
      })
    } else if (search) {
      // Search only (no brand filter)
      baseProducts = searchData?.results?.products || [];
      console.log('📦 Using search products:', { 
        count: baseProducts.length, 
        brand,
        sampleBrand: baseProducts[0]?.brand 
      })
    } else if (category) {
      // When category is selected, use category data (this handles both category-only and category+brand cases)
      if (categoryData?.products && categoryData.products.length > 0) {
        baseProducts = categoryData.products;
      } else {
        // Fallback: if category data is not loaded yet, use empty array to avoid showing wrong data
        baseProducts = [];
        // A settled request that resolved the category but returned nothing is an
        // empty category, not a fault — the empty state covers it. Only warn when
        // the id didn't resolve at all, since that fails silently with a 200.
        if (!categoryLoading && !categoryError && !categoryData?.category) {
          console.warn('Category id did not resolve', { category, categoryData });
        }
      }
      // Log if API returned fewer products than total (indicates pagination issue)
      if (categoryData && categoryData.total && categoryData.products) {
        const returnedCount = categoryData.products.length;
        const totalCount = categoryData.total;
        if (returnedCount < totalCount && returnedCount < effectiveLimit) {
          console.warn(`API returned ${returnedCount} products but total is ${totalCount}. Requested limit: ${effectiveLimit}. This may cause missing products.`);
        }
      }
    } else if (brand) {
      // When only brand is selected (no category)
      baseProducts = brandData?.products || [];
    } else {
      baseProducts = allData?.data || [];
    }
    
    // Debug logging (remove in production)
    if (category && (brand || subcategory)) {
      console.log('Filtering products:', {
        baseProductsCount: baseProducts.length,
        category,
        subcategory,
        brand,
        effectiveLimit,
        categoryDataTotal: categoryData?.total,
        categoryDataLimit: categoryData?.limit,
        categoryDataProductsCount: categoryData?.products?.length,
        usingCategoryData: !!categoryData,
        usingAllData: baseProducts === allData?.data,
        sampleProduct: baseProducts[0] ? {
          id: baseProducts[0].id,
          name: baseProducts[0].name,
          brand: baseProducts[0].brand,
          brandId: typeof baseProducts[0].brand === 'object' ? baseProducts[0].brand?.id : baseProducts[0].brand,
          subcategory_id: baseProducts[0].subcategory_id,
          category_id: baseProducts[0].category_id
        } : null,
        allDLinkProducts: baseProducts.filter((p: any) => {
          const brandId = typeof p.brand === 'object' ? p.brand?.id : p.brand;
          return String(brandId) === '21' || String(brandId) === '32';
        }).length
      });
    }
    
    // Apply filters on frontend
    let filteredProducts = baseProducts;
    
    // When both search and brand are active: brand products are already filtered by brand,
    // so we only need to filter by search term
    // If search doesn't match any products, show all brand products instead (better UX)
    if (search && brand) {
      const searchLower = search.toLowerCase();
      const beforeCount = filteredProducts.length;
      const searchFiltered = filteredProducts.filter((item: any) => {
        const name = (item.name || '').toLowerCase();
        const code = (item.code || '').toLowerCase();
        const description = ((item.description || item.details || item.product_details || '')).toLowerCase();
        const matches = name.includes(searchLower) || code.includes(searchLower) || description.includes(searchLower);
        return matches;
      });
      
      // If search filter results in 0 products, show all brand products instead
      // This provides better UX - user can see products from the brand they selected
      if (searchFiltered.length === 0 && beforeCount > 0 && !models.length) {
        console.log('🔍 Search filter returned 0 results, showing all brand products instead:', {
          search,
          searchLower,
          brand,
          brandProductsCount: beforeCount
        });
        // Keep all brand products (don't apply search filter)
        filteredProducts = filteredProducts; // Already set to baseProducts
      } else {
        filteredProducts = searchFiltered;
        console.log('🔍 Applied search filter on brand products:', {
          search,
          searchLower,
          brand,
          beforeCount,
          afterCount: filteredProducts.length,
          sampleMatches: filteredProducts.slice(0, 3).map((p: any) => ({
            id: p.id,
            name: p.name,
            nameMatch: (p.name || '').toLowerCase().includes(searchLower),
            codeMatch: (p.code || '').toLowerCase().includes(searchLower)
          }))
        });
      }
    }
    // Apply brand filter on frontend if brand is selected (but not when search + brand, handled above)
    else if (brand) {
      // Brand is stored as brand code (e.g., "D-001"), need to find matching products
      const brandCode = brand; // brand is already the code
      const beforeCount = filteredProducts.length;
      
      // Get brand ID from brands list to match by ID if code is not available in product
      const selectedBrand = brands.find((b: any) => b.code === brandCode);
      const brandId = selectedBrand?.id ? String(selectedBrand.id) : null;
      
      console.log('🔍 Applying brand filter:', { 
        brandCode, 
        brandId,
        baseProductsCount: baseProducts.length,
        sampleProducts: baseProducts.slice(0, 5).map((p: any) => ({
          id: p.id,
          name: p.name,
          brand: p.brand,
          brandType: typeof p.brand,
          brandCode: typeof p.brand === 'object' ? p.brand?.code : null,
          brandId: typeof p.brand === 'object' ? p.brand?.id : (typeof p.brand === 'string' || typeof p.brand === 'number' ? String(p.brand) : null),
          brand_id: p.brand_id
        }))
      })
      
      let matchCount = 0;
      filteredProducts = baseProducts.filter((item: any) => {
        let itemBrandId: string | null = null;
        let itemBrandCode: string | null = null;
        
        // Extract brand ID and code from product
        if (typeof item.brand === 'object' && item.brand !== null) {
          itemBrandId = item.brand.id ? String(item.brand.id) : null;
          itemBrandCode = item.brand.code || null;
        } else if (item.brand !== null && item.brand !== undefined) {
          itemBrandId = String(item.brand);
        }
        
        // Also check brand_id field
        if (!itemBrandId && item.brand_id) {
          itemBrandId = String(item.brand_id);
        }
        
        // Match by code first (most reliable)
        if (itemBrandCode === brandCode) {
          matchCount++;
          return true;
        }
        
        // Match by ID
        if (brandId && itemBrandId) {
          // Try exact string match
          if (itemBrandId === brandId || itemBrandId === String(brandId)) {
            matchCount++;
            return true;
          }
          // Try number comparison
          const itemBrandIdNum = Number(itemBrandId);
          const brandIdNum = Number(brandId);
          if (!isNaN(itemBrandIdNum) && !isNaN(brandIdNum) && itemBrandIdNum === brandIdNum) {
            matchCount++;
            return true;
          }
        }
        
        return false;
      });
      
      if (matchCount === 0 && baseProducts.length > 0) {
        console.warn('⚠️ No brand matches found. Sample product brands:', {
          brandCode,
          brandId,
          sampleBrands: baseProducts.slice(0, 5).map((p: any) => ({
            productId: p.id,
            productName: p.name,
            brand: p.brand,
            brandType: typeof p.brand,
            extractedBrandId: typeof p.brand === 'object' ? String(p.brand?.id || '') : String(p.brand || ''),
            extractedBrandCode: typeof p.brand === 'object' ? p.brand?.code : null
          }))
        });
      }
      
      console.log('✅ After brand filter:', { 
        beforeCount, 
        afterCount: filteredProducts.length, 
        brandCode,
        brandId,
        filteredCount: filteredProducts.length,
        sampleFiltered: filteredProducts[0] ? {
          id: filteredProducts[0].id,
          name: filteredProducts[0].name,
          brand: filteredProducts[0].brand
        } : null
      });
    }
    
    // Apply subcategory filter on frontend if subcategory is selected
    if (subcategory) {
      const subcategoryIdNum = Number(subcategory);
      const beforeCount = filteredProducts.length;
      filteredProducts = filteredProducts.filter((item: any) => {
        // Check subcategory_id field (primary check)
        if (item.subcategory_id) {
          return String(item.subcategory_id) === subcategory || item.subcategory_id === subcategoryIdNum;
        }
        // Fallback: check if category object matches subcategory
        if (typeof item.category === 'object' && item.category?.id) {
          return String(item.category.id) === subcategory || item.category.id === subcategoryIdNum;
        }
        // Fallback: check category_id if it matches subcategory
        if (item.category_id) {
          return String(item.category_id) === subcategory || item.category_id === subcategoryIdNum;
        }
        return false;
      });
      console.log('After subcategory filter:', { beforeCount, afterCount: filteredProducts.length, subcategory, subcategoryIdNum });
    }
    
    return filteredProducts;
  }, [navigationState, search, searchData, brand, brandData, category, categoryData, categoryLoading, categoryError, subcategory, allData, brands, models]);

  // Determine loading and error states based on active filters
  // When both search and brand are active, we use brandData, so wait for brandLoading
  const isLoading = (search && brand)
    ? brandLoading  // When both search and brand, we use brandData, so wait for brand to load
    : search 
    ? searchLoading 
    : category 
    ? categoryLoading 
    : brand 
    ? brandLoading 
    : allLoading;
  const error = (search && brand)
    ? brandError  // When both search and brand, check brandError
    : search 
    ? searchError 
    : category 
    ? categoryError 
    : brand 
    ? brandError 
    : allError;

  // Get category name from API if category is selected
  const categoryName = category ? categoryData?.category?.name || "Category" : ""

  // Get brand name from API if brand is selected
  const brandName = brand ? brandDisplayName(brandData?.brand?.name) || "Brand" : ""

  // Handle category change
  const handleCategoryChange = (catId: string) => {
    const searchParams = new URLSearchParams(location.search)
    if (catId) {
      searchParams.set("category", catId)
    } else {
      searchParams.delete("category")
    }
    // Keep subcategory and brand for faceted filtering
    searchParams.delete("page") // Reset page when category changes
    navigate({ search: searchParams.toString() })
    // Don't close sidebar - allow multiple selections
  }

  // Handle subcategory change
  const handleSubcategoryChange = (subcatId: string) => {
    const searchParams = new URLSearchParams(location.search)
    if (subcatId) {
      searchParams.set("subcategory", subcatId)
    } else {
      searchParams.delete("subcategory")
    }
    // Keep category and brand for faceted filtering
    searchParams.delete("page") // Reset page when subcategory changes
    navigate({ search: searchParams.toString() })
    // Don't close sidebar - allow multiple selections
  }

  // Handle brand change - now uses brand code instead of brand ID
  const handleBrandChange = (brandCode: string) => {
    const searchParams = new URLSearchParams(location.search)
    if (brandCode) {
      searchParams.set("brand", brandCode) // Store brand code in URL (e.g., "D-001")
    } else {
      searchParams.delete("brand")
    }
    // Keep category and subcategory for faceted filtering
    searchParams.delete("page") // Reset page when brand changes
    navigate({ search: searchParams.toString() })
    // Close sidebar on mobile when brand is selected
    setIsSidebarOpen(false)
  }

  const handleSortChange = (value: SortValue) => {
    const searchParams = new URLSearchParams(location.search)
    if (value === "popularity") {
      searchParams.delete("sort")
    } else {
      searchParams.set("sort", value)
    }
    searchParams.delete("page")
    navigate({ search: searchParams.toString() })
  }

  // Determine if we're using frontend filtering (category/brand/subcategory selected)
  // Note: When search + brand is used, we filter search results on frontend
  const isFrontendFiltering = !!(category || brand || subcategory || hasExplicitSort)
  
  // Calculate pagination
  // When filters are applied, we filter on frontend, so use filtered products length
  // When no filters, use server-side pagination (API handles pagination)
  let totalFilteredProducts = 0
  let totalPages = 1
  
  if (isFrontendFiltering) {
    // Frontend filtering: paginate filtered results
    totalFilteredProducts = products.length + models.length
    totalPages = totalFilteredProducts > 0 ? Math.ceil(totalFilteredProducts / limit) : 1
  } else {
    // Server-side pagination: use API total
    if (search) {
      // Use total from API response, not the current page's product count
      totalFilteredProducts = Number(searchData?.total || 0) + models.length
      totalPages = totalFilteredProducts > 0 ? Math.ceil(totalFilteredProducts / limit) : 1
    } else {
      totalFilteredProducts = Number(allData?.total || 0) + models.length
      totalPages = totalFilteredProducts > 0 ? Math.ceil(totalFilteredProducts / limit) : 1
    }
  }
  
  // Reset to page 1 if current page exceeds total pages (e.g., after filtering)
  // Only reset when filters change, not when user clicks pagination
  const prevFiltersRef = useRef<{ category: string; subcategory: string; brand: string; search: string }>({ 
    category, 
    subcategory, 
    brand, 
    search
  })
  
  useEffect(() => {
    const filtersChanged = 
      prevFiltersRef.current.category !== category ||
      prevFiltersRef.current.subcategory !== subcategory ||
      prevFiltersRef.current.brand !== brand ||
      prevFiltersRef.current.search !== search
    
    // Only reset if filters changed and current page is invalid
    if (filtersChanged) {
      // Read current page from URL to check if it's valid
      const currentPage = Number(new URLSearchParams(location.search).get("page") || 1)
      if (currentPage > totalPages && totalPages > 0) {
        const searchParams = new URLSearchParams(location.search)
        searchParams.delete("page")
        navigate({ search: searchParams.toString() }, { replace: true })
      }
      // Update ref with current filter values
      prevFiltersRef.current = { category, subcategory, brand, search }
    }
  }, [category, subcategory, brand, search, totalPages, navigate, location.search])
  
  // Slice products for current page only when using frontend filtering
  // When no filters, products are already paginated by the API
  const sortedProducts = useMemo(() => {
    const copy = isFrontendFiltering ? [...products, ...models] : [...products]
    switch (sort) {
      case "name_asc":
        return copy.sort((a: any, b: any) => String(a.name || "").localeCompare(String(b.name || "")))
      default:
        // `views` is the ERP's own popularity counter.
        return copy.sort((a: any, b: any) => Number(b.views || 0) - Number(a.views || 0))
    }
  }, [products, models, sort, isFrontendFiltering])

  const paginatedProducts = useMemo(() => {
    if (isFrontendFiltering) {
      // Frontend filtering: slice the filtered products array
      const startIndex = (page - 1) * limit
      const endIndex = startIndex + limit
      return sortedProducts.slice(startIndex, endIndex)
    } else {
      // Server-side pagination: use products directly (already paginated by API).
      // The models take the places left after the last ERP product.
      const erpTotal = totalFilteredProducts - models.length
      const from = (page - 1) * limit
      return [...sortedProducts, ...models.slice(Math.max(0, from - erpTotal), Math.max(0, from + limit - erpTotal))]
    }
  }, [sortedProducts, models, page, limit, isFrontendFiltering, totalFilteredProducts])

  const handlePageChange = (newPage: number) => {
    // Prevent invalid page numbers
    if (newPage < 1 || (totalPages > 0 && newPage > totalPages)) {
      return
    }
    
    const searchParams = new URLSearchParams(location.search)
    if (newPage > 1) {
      searchParams.set("page", String(newPage))
    } else {
      searchParams.delete("page")
    }
    // Use replace: false to allow browser back/forward navigation
    navigate({ search: searchParams.toString() }, { replace: false })

    // Paging from the bottom would otherwise leave the reader mid-list while the
    // new page renders above them, so ease back up to the top of the results.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    resultsRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    })
  }

  // Every filter in play, as a removable chip above the results.
  const clearParams = (...keys: string[]) => {
    const next = new URLSearchParams(location.search)
    keys.forEach((key) => next.delete(key))
    next.delete("page")
    navigate({ search: next.toString() })
  }
  const filterChips: FilterChip[] = [
    search && { label: `“${search}”`, onRemove: () => clearParams("search") },
    category && categoryName && { label: categoryName, onRemove: () => clearParams("category", "subcategory", "parent_id") },
    brand && brandName && { label: brandName, onRemove: () => clearParams("brand") },
  ].filter(Boolean) as FilterChip[]

  const listingHeading = (() => {
    if (search && brand) return `${brandName} results for “${search}”`
    if (search && category) return `${categoryName} results for “${search}”`
    if (search) return `Results for “${search}”`
    if (brand && category) return `${brandName} Products in ${categoryName}`
    if (brand) return `${brandName} Products`
    if (category) return categoryName
    return "All Products"
  })()
  const isFiltered = !!(search || category || brand || subcategory || page > 1)
  const listingSubject = brand || category ? listingHeading : "IT & Networking Products"

  return (
    <>
    <Seo
      title={isFiltered ? `${listingHeading} | Hamtos Computers` : ALL_PRODUCTS_META.title}
      description={isFiltered ? `${listingSubject} from Hamtos Computers in Dubai. Ask for a quotation, with delivery to the UAE and Africa.` : ALL_PRODUCTS_META.description}
      // Every /products listing variant is noindex, follow: the prerendered
      // /category/ hubs are the indexable listing pages. Google reported the
      // ?category/?brand/?search variants as soft 404s and duplicates.
      noindex
    />
    <section className="brand-surface">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <nav aria-label="Breadcrumb" className="text-[13px] text-white/75">
          <Link to="/" className="hover:text-white hover:underline">
            Home
          </Link>{" "}
          &rsaquo; <span className="text-white">Products</span>
        </nav>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="min-w-0">
            <h1 className="text-[28px] font-bold leading-[1.15] text-white md:text-[36px]">{listingHeading}</h1>
            <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.6] text-white/85">
              Every product is priced on quotation. Add what you need to your quote list and send it as one request.
            </p>
          </div>
          <Link
            to={quoteHref("listing-page", search || undefined)}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-[15px] font-semibold text-[#004672] transition-colors hover:bg-white/90"
          >
            <FileText size={17} aria-hidden />
            Ask for quotation
          </Link>
        </div>
        {!isFiltered && (
          <ul className="scrollbar-hidden -mx-4 mt-6 flex gap-3 overflow-x-auto px-4 lg:grid lg:grid-cols-7">
            {CATEGORY_SHORTCUTS.map((c) => (
              <li key={c.to} className="w-[150px] shrink-0 lg:w-auto">
                <Link to={c.to} className="group block h-full overflow-hidden rounded-xl bg-white">
                  <span className="flex h-[104px] items-center justify-center p-2">
                    <img src={c.image} alt="" width={130} height={76} className="h-full w-full object-contain" />
                  </span>
                  <span className="block border-t border-black/10 px-3 py-2.5 text-[14px] font-semibold leading-snug text-[#0f2433] group-hover:text-[#0b6fb3]">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
    <div className="container mx-auto flex flex-col gap-6 px-4 py-6 lg:flex-row lg:gap-8">
      {/* Mobile Filter Button */}
      <div
        className={`fixed inset-y-0 left-0 z-[150] h-full w-72 bg-card shadow-lg transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:relative lg:h-auto lg:w-[240px] lg:flex-shrink-0 lg:translate-x-0 lg:overflow-visible lg:border-r lg:border-line lg:bg-transparent lg:pr-5 lg:shadow-none transition-transform duration-300 ease-in-out overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 lg:p-0">
          <div className="flex justify-between items-center mb-6 lg:hidden">
            <h3 className="text-lg font-semibold text-ink">Filters</h3>
            <button onClick={() => setIsSidebarOpen(false)} aria-label="Close filters" className="rounded-full p-2 text-ink hover:bg-fg/[0.06]">
              <X size={20} />
            </button>
          </div>

          <ProductFilters
            categories={categories.filter((c: any) => c.product_count === undefined || Number(c.product_count) > 0).map((c: any) => ({ id: String(c.id), name: c.name, count: Number(c.product_count) || undefined }))}
            subcategories={subcategories.map((c: any) => ({ id: String(c.id), name: c.name }))}
            brands={brands.map((b: any) => ({ id: String(b.id), name: brandDisplayName(b.name), code: b.code, count: Number(b.product_count) || undefined }))}
            category={category}
            subcategory={subcategory}
            brand={brand}
            onCategoryChange={handleCategoryChange}
            onSubcategoryChange={handleSubcategoryChange}
            onBrandChange={handleBrandChange}
          />
        </div>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-[140] bg-black/50 lg:hidden" 
          onClick={(e) => {
            e.stopPropagation();
            setIsSidebarOpen(false);
          }} 
        />
      )}

      {/* Main Content */}
      <div ref={resultsRef} className="min-w-0 flex-1 scroll-mt-32">

        <ListingToolbar
          rangeStart={totalFilteredProducts === 0 ? 0 : (page - 1) * limit + 1}
          rangeEnd={Math.min(page * limit, totalFilteredProducts)}
          total={totalFilteredProducts}
          chips={filterChips}
          onClearAll={() => {
            navigate({ pathname: "/products", search: "" })
          }}
          sort={sort}
          onSortChange={handleSortChange}
          view={view}
          onViewChange={setView}
          onOpenFilters={() => setIsSidebarOpen(true)}
        />

        {isLoading && <ProductGrid products={[]} isLoading />}
        {error && !isLoading && (
          <div className="mt-4 rounded-xl bg-card px-6 py-10 text-center text-[15px] text-ink-body ring-1 ring-line">
            Products could not be loaded. Refresh the page to try again, or{" "}
            <a href="#quote-form" className="font-medium text-link underline">
              send us your list
            </a>
            .
          </div>
        )}
        {!isLoading && !error && (
          <>
            <ProductGrid
              products={paginatedProducts.map((item: any) => ({
                id: item.id,
                name: item.name,
                href: item.href,
                image: item.image_url || (item.image ? `${import.meta.env.VITE_REACT_APP_API_URI}/assets/uploads/${item.image}` : undefined),
                // The list endpoints send the brand as an id; resolve it to a name
                // from the brand list already loaded for the sidebar.
                brand:
                  typeof item.brand === "object" && item.brand
                    ? (item.brand as any).name
                    : brands.find((b: any) => String(b.id) === String(item.brand))?.name || "",
              }))}
              viewMode={view}
              query={search || undefined}
              insert={<HelpCard source="listing-help" subject={search || undefined} />}
            />

            {/* An empty result has no page 1 to offer, so the control stays
                hidden there rather than showing a lone highlighted "1". */}
            {totalFilteredProducts > 0 && (
              <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
            )}
          </>
        )}
      </div>
    </div>

    <div className="pb-14">
      <QuotePanel
        source="listing-panel"
        title="Send us your list"
        text="Buying for a project or a shop? One request can cover every item, with bulk pricing on larger quantities."
        points={["Model numbers and quantities, if you have them", "What you need to connect, if you do not", "The country and city we should deliver to"]}
      />
    </div>
    </>
  )
}

export default ProductsPage
