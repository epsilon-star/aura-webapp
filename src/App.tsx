/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/shop/CartDrawer';
import { ToastContainer } from './components/ui/ToastContainer';

// Import Views
import { HomeView } from './components/shop/HomeView';
import { ShopView } from './components/shop/ShopView';
import { ProductDetailView } from './components/shop/ProductDetailView';
import { AboutView } from './components/shop/AboutView';
import { ContactView } from './components/shop/ContactView';
import { CheckoutView } from './components/shop/CheckoutView';
import { ProfileView } from './components/shop/ProfileView';
import { CmsView } from './components/shop/CmsView';

import { motion, AnimatePresence } from 'motion/react';

const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  // Function to render the correct view based on navigation routing
  const renderCurrentView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView />;
      case 'shop':
        return <ShopView />;
      case 'product':
        return <ProductDetailView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'checkout':
        return <CheckoutView />;
      case 'profile':
        return <ProfileView />;
      case 'cms':
        return <CmsView />;
      default:
        return <HomeView />;
    }
  };


  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-espresso-900 selection:bg-terracotta-500/20 selection:text-terracotta-700">
      {/* Sticky header navigation */}
      <Navbar />

      {/* Main content slot with page transitions */}
      <main id="app-main-view" className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {renderCurrentView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent global layout nodes */}
      <Footer />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
