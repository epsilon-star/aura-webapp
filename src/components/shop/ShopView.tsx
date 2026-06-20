import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../data/products';
import { ProductCard } from './ProductCard';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, SlidersHorizontal, Sliders, RefreshCw } from 'lucide-react';
import { toPersianDigits } from '../../utils/faUtils';

export const ShopView: React.FC = () => {
  const { addToast, products } = useApp();
  
  // Local Filtering states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRoasts, setSelectedRoasts] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [search, setSearch] = useState<string>('');

  // Handle custom search event from Navbar
  useEffect(() => {
    const handleNavbarSearch = (e: Event) => {
      const query = (e as CustomEvent).detail;
      if (query) {
        setSearch(query);
        addToast('اعمال فیلتر جستجو', 'info', `کلمه کلیدی: "${query}"`);
      }
    };

    window.addEventListener('shop-search', handleNavbarSearch);
    return () => window.removeEventListener('shop-search', handleNavbarSearch);
  }, [addToast]);

  const toggleRoast = (roast: string) => {
    setSelectedRoasts((prev) => 
      prev.includes(roast) 
        ? prev.filter((r) => r !== roast) 
        : [...prev, roast]
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedRoasts([]);
    setSortBy('featured');
    setSearch('');
    addToast('فیلترها بازنشانی شدند', 'info', 'نمایش تمامی محصولات کافی‌شاپ');
  };

  // Filter & Sort Logic from the dynamic state context
  const filteredProducts = products.filter((product) => {
    // 1. Category Filter
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false;
    }
    // 2. Roast Filter
    if (selectedRoasts.length > 0 && (!product.roast || !selectedRoasts.includes(product.roast))) {
      return false;
    }
    // 3. Search Filter
    if (search.trim()) {
      const term = search.toLowerCase();
      const inName = product.name.toLowerCase().includes(term);
      const inTagline = product.tagline.toLowerCase().includes(term);
      const inNotes = product.tastingNotes?.some(n => n.toLowerCase().includes(term)) || false;
      const inOrigin = (product.origin || '').toLowerCase().includes(term);
      return inName || inTagline || inNotes || inOrigin;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high') {
      return b.price - a.price;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    // Default / Featured: popular items first
    return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-right">
      
      {/* 1. HEADER */}
      <div className="border-b border-espresso-900/10 pb-8 text-right flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-terracotta-500 uppercase block">آرشیو حسی قهوه</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-950 mt-1">
            پروفایل طعمی دلخواه خود را کشف کنید
          </h1>
          <p className="text-xs sm:text-sm text-espresso-600 max-w-xl mt-2 leading-relaxed">
            تمامی دانه قهوه‌ها تحت نظارت کارشناسان خبره در مزارع معتبر دست‌چین شده، مقدار دقیق رطوبت و تراکم آن‌ها سنجیده شده و در بستر هوای داغ با پروفایل‌های ویژه برشته می‌شوند.
          </p>
        </div>

        {/* Global Reset of Filters visible only if changed */}
        {(selectedCategory !== 'all' || selectedRoasts.length > 0 || sortBy !== 'featured' || search) && (
          <button
            onClick={handleResetFilters}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-terracotta-600 hover:text-[#FDFBF7] border border-terracotta-500/30 hover:bg-terracotta-500 rounded-none transition-all select-none cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>پاک کردن همه فیلترها</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* 2. FILTERS SIDEBAR */}
        <div className="bg-[#FDFBF7] border border-espresso-900/10 p-6 rounded-none shadow-sm space-y-8 lg:sticky lg:top-28">
          
          {/* A. Search filter */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-espresso-950 uppercase tracking-widest flex items-center gap-2">
              <Search className="w-4 h-4 text-terracotta-500" />
              <span>جستجو با کلمه کلیدی</span>
            </h3>
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجوی خاستگاه، طعم‌یاد..."
                className="w-full bg-[#F2EDE4]/50 border border-espresso-900/10 rounded-none px-3 py-2 text-xs text-espresso-900 placeholder-espresso-400 focus:outline-none focus:border-terracotta-500"
              />
            </div>
          </div>

          {/* B. Category selection list */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-espresso-950 uppercase tracking-widest flex items-center gap-2">
              <Filter className="w-4 h-4 text-terracotta-500" />
              <span>دسته‌بندی کالاها</span>
            </h3>
            <div className="flex flex-col gap-1.5">
              {[
                { label: 'بررسی همه کالکشن‌ها', id: 'all' },
                { label: 'دانه قهوه تخصصی', id: 'beans' },
                { label: 'کپسول‌های اسپرسو متعهد', id: 'capsules' },
                { label: 'تجهیزات تخصصی و دم‌افزار', id: 'equipment' },
              ].map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`text-right text-xs py-2.5 px-3 rounded-none transition-colors font-bold ${
                    selectedCategory === category.id
                      ? 'bg-[#2C1810] text-[#FDFBF7]'
                      : 'text-espresso-700 hover:bg-[#F2EDE4]'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* C. Roast Selection level */}
          {selectedCategory !== 'equipment' && (
            <div className="space-y-3 pt-4 border-t border-espresso-900/10">
              <h3 className="text-xs font-bold text-espresso-950 uppercase tracking-widest flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-terracotta-500" />
                <span>درجه برشتگی (روست)</span>
              </h3>
              <div className="space-y-2.5">
                {[
                  { id: 'light', label: 'روشن (Light)' },
                  { id: 'medium', label: 'متوسط (Medium)' },
                  { id: 'dark', label: 'تیره (Dark)' }
                ].map((roast) => (
                  <label key={roast.id} className="flex items-center gap-2.5 text-xs text-espresso-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedRoasts.includes(roast.id)}
                      onChange={() => toggleRoast(roast.id)}
                      className="rounded-none border-espresso-900/10 text-terracotta-500 focus:ring-terracotta-500/20 w-4 h-4"
                    />
                    <span>{roast.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* D. Sort Selector */}
          <div className="space-y-3 pt-4 border-t border-espresso-900/10">
            <h3 className="text-xs font-bold text-espresso-950 uppercase tracking-widest flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-terracotta-500" />
              <span>مرتب‌سازی بر اساس</span>
            </h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-[#F2EDE4]/50 border border-espresso-900/10 rounded-none px-3 py-2 text-xs text-espresso-850 focus:outline-none focus:border-terracotta-500 cursor-pointer"
            >
              <option value="featured">پیشنهاد برشته‌کار (پیش‌فرض)</option>
              <option value="price-low">قیمت: صعودی (کم به زیاد)</option>
              <option value="price-high">قیمت: نزولی (زیاد به کم)</option>
              <option value="rating">بالاترین امتیاز مشتریان</option>
            </select>
          </div>

        </div>

        {/* 3. PRODUCTS LIST GRID */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-xs text-espresso-500 px-1 border-b border-espresso-900/5 pb-2">
            <span>در حال نمایش <span className="font-bold text-espresso-900">{toPersianDigits(filteredProducts.length)}</span> محصول اصیل کافی‌شاپ</span>
            {search && <span>جستجو برای: "{search}"</span>}
          </div>

          {filteredProducts.length === 0 ? (
            /* Empty state placeholder */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center text-center p-12 bg-[#FDFBF7] border border-espresso-900/10 rounded-none space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-[#F2EDE4] flex items-center justify-center text-espresso-400">
                <Search className="w-8 h-8 stroke-[1.5]" />
              </div>
              <h3 className="font-serif text-lg font-bold text-espresso-900">هیچ محصولی یافت نشد</h3>
              <p className="text-xs text-espresso-500 max-w-sm leading-relaxed">
                متأسفانه ترکیب قهوه یا ابزاری متناسب با فیلترهای فعال یا عبارت جستجوی شما یافت نشد. درجه برشتگی را تغییر داده یا فیلترها را بازنشانی نمایید.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-espresso-900 hover:bg-terracotta-500 text-[#FDFBF7] font-bold px-5 py-2.5 rounded-none text-xs uppercase cursor-pointer"
              >
                حذف جستجو و فیلترها
              </button>
            </motion.div>
          ) : (
            /* Sensory Cards Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
