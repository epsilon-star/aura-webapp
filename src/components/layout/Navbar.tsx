import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, Search, Menu, X, Coffee, MapPin, Feather, User, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toPersianDigits } from '../../utils/faUtils';

export const Navbar: React.FC = () => {
  const { cart, openCart, currentPage, navigateTo } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate total item count
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const navLinks = [
    { label: 'خانه', page: 'home' },
    { label: 'فروشگاه قهوه', page: 'shop' },
    { label: 'درباره ما', page: 'about' },
    { label: 'تماس با ما', page: 'contact' },
    { label: 'پروفایل من', page: 'profile', icon: User },
    { label: 'مدیریت (CMS)', page: 'cms', icon: Settings },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo('shop');
      setTimeout(() => {
        const searchEvent = new CustomEvent('shop-search', { detail: searchQuery.trim() });
        window.dispatchEvent(searchEvent);
      }, 50);
      setIsSearchOpen(false);
    }
  };

  return (
    <header id="app-navbar" className="sticky top-0 z-40 w-full bg-cream-50/95 backdrop-blur-md border-b border-espresso-900/10">
      {/* Top Banner Accent */}
      <div className="bg-espresso-950 text-espresso-100 px-4 py-2 text-center text-[11px] font-semibold tracking-wider uppercase">
        ⚡ ارسال رایگان قهوه‌های ارگانیک برای سفارش‌های بالای {toPersianDigits('۴۵۰,۰۰۰')} تومان
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo - Styled with elegant serif typography */}
          <div 
            className="flex items-center gap-1.5 cursor-pointer select-none"
            onClick={() => navigateTo('home')}
          >
            <span className="font-serif text-2xl font-bold tracking-tight text-espresso-950 uppercase leading-none">
              Aura<span className="text-terracotta-500 font-sans">.</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-6">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.page}
                  onClick={() => navigateTo(link.page)}
                  className={`relative py-2 px-3 text-xs uppercase tracking-wider font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                    currentPage === link.page
                      ? 'text-espresso-900'
                      : 'text-espresso-950/70 hover:text-espresso-950 hover:opacity-100'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5 opacity-80" />}
                  <span>{link.label}</span>
                  {currentPage === link.page && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-terracotta-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 lg:gap-4">
            
            {/* Search Button & Overlay */}
            <div className="relative">
              {!isSearchOpen ? (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2.5 rounded-full hover:bg-[#F2EDE4] text-espresso-800 transition-colors cursor-pointer"
                  aria-label="Open Search"
                >
                  <Search className="w-5 h-5 stroke-[1.75]" />
                </button>
              ) : (
                <motion.form 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  onSubmit={handleSearchSubmit}
                  className="flex items-center bg-[#F2EDE4]/50 border border-espresso-900/10 rounded-none px-3 py-1.5 focus-within:border-terracotta-500 transition-colors"
                >
                  <input
                    type="text"
                    placeholder="جستجو در آرشیو قهوه‌ها..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-xs text-espresso-950 bg-transparent outline-none border-none placeholder-espresso-400 py-0.5"
                    autoFocus
                  />
                  <button type="submit" className="text-espresso-600 hover:text-terracotta-600 cursor-pointer">
                    <Search className="w-4 h-4" />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="mr-2 text-espresso-400 hover:text-espresso-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              )}
            </div>

            {/* Cart Trigger */}
            <button
              onClick={openCart}
              className="flex items-center gap-2 text-xs font-bold bg-espresso-900 hover:bg-terracotta-500 text-white px-4 py-1.5 rounded-full shadow-sm cursor-pointer transition-colors duration-200"
              aria-label="View shopping cart"
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-[2]" />
              <span className="uppercase tracking-widest text-[10px]">سبد خرید ({toPersianDigits(cartItemCount)})</span>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 md:hidden rounded-full hover:bg-espresso-100/50 text-espresso-800 transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-espresso-100/50 bg-cream-50"
          >
            <div className="px-5 py-6 space-y-4">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.page}
                    onClick={() => {
                      navigateTo(link.page);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 w-full text-right py-2.5 text-base font-semibold tracking-wide border-b border-espresso-100/30 ${
                      currentPage === link.page ? 'text-terracotta-600' : 'text-espresso-800'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4 opacity-80" />}
                    <span>{link.label}</span>
                  </button>
                );
              })}

              <div className="pt-2 flex items-center gap-2 text-xs text-espresso-500">
                <MapPin className="w-4 h-4 text-terracotta-500" />
                <span>تهران، خیابان ولیعصر، خانه قهوه اورا</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
