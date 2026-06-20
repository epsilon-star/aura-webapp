import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../data/products';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Star, ShoppingBag, Award, Heart, Shield, RefreshCw, Feather } from 'lucide-react';
import { toPersianDigits, formatPriceFA } from '../../utils/faUtils';

export const ProductDetailView: React.FC = () => {
  const { activeProductId, navigateTo, addToCart, addToast, products } = useApp();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedGrind, setSelectedGrind] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  // Find the current active product from the dynamic products list
  const product = products.find((p) => p.id === activeProductId);

  // Initialize selected size and grind values based on active product defaults
  useEffect(() => {
    if (product) {
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      if (product.grinds && product.grinds.length > 0) {
        setSelectedGrind(product.grinds[0]);
      }
      setQuantity(1);
      setActiveImageIdx(0);
    }
  }, [product, activeProductId]);

  if (!product) {
    /* Product Not Found State */
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4 px-4 text-right">
        <h2 className="font-serif text-2xl font-bold text-espresso-950">پروفایل برشته‌کاری یافت نشد</h2>
        <p className="text-xs text-espresso-600">محصول درخواستی یا قطعه کشت برگزیده شما ممکن است فروخته شده باشد یا هنوز ثبت نشده باشد.</p>
        <button
          onClick={() => navigateTo('shop')}
          className="bg-espresso-900 text-cream-50 font-bold px-6 py-3 rounded-none text-xs uppercase cursor-pointer hover:bg-terracotta-500 transition-colors"
        >
          بازگشت به فروشگاه قهوه
        </button>
      </div>
    );
  }

  // Adjust price based on variant sizes, following standard specialty roaster offsets
  const getCalculatedPrice = (): number => {
    if (product.category === 'beans') {
      if (selectedSize.includes('۵۰۰') || selectedSize.toLowerCase().includes('500')) return product.price + 14.50;
      if (selectedSize.includes('۱') || selectedSize.toLowerCase().includes('1k') || selectedSize.includes('هزار')) return product.price + 32.00;
    }
    if (product.category === 'capsules') {
      if (selectedSize.includes('۳۰') || selectedSize.toLowerCase().includes('30')) return product.price * 2.5;
      if (selectedSize.includes('۵۰') || selectedSize.toLowerCase().includes('50')) return product.price * 3.8;
    }
    return product.price;
  };

  const calculatedUnitPrice = getCalculatedPrice();

  const handleAddClick = () => {
    if (!selectedSize && product.sizes.length > 0) {
      addToast('لطفاً ابتدا وزن یا حجم بسته را انتخاب کنید', 'error');
      return;
    }
    if (!selectedGrind && product.grinds.length > 0) {
      addToast('لطفاً نوع آسیاب قهوه را انتخاب کنید', 'error');
      return;
    }

    addToCart(product, selectedSize, selectedGrind, calculatedUnitPrice, quantity);
  };

  // Find Related products dynamically from database list
  const relatedProducts = products.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.popular)
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 text-right">
      
      {/* 1. INTERACTIVE BACK TRIGGER BAR */}
      <div className="flex justify-between items-center py-2 flex-wrap gap-2 border-b border-espresso-900/5 pb-4">
        <button
          onClick={() => navigateTo('shop')}
          className="flex items-center gap-1 text-xs font-bold text-espresso-750 hover:text-terracotta-600 transition-colors py-1 cursor-pointer"
        >
          <span>بازگشت به آرشیو قهوه‌ها</span>
          <ChevronRight className="w-4 h-4" />
        </button>
        
        {/* SCAA Rating summary */}
        {product.roast && (
          <div className="flex items-center gap-1.5 text-xs font-bold text-terracotta-600 bg-amber-50 border border-terracotta-500/20 px-3 py-1 rounded-none">
            <Award className="w-3.5 h-3.5" />
            <span>نمره فنجان SCAA: {product.rating >= 4.9 ? toPersianDigits('۹۱.۵') + ' (عالی و کمیاب)' : toPersianDigits('۸۸.۵') + ' (تخصصی اعلا)'}</span>
          </div>
        )}
      </div>

      {/* 2. CORE DETAILS CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* A. Left column - Multi-Image gallery Under RTL, layout flows right to left naturally */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square rounded-none overflow-hidden bg-white border border-espresso-900/10 shadow-sm relative">
            
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImageIdx}
                src={product.images[activeImageIdx] || product.images[0]}
                alt={product.name}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Favorite button wrapper */}
            <button
              onClick={() => {
                setIsFavorite(!isFavorite);
                addToast(
                  !isFavorite ? 'به نشان‌شده‌ها اضافه شد' : 'از نشان‌شده‌ها حذف شد', 
                  'success', 
                  product.name
                );
              }}
              className="absolute top-4 left-4 p-3 rounded-none bg-white/80 backdrop-blur-md shadow-sm border border-espresso-900/10 hover:bg-white text-espresso-600 hover:text-red-500 transition-colors cursor-pointer"
              aria-label="Add to favorites list"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 justify-start">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-20 h-20 rounded-none overflow-hidden border transition-all relative ${
                    activeImageIdx === idx ? 'border-terracotta-500 scale-95 shadow-sm' : 'border-espresso-900/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* B. Right column - Sensory config options */}
        <div className="lg:col-span-6 space-y-8 bg-[#FDFBF7] border border-espresso-900/10 p-8 rounded-none shadow-none">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-terracotta-500 tracking-wider">
                {product.category === 'beans' ? 'دانه قهوه تخصصی میکرولوت' : product.category === 'capsules' ? 'کپسول نسپرسو زیست‌تأیید' : 'تجهیزات و ابزارآلات برشته‌کاری'}
              </span>
              <span className="text-xs font-bold text-espresso-500">
                موجودی انبار: <span className="font-mono text-espresso-900">{toPersianDigits(product.stock)} بسته</span>
              </span>
            </div>
            
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-espresso-950 tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="text-sm italic text-terracotta-600 font-bold">
              {product.tagline}
            </p>

            <div className="flex items-center gap-2 pt-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-espresso-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-espresso-900">{toPersianDigits(product.rating.toFixed(1))} ستاره</span>
              <span className="text-xs text-espresso-400">({toPersianDigits(product.reviewsCount)} دیدگاه تخصصی ثبت شده)</span>
            </div>
          </div>

          {/* Pricing indicator */}
          <div className="py-4 border-y border-espresso-900/10 flex items-center justify-between">
            <span className="text-xs text-espresso-500 font-bold uppercase tracking-wide">قیمت نهایی:</span>
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-2xl text-espresso-950">
                {formatPriceFA(calculatedUnitPrice)}
              </span>
            </div>
          </div>

          {/* Variant checklist selectors */}
          <div className="space-y-6">
            
            {/* 1. Size Selection options */}
            {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'N/A' && (
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-espresso-950 uppercase tracking-widest block">وزن بسته یا تعداد پادها</span>
                <div className="flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-xs rounded-none font-bold transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-espresso-950 text-white shadow-sm border border-espresso-950'
                          : 'bg-[#F2EDE4]/30 border border-espresso-900/10 text-espresso-800 hover:border-espresso-900'
                      }`}
                    >
                      {toPersianDigits(size)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Grind options */}
            {product.grinds && product.grinds.length > 0 && product.grinds[0] !== 'Capsule Pod Only' && product.grinds[0] !== 'N/A' && (
              <div className="space-y-2.5">
                <span className="text-xs font-bold text-espresso-950 uppercase tracking-widest block">میزان آسیاب متناسب با قهوه‌ساز شما</span>
                <div className="grid grid-cols-2 gap-2">
                  {product.grinds.map((grind) => (
                    <button
                      key={grind}
                      onClick={() => setSelectedGrind(grind)}
                      className={`p-3 text-right text-xs rounded-none font-medium border transition-colors cursor-pointer ${
                        selectedGrind === grind
                          ? 'bg-[#EFE0D5] text-espresso-950 border-espresso-900 font-bold'
                          : 'bg-[#F2EDE4]/30 border border-espresso-900/10 text-espresso-750 hover:bg-[#F2EDE4]/60'
                      }`}
                    >
                      {grind}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Quantity Switcher + CTA Add to checklist */}
            <div className="pt-4 flex items-center gap-4 flex-wrap">
              <div className="flex items-center border border-espresso-900/10 rounded-none bg-[#F2EDE4]/30 h-[48px] self-stretch">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 text-espresso-500 hover:text-espresso-800 h-full flex items-center transition-colors font-bold text-lg"
                  aria-label="Decrease"
                >
                  -
                </button>
                <span className="text-xs font-bold px-3 text-espresso-950 block select-none font-mono">
                  {toPersianDigits(quantity)}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="px-4 text-espresso-500 hover:text-espresso-800 h-full flex items-center transition-colors font-bold text-lg"
                  aria-label="Increase"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddClick}
                className="flex-grow bg-[#2C1810] hover:bg-terracotta-600 text-[#FDFBF7] transition-all h-[48px] rounded-none text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>افزودن به سبد سفارش</span>
              </button>
            </div>

          </div>

          {/* Sourcing promises */}
          <div className="pt-6 border-t border-espresso-900/10 grid grid-cols-3 gap-2 text-center text-[10px] text-espresso-500">
            <span className="flex flex-col items-center gap-1.5 font-bold">
              <Shield className="w-4 h-4 text-terracotta-500" />
              تضمین اصالت خاستگاه
            </span>
            <span className="flex flex-col items-center gap-1.5 font-bold">
              <RefreshCw className="w-4 h-4 text-terracotta-500" />
              روست کربن خنثی
            </span>
            <span className="flex flex-col items-center gap-1.5 font-bold">
              <Feather className="w-4 h-4 text-terracotta-500" />
              بسته‌بندی دستی محافظ
            </span>
          </div>

        </div>

      </div>

      {/* 3. PROFILE TECHNICAL SPECS AND ORIGIN STORY */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-8 border-t border-espresso-900/10">
        
        {/* Right column info maps */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="font-serif text-lg font-bold text-espresso-950">نقشه حسی و آزمایشگاهی قهوه</h3>
          
          <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-6 space-y-4 shadow-sm">
            
            {product.origin && (
              <div className="flex justify-between items-center text-xs py-2 border-b border-espresso-900/10">
                <span className="text-espresso-500">کشور یا مزرعه مبدا</span>
                <span className="font-bold text-espresso-900">{product.origin}</span>
              </div>
            )}

            {product.process && (
              <div className="flex justify-between items-center text-xs py-2 border-b border-espresso-900/10">
                <span className="text-espresso-500">نوع فرآوری دانه</span>
                <span className="font-bold text-espresso-900">{product.process}</span>
              </div>
            )}

            {product.elevation && (
              <div className="flex justify-between items-center text-xs py-2 border-b border-espresso-900/10">
                <span className="text-espresso-500">ارتفاع کشت از دریا</span>
                <span className="font-bold text-espresso-900">{toPersianDigits(product.elevation)}</span>
              </div>
            )}

            {/* Custom Tasting notes Map tags */}
            {product.tastingNotes && (
              <div className="space-y-2.5 pt-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D48C45] block">آروما و نت‌های حسی غالب</span>
                <div className="flex flex-wrap gap-1.5">
                  {product.tastingNotes.map((note, idx) => (
                    <span key={idx} className="px-3 py-1 bg-[#F2EDE4]/50 text-espresso-900 rounded-none text-xs font-bold border border-espresso-900/5">
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Left column description narrative */}
        <div className="lg:col-span-8 space-y-6">
          <h3 className="font-serif text-lg font-bold text-espresso-950">داستان پشت فنجان قهوه شما</h3>
          <div className="space-y-4 text-sm text-espresso-750 leading-relaxed font-sans">
            <p>{product.description}</p>
            <p>
              برشته‌کاری برای ما صرفاً گرم کردن دانه نیست؛ بلکه یک هنر فیزیکوشیمیایی دقیق است. کارشناس حسی ارشد ما ده‌ها پروفایل دمایی را روی دستگاه نمونه‌گیر برشته کرده و با مانیتورینگ آنلاین میزان جذب حرارت و فرجام ترک اول قهوه، شیرین‌ترین پتانسیل طعمی را ثبت و بر روی بقیه بسته‌ها قفل می‌نماید.
            </p>
          </div>
        </div>

      </section>

      {/* 4. CURATED RELATED SLIDER */}
      <section className="space-y-8 pt-12 border-t border-espresso-900/10">
        <h3 className="font-serif text-2xl font-bold text-espresso-950">قهوه‌های دیگری که ممکن است بپسندید</h3>
        
        {relatedProducts.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-xs text-espresso-400">محصول مرتبط دیگری در انبار مزارع موقتاً موجود نیست.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((p) => (
              <motion.div
                key={p.id}
                onClick={() => navigateTo('product', p.id)}
                whileHover={{ y: -4 }}
                className="cursor-pointer group flex flex-col p-4 bg-[#FDFBF7] border border-espresso-900/10 rounded-none shadow-sm hover:shadow-md transition-all text-right"
              >
                <div className="aspect-square rounded-none overflow-hidden mb-4 bg-espresso-100 border border-espresso-900/5">
                  <img src={p.images[0]} alt={p.name} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h4 className="font-serif font-bold text-espresso-900 group-hover:text-terracotta-500">{p.name}</h4>
                <p className="text-xs text-espresso-500 line-clamp-1 mt-1 font-medium">{p.tagline}</p>
                <div className="mt-2.5 pt-2.5 border-t border-espresso-900/10 flex justify-between items-center">
                  <span className="font-bold text-xs text-espresso-950">{formatPriceFA(p.price)}</span>
                  <span className="text-[10px] font-bold text-terracotta-500 uppercase tracking-widest flex items-center gap-1">آزمون حسی ←</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
