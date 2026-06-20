import React from 'react';
import { motion } from 'motion/react';
import { Star, Sparkles } from 'lucide-react';
import { Product } from '../../data/products';
import { useApp } from '../../context/AppContext';
import { toPersianDigits, formatPriceFA } from '../../utils/faUtils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigateTo } = useApp();

  const categoryLabels = {
    beans: 'دانه قهوه تک خاستگاه',
    capsules: 'کپسول اسپرسو سازگار',
    equipment: 'تجهیزات تخصصی و دم‌افزار'
  };

  const roastLabels = {
    light: 'روست روشن (بکر)',
    medium: 'روست متوسط (بالانس)',
    dark: 'روست تیره (سنگین)'
  };

  const mainImage = product.images[0] || 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop';

  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="group relative flex flex-col overflow-hidden rounded-none bg-[#FDFBF7] border border-espresso-900/10 shadow-sm hover:shadow-md transition-shadow cursor-pointer text-right"
      onClick={() => navigateTo('product', product.id)}
    >
      {/* Popular Badge */}
      {product.popular && (
        <span className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1 bg-terracotta-500 text-[#FDFBF7] rounded-none text-[9px] font-bold tracking-widest uppercase shadow-sm">
          <Sparkles className="w-3 h-3" />
          پیشنهاد سردبیر
        </span>
      )}

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-espresso-100">
        <motion.img
          src={mainImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="w-full h-full object-cover"
        />
        
        {/* Subtle bottom gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-5">
        {/* Category & Roast level */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold tracking-wide uppercase text-espresso-500">
            {categoryLabels[product.category]}
          </span>
          {product.roast && (
            <span className="flex items-center gap-1.5 text-[10px] font-bold">
              <span className={`w-2 h-2 rounded-full ${
                product.roast === 'light' ? 'bg-amber-400' : product.roast === 'medium' ? 'bg-amber-700' : 'bg-espresso-900'
              }`} />
              {roastLabels[product.roast]}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-serif text-base leading-tight font-bold text-espresso-900 mb-1.5 group-hover:text-terracotta-600 transition-colors">
          {product.name}
        </h3>

        {/* Tagline */}
        <p className="text-xs text-espresso-500 line-clamp-1 mb-3 font-medium">
          {product.tagline}
        </p>

        {/* Tasting Notes */}
        {product.tastingNotes && product.tastingNotes.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {product.tastingNotes.slice(0, 3).map((note, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-none bg-espresso-100 text-[10px] font-bold text-espresso-750 tracking-wide border border-espresso-900/5"
              >
                {note}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-espresso-900/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-espresso-400 block uppercase tracking-wide">بهای واحد</span>
            <span className="font-sans font-bold text-espresso-950 text-sm">{formatPriceFA(product.price)}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-espresso-900">{toPersianDigits(product.rating.toFixed(1))}</span>
            <span className="text-[10px] text-espresso-400">({toPersianDigits(product.reviewsCount)})</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
