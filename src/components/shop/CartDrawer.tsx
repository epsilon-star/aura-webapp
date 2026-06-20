import React, { useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { toPersianDigits, formatPriceFA } from '../../utils/faUtils';

export const CartDrawer: React.FC = () => {
  const { 
    cart, 
    isCartOpen, 
    closeCart, 
    updateQuantity, 
    removeFromCart, 
    navigateTo 
  } = useApp();

  const drawerRef = useRef<HTMLDivElement>(null);

  // Close drawer on clicking Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    if (isCartOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; // prevent background scrolling
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isCartOpen, closeCart]);

  // Calculate prices
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const freeShippingThreshold = 45; // in USD representation
  const shipping = subtotal === 0 ? 0 : subtotal >= freeShippingThreshold ? 0 : 4.5; // ~$4.5 equivalent
  const tax = subtotal * 0.09; // 9% Value Added Tax in Iran (VAT)
  const total = subtotal + shipping + tax;

  const handleCheckoutClick = () => {
    closeCart();
    navigateTo('checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-espresso-950 z-50 cursor-pointer"
            onClick={closeCart}
          />

          {/* Drawer Body - Slides in from LEFT since this is an RTL layout */}
          <motion.div
            ref={drawerRef}
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 left-0 h-full w-full max-w-md bg-cream-50 z-50 shadow-2xl flex flex-col border-r border-espresso-900/10 text-right"
          >
            {/* Header */}
            <div className="p-6 border-b border-espresso-900/10 flex items-center justify-between bg-[#FDFBF7]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-espresso-900" />
                <h2 className="font-serif text-lg font-bold text-espresso-950">
                  سبد خرید شما
                </h2>
                <span className="bg-espresso-900 text-[#FDFBF7] text-xs font-bold px-2.5 py-0.5 rounded-none font-mono">
                  {toPersianDigits(cart.reduce((qty, item) => qty + item.quantity, 0))}
                </span>
              </div>
              <button
                onClick={closeCart}
                className="p-1 rounded-none hover:bg-espresso-100 text-espresso-500 hover:text-espresso-800 transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                /* Empty state */
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-16 h-16 rounded-full bg-espresso-100 flex items-center justify-center text-espresso-400">
                    <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-espresso-900">سبد سفارش شما خالی است</h3>
                  <p className="text-xs text-espresso-600 max-w-[240px] leading-relaxed">
                    با کاوش در آرشیو دانه‌های تک‌خاستگاه اتیوپی و ترکیب‌های برگزیده ما، فنجان دلخواهتان را بسازید.
                  </p>
                  <button
                    onClick={() => {
                      closeCart();
                      navigateTo('shop');
                    }}
                    className="bg-[#2C1810] text-[#FDFBF7] hover:bg-terracotta-500 transition-colors px-6 py-3 rounded-none text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    مشاهده محصولات فروشگاه
                  </button>
                </div>
              ) : (
                /* List state */
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layoutId={`cart-item-${item.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex gap-4 p-4 rounded-none bg-[#FDFBF7] border border-espresso-900/10 shadow-sm"
                  >
                    {/* Small Product Thumbnail */}
                    <div className="w-20 h-20 rounded-none overflow-hidden bg-espresso-100 flex-shrink-0 border border-espresso-900/5">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Meta info & controls */}
                    <div className="flex-grow flex flex-col">
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <h4 className="font-serif text-xs font-bold text-espresso-950 leading-tight">
                            {item.product.name}
                          </h4>
                          <span className="text-[10px] text-espresso-500 block font-bold mt-1">
                            {toPersianDigits(item.size)} · {item.grind}
                          </span>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1 rounded text-espresso-300 hover:text-red-600 transition-colors cursor-pointer"
                          aria-label={`Remove ${item.product.name} from cart`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Controls and Price line */}
                      <div className="flex items-center justify-between mt-auto pt-3">
                        {/* Quantity switcher */}
                        <div className="flex items-center border border-espresso-900/10 rounded-none bg-[#F2EDE4]/30">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 px-2.5 text-espresso-500 hover:text-espresso-800 transition-colors font-bold"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-2.5 h-2.5" />
                          </button>
                          <span className="text-xs font-bold px-2 text-espresso-950 font-mono">
                            {toPersianDigits(item.quantity)}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 px-2.5 text-espresso-500 hover:text-espresso-800 transition-colors font-bold"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-2.5 h-2.5" />
                          </button>
                        </div>

                        {/* Total Line Item price */}
                        <span className="font-sans font-bold text-xs text-espresso-950">
                          {formatPriceFA(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Sticky Order totals footer */}
            {cart.length > 0 && (
              <div className="bg-[#FDFBF7] border-t border-espresso-900/10 p-6 space-y-4">
                {/* Shipping Free Progress bar */}
                {subtotal < freeShippingThreshold && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-[11px] text-espresso-600 font-bold">
                      <span>خرید {formatPriceFA(freeShippingThreshold - subtotal)} بیشتر برای ارسال <span className="text-terracotta-600">رایگان</span></span>
                      <span className="font-mono">{toPersianDigits(Math.round((subtotal / freeShippingThreshold) * 100))}%</span>
                    </div>
                    <div className="w-full h-1 bg-[#F2EDE4] rounded-none overflow-hidden">
                      <div 
                        className="h-full bg-terracotta-500 rounded-none transition-all duration-300"
                        style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2 text-xs font-bold text-espresso-800">
                  <div className="flex justify-between">
                    <span>مبلغ کل کالاها</span>
                    <span>{formatPriceFA(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>هزینه ارسال مزارع سبز</span>
                    <span>{shipping === 0 ? 'رایگان برنزی/طلایی' : formatPriceFA(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-espresso-500">
                    <span>مالیات ارزش افزوده قانونی ({toPersianDigits('۹%')})</span>
                    <span>{formatPriceFA(tax)}</span>
                  </div>
                  <div className="border-t border-espresso-900/10 pt-2 flex justify-between font-serif font-bold text-sm text-espresso-950">
                    <span>مبلغ قابل پرداخت سفارش</span>
                    <span className="text-terracotta-600 font-sans font-bold text-base">{formatPriceFA(total)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckoutClick}
                  className="w-full bg-[#2C1810] text-[#FDFBF7] hover:bg-terracotta-600 transition-colors py-3.5 rounded-none text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>ورود به مرحله پرداخت امن</span>
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
