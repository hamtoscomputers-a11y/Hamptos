import React, { Suspense } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';
import ScrollToTop from "@/components/ScrollToTop";
import { BackToTop } from "@/components/home/storefront/HomeExtras";

const MainLayout: React.FC = () => (
  <div className="min-h-screen flex flex-col">
    <ScrollToTop />
    <Header />
    <main className="flex-1">
      {/* Routes load as separate chunks (see App.tsx); header and footer stay
          in place while a page chunk arrives, so the layout does not shift. */}
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Outlet />
      </Suspense>
    </main>
    <BackToTop />
    <Footer />
  </div>
);

export default MainLayout;
