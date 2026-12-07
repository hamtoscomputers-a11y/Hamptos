import React from 'react';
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
      <Outlet />
    </main>
    <BackToTop />
    <Footer />
  </div>
);

export default MainLayout;
