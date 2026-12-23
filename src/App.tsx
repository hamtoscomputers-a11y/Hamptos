import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import ProductDetail from "./pages/ProductDetail";
import MainLayout from './layout/MainLayout';
import QuoteRequest from "@/pages/QuoteRequest";
import LegacyBrandRedirect from './pages/LegacyBrandRedirect';
import TermsAndConditions from './pages/TermsAndConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ReturnsAndRefundPolicy from './pages/ReturnsAndRefundPolicy';
import CountryLandingPage from './pages/CountryLandingPage';
import { QuoteProvider } from "@/components/quote/QuoteDialog";
import { HelmetProvider } from 'react-helmet-async';
import Seo from '@/components/Seo';
import { lazy } from 'react';
import { lazyPage } from '@/lib/routeChunks';
// Category and brand pages carry the static category product list (~120 KB), so
// they load as their own chunks instead of growing the main bundle. main.tsx
// waits for the chunk on a direct visit, so prerendered text stays on screen.
const CategoryPage = lazyPage('category');
const PartnersPage = lazyPage('partners');
const RuijieBrandPage = lazyPage('ruijie');
const ModelProductPage = lazyPage('model');
const BrandProductsPage = lazyPage('brand');
const ReyeeProductPage = lazyPage('reyeeModel');
// Core Web Vitals: routes that are not prerendered landing pages (the
// API-driven /products listing and the 404 page) load as their own chunks, so homepage, product, country
// and policy visitors download less JavaScript.
const AllProductsPage = lazy(() => import('./pages/AllProductsPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
import { COUNTRY_PAGES } from '@/content/countryPages';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Retries live in the axios layer (src/api/axios.ts), which also holds
      // the concurrency gate — so a replay queues behind live traffic instead
      // of adding to it. React-query's default is three more attempts per
      // query, which against this API turns one overloaded moment into four
      // times the requests that caused it.
      retry: false,
      // The catalogue does not change between page views. Without this every
      // remount refetches the lot, so returning to the homepage reopens the
      // same ~25 requests. Queries that genuinely need freshness — the
      // category listing behind the product filters — set their own.
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <QuoteProvider>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Index />} />
              {/* The footer's category rail. These once rendered a standalone
                  page of sample products; they now resolve into the real
                  catalogue so nothing off the footer is invented. Only
                  "switches" has a real counterpart here — every ERP category
                  except Networking is currently empty, so a category id would
                  land on a blank listing. The rest open the full listing, which
                  is always populated. Kept as redirects rather than deleted so
                  existing links and bookmarks still resolve. */}
              <Route path="/network-switches" element={<Navigate to="/products?search=switch" replace />} />
              <Route path="/computers-laptops" element={<Navigate to="/products" replace />} />
              <Route path="/mobiles-tablets" element={<Navigate to="/products" replace />} />
              <Route path="/electronics" element={<Navigate to="/products" replace />} />
              <Route path="/new-releases" element={<Navigate to="/products" replace />} />
              <Route path="/clearance-sale" element={<Navigate to="/products" replace />} />
              {/* Quotation-only store (14 Dec 2026): the cart, checkout and
                  order confirmation pages are retired. Old links and bookmarks
                  land on the quote form instead of a blank or 404 page. */}
              <Route path="/cart" element={<Navigate to="/get-quote" replace />} />
              <Route path="/cart/*" element={<Navigate to="/get-quote" replace />} />
              <Route path="/checkout" element={<Navigate to="/get-quote" replace />} />
              <Route path="/order-confirmation" element={<Navigate to="/get-quote" replace />} />
              <Route path="/product/:slug" element={<ProductDetail />} />
              <Route path="products" element={<AllProductsPage />} />
              <Route path="/brand/ruijie-reyee" element={<RuijieBrandPage />} />
              <Route path="/brand/ruijie-reyee/:model" element={<ReyeeProductPage />} />
              <Route path="/brand/:brandId" element={<BrandProductsPage />} />
              <Route path="/brand/:brandId/:model" element={<ModelProductPage />} />
              <Route path="/brand/:brandId/products" element={<LegacyBrandRedirect />} />
              <Route path="/get-quote" element={<><Seo title="Request a Quote | Hamtos Computers" description="Request a quote for switches, routers, firewalls and Wi-Fi from Hamtos Computers in Dubai. Bulk order pricing, with delivery to the UAE and Africa." /><QuoteRequest /></>} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/returns-and-refund-policy" element={<ReturnsAndRefundPolicy />} />
              <Route path="/category/:hubSlug" element={<CategoryPage />} />
              <Route path="/category/:hubSlug/:subSlug" element={<CategoryPage />} />
              <Route path="/partners" element={<PartnersPage />} />
              {COUNTRY_PAGES.map((page) => (
                <Route key={page.slug} path={`/${page.slug}`} element={<CountryLandingPage page={page} />} />
              ))}
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          </QuoteProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
