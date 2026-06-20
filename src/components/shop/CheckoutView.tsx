import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, ChevronLeft, CreditCard, ShoppingBag, ShieldCheck, ArrowLeft, Loader2, Sparkles, Wallet, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toPersianDigits, formatPriceFA } from '../../utils/faUtils';

export const CheckoutView: React.FC = () => {
  const { cart, clearCart, navigateTo, addToast, userProfile, createOrder } = useApp();

  const [step, setStep] = useState<number>(1); // 1: Shipping, 2: Payment, 3: Completed
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wallet'>('card');

  // Form states
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [address, setAddress] = useState(userProfile.address);
  const [city, setCity] = useState('تهران');
  const [postal, setPostal] = useState('۱۴۱۵۶۷۸۹۰۱');
  const [cardName, setCardName] = useState(userProfile.name);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Generated static order metadata
  const [placedOrderId, setPlacedOrderId] = useState<string>('');
  const [copiedOrderId, setCopiedOrderId] = useState<boolean>(false);

  // Cart math
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const freeShippingThreshold = 45;
  const shipping = subtotal === 0 ? 0 : subtotal >= freeShippingThreshold ? 0 : 4.5; // in USD representation
  const tax = subtotal * 0.09; // 9% VAT
  const total = subtotal + shipping + tax;

  // Wallet math
  const orderTomanCost = Math.round(total * 10) * 10000;
  const hasSufficientWalletBalance = userProfile.balance >= orderTomanCost;

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && address.trim() && city.trim() && postal.trim()) {
      setStep(2);
    } else {
      addToast('لطفاً مشخصات آدرس ارسال سفارش را تکمیل کنید', 'error');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === 'wallet' && !hasSufficientWalletBalance) {
      addToast('اعتبار کیف پول الکترونیکی شما کافی نیست', 'error', 'لطفاً کیف پول خود را شارژ کنید یا با کارت بانکی پرداخت نمایید.');
      return;
    }

    if (paymentMethod === 'card' && (!cardNumber.trim() || !cardExpiry.trim() || !cardCvv.trim())) {
      addToast('لطفاً اطلاعات کارت بانکی را بصورت کامل و صحیح وارد کنید', 'error');
      return;
    }

    setIsLoading(true);
    
    // Simulate premium bank gateway latency
    setTimeout(() => {
      setIsLoading(false);
      
      const orderPayload = {
        items: cart.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity,
          size: item.size,
          grind: item.grind,
          price: item.price
        })),
        total,
        status: 'processing' as const,
        shippingAddress: `${city}، ${address}، کدپستی: ${postal}`,
        paymentMethod
      };

      const placedOrder = createOrder(orderPayload);
      setPlacedOrderId(placedOrder.id);
      setStep(3);
    }, 1400);
  };

  const handleCopyOrder = () => {
    navigator.clipboard.writeText(placedOrderId);
    setCopiedOrderId(true);
    addToast('کد رهگیری سفارش کپی شد', 'success', placedOrderId);
    setTimeout(() => setCopiedOrderId(false), 2000);
  };

  const handleDoneClick = () => {
    clearCart();
    navigateTo('home');
  };

  if (cart.length === 0 && step !== 3) {
    /* Empty Checkout state */
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4 px-4 text-right">
        <div className="w-16 h-16 rounded-full bg-espresso-100 flex items-center justify-center text-espresso-400 mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-espresso-950">سبد سفارش شما خالی است</h2>
        <p className="text-xs text-espresso-600 leading-relaxed">جهت نهایی کردن خرید، ابتدا باید دانه‌های خوش‌طعم و تجهیزات کافی‌شاپ به کاتالوگ یا سبد خرید بیفزایید.</p>
        <button
          onClick={() => navigateTo('shop')}
          className="bg-[#2C1810] hover:bg-terracotta-500 text-[#FDFBF7] font-bold px-6 py-3 rounded-none text-xs uppercase cursor-pointer transition-colors"
        >
          بازگشت به آرشیو قهوه‌ها
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-right">
      
      {/* 1. SECURE PROGRESS BAR HEADER */}
      {step !== 3 && (
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-12">
          <span className="text-xs font-bold tracking-widest text-[#D48C45] uppercase flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-terracotta-500" />
            پرداخت امن و رمزنگاری‌شده اورا
          </span>
          <div className="flex items-center justify-center gap-3 text-xs font-bold">
            <span className={`${step >= 1 ? 'text-espresso-950 font-black' : 'text-espresso-400'}`}>۱. نشانی تحویل سفارش</span>
            <ChevronLeft className="w-4 h-4 text-espresso-300" />
            <span className={`${step >= 2 ? 'text-espresso-950 font-black' : 'text-espresso-400'}`}>۲. تسویه‌حساب و پرداخت</span>
            <ChevronLeft className="w-4 h-4 text-espresso-300" />
            <span className="text-espresso-400">۳. تایید سفارش</span>
          </div>
        </div>
      )}

      {/* 2. DUAL COLUMN WORKFLOW */}
      <AnimatePresence mode="wait">
        {step < 3 ? (
          <motion.div
            key="checkout-process"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            {/* Left Column: Form setup */}
            <div className="lg:col-span-7 bg-[#FDFBF7] border border-espresso-900/10 p-8 rounded-none shadow-sm space-y-6">
              
              {step === 1 ? (
                /* Step A: Shipping Form fields */
                <form onSubmit={handleProceedToPayment} className="space-y-6">
                  <div className="flex justify-between items-center pb-2 border-b border-espresso-900/10">
                    <h2 className="font-serif text-lg font-bold text-espresso-950">۱. نشانی تحویل سفارش</h2>
                    <span className="text-[10px] text-espresso-400 uppercase tracking-widest font-bold">پروتکل امن SSL</span>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div className="space-y-2">
                      <label className="font-bold text-espresso-850 uppercase">نام و نام خانوادگی تحویل‌گیرنده</label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="جناب آقای مبین براتیان"
                        required
                        className="w-full bg-[#F2EDE4]/30 border border-espresso-900/15 rounded-none px-4 py-3 focus:outline-none focus:border-terracotta-500 font-medium"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-bold text-espresso-850 uppercase">ایمیل دریافت فاکتور و وضعیت مرسوله</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="baratianmobin13@gmail.com"
                        required
                        className="w-full bg-[#F2EDE4]/30 border border-espresso-900/15 rounded-none px-4 py-3 focus:outline-none focus:border-terracotta-500 font-mono text-left"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-bold text-espresso-850 uppercase">آدرس دقیق تحویل بسته قهوه</label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="خیابان ولیعصر، بالاتر از میدان ونک، بن‌بست آفتاب، پلاک ۱۲"
                        required
                        className="w-full bg-[#F2EDE4]/30 border border-espresso-900/15 rounded-none px-4 py-3 focus:outline-none focus:border-terracotta-500 font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="font-bold text-espresso-850 uppercase">شهر / منطقه</label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="تهران"
                          required
                          className="w-full bg-[#F2EDE4]/30 border border-espresso-900/15 rounded-none px-4 py-3 focus:outline-none focus:border-terracotta-500 font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-bold text-espresso-850 uppercase">کد پستی ده رقمی مرسوله</label>
                        <input
                          type="text"
                          value={postal}
                          onChange={(e) => setPostal(e.target.value)}
                          placeholder="۱۴۱۵۶۷۸۹۰۱"
                          required
                          className="w-full bg-[#F2EDE4]/30 border border-espresso-900/15 rounded-none px-4 py-3 focus:outline-none focus:border-terracotta-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#2C1810] text-[#FDFBF7] hover:bg-terracotta-600 transition-colors py-3.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>برو به مرحله پرداخت</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* Step B: Secure Payment forms with tabs */
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-2 border-b border-espresso-900/10">
                    <div className="flex items-center gap-2">
                      <button 
                        type="button" 
                        onClick={() => setStep(1)}
                        className="p-1 rounded-none bg-espresso-100 text-espresso-500 hover:text-espresso-800 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </button>
                      <h2 className="font-serif text-lg font-bold text-espresso-950 mr-2">۲. روش تسویه‌حساب نهایی</h2>
                    </div>
                    <span className="text-[10px] text-espresso-400 uppercase tracking-widest font-bold">سیستم احراز هویت مالی</span>
                  </div>

                  {/* Payment Method Selector Tabs */}
                  <div className="grid grid-cols-2 gap-2 border border-espresso-900/10 p-1 bg-espresso-50/50">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`py-2 text-xs font-bold rounded-none cursor-pointer text-center flex items-center justify-center gap-1.5 transition-all ${
                        paymentMethod === 'card'
                          ? 'bg-espresso-900 text-white'
                          : 'text-espresso-600 hover:bg-espresso-100'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>کارت شتاب بانکی</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('wallet')}
                      className={`py-2 text-xs font-bold rounded-none cursor-pointer text-center flex items-center justify-center gap-1.5 transition-all ${
                        paymentMethod === 'wallet'
                          ? 'bg-espresso-900 text-white'
                          : 'text-espresso-600 hover:bg-espresso-100'
                      }`}
                    >
                      <Wallet className="w-3.5 h-3.5" />
                      <span>شارژ کیف پول اورا</span>
                    </button>
                  </div>

                  {paymentMethod === 'card' ? (
                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                      <div className="bg-espresso-50 p-4 rounded-none border border-espresso-900/10 flex items-start gap-3">
                        <CreditCard className="w-5 h-5 text-terracotta-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-xs text-espresso-900 uppercase tracking-wider">پرداخت آنلاین و شتاب بانکی مطمئن</p>
                          <p className="text-[10px] text-espresso-600 leading-relaxed mt-0.5">درگاه امن متصل به شاپرک. سفارش شما بعد از تایید فوراً بسته‌بندی می‌شود.</p>
                        </div>
                      </div>

                      <div className="space-y-4 text-xs">
                        <div className="space-y-1">
                          <label className="font-bold text-espresso-800">نام دارنده کارت بانک</label>
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            className="w-full bg-[#F2EDE4]/30 border border-espresso-900/10 rounded-none px-4 py-3 focus:outline-none focus:border-terracotta-500"
                            required
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-bold text-espresso-800">شماره ۱۶ رقمی کارت عابربانک</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="۶۰۳۷ - ۹۹۱۹ - ۸۸۸۸ - ۷۷۷۷"
                            className="w-full bg-[#F2EDE4]/30 border border-espresso-900/10 rounded-none px-4 py-3 focus:outline-none focus:border-terracotta-500 font-mono text-center"
                            maxLength={19}
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="font-bold text-espresso-800">تاریخ انقضاء بن کارت</label>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="مثال: ۰۸/۰۹"
                              className="w-full bg-[#F2EDE4]/30 border border-[#2C1810]/10 rounded-none px-4 py-3 font-mono text-center"
                              required
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="font-bold text-espresso-800">کد امنیتی CVV2</label>
                            <input
                              type="text"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              placeholder="۴ رقمی"
                              className="w-full bg-[#F2EDE4]/30 border border-[#2C1810]/10 rounded-none px-4 py-3 font-mono text-center"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-terracotta-500 hover:bg-terracotta-600 font-bold text-[#FDFBF7] transition-all py-3.5 rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-2 group cursor-pointer"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>در حال تایید پرداخت دیجیتال...</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="w-4 h-4" />
                            <span>پرداخت نهایی و تایید سفارش ({formatPriceFA(total)})</span>
                          </>
                        )}
                      </button>
                    </form>
                  ) : (
                    /* Wallet Selection */
                    <form onSubmit={handlePlaceOrder} className="space-y-6">
                      <div className="bg-[#FAF2E8] p-5 rounded-none border border-terracotta-500/10 space-y-4">
                        <div className="flex items-center justify-between border-b border-espresso-900/10 pb-3">
                          <span className="text-xs text-espresso-600 font-semibold">موجودی کنونی کیف پول شما:</span>
                          <span className="font-mono font-bold text-espresso-950 text-base">{toPersianDigits(userProfile.balance.toLocaleString('en-US'))} تومان</span>
                        </div>
                        <div className="flex items-center justify-between text-xs font-bold text-espresso-800">
                          <span>مبلغ کسر شدنی بابت این فاکتور:</span>
                          <span className="text-terracotta-600 font-mono text-base">{formatPriceFA(total)}</span>
                        </div>
                      </div>

                      {!hasSufficientWalletBalance ? (
                        <div className="border border-red-500/20 bg-red-50 p-4 text-xs text-red-700 leading-relaxed font-bold space-y-3">
                          <p>⚠️ موجودی لجر کیف پول شما برای پرداخت این سفارش کافی نیست.</p>
                          <p>مابه التفاوت جهت افزایش موجودی: <span className="underline">{formatPriceFA(Math.max(0, orderTomanCost - userProfile.balance) / 10000)}</span></p>
                          <button
                            type="button"
                            onClick={() => navigateTo('profile')}
                            className="bg-red-700 text-white rounded-none px-4 py-2 font-bold hover:bg-red-800 cursor-pointer text-[10px]"
                          >
                            شارژ کانون کیف پول الکترونیکی در پروفایل
                          </button>
                        </div>
                      ) : (
                        <div className="border border-emerald-500/20 bg-emerald-50/50 p-4 text-xs text-emerald-800 leading-relaxed font-bold">
                          <p>✅ موجودی لجر شما معتبر و مکفی است. مبلغ کالا مستقیماً از لایسنس حساب کاربری کسر خواهد شد.</p>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isLoading || !hasSufficientWalletBalance}
                        className={`w-full font-bold transition-all py-3.5 rounded-none text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer ${
                          hasSufficientWalletBalance 
                            ? 'bg-espresso-950 text-white hover:bg-terracotta-600' 
                            : 'bg-espresso-200 text-espresso-400 cursor-not-allowed'
                        }`}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>تایید اعتبار حساب کاربری...</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4" />
                            <span>برداشت امن از کیف پول و نهایی‌سازی سفارش</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}

                </div>
              )}

            </div>

            {/* Right Column: Checkout item summary */}
            <div className="lg:col-span-5 bg-espresso-100/30 border border-espresso-900/10 p-6 h-fit space-y-6">
              <h3 className="font-serif text-base font-bold text-espresso-950 pb-2 border-b border-espresso-900/10 flex justify-between items-center">
                <span>فاکتور خرید قهوه تخصصی</span>
                <span className="text-[10px] text-espresso-400 font-sans tracking-wide font-bold">({toPersianDigits(cart.length)} قلم کالا)</span>
              </h3>

              {/* Items checklist scrolling view */}
              <div className="space-y-4 max-h-72 overflow-y-auto pl-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3 justify-between items-center text-xs">
                    <div className="flex gap-2.5 items-center">
                      <div className="w-10 h-10 rounded-none overflow-hidden flex-shrink-0 bg-white border border-espresso-900/5">
                        <img src={item.product.images[0]} alt={item.product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-espresso-900 line-clamp-1">{item.product.name}</h4>
                        <span className="text-[10px] text-espresso-400 block mt-0.5 font-bold">{toPersianDigits(item.size)} · {item.grind}</span>
                      </div>
                    </div>
                    <div className="text-left flex-shrink-0 font-bold text-espresso-600 font-mono">
                      <span>{toPersianDigits(item.quantity)} عدد</span>
                      <span className="block text-espresso-900 text-[11px] font-semibold mt-0.5">{formatPriceFA(item.price * item.quantity)}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Aggregated sums */}
              <div className="border-t border-espresso-900/10 pt-4 space-y-2 text-xs font-bold text-espresso-750">
                <div className="flex justify-between">
                  <span>جمع اقلام فاکتور</span>
                  <span>{formatPriceFA(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>هزینه دلیوری مستقیم فینکا</span>
                  <span>{shipping === 0 ? 'رایگان' : formatPriceFA(shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span>مالیات بر ارزش افزوده قانونی ({toPersianDigits('۹%')})</span>
                  <span>{formatPriceFA(tax)}</span>
                </div>
                <div className="border-t border-espresso-900/10 pt-3 flex justify-between font-serif font-black text-sm text-espresso-950">
                  <span>کل ارزش نهایی سفارش</span>
                  <span className="text-terracotta-600 font-sans font-bold text-base">{formatPriceFA(total)}</span>
                </div>
              </div>

              {/* Delivery ETA card */}
              <div className="p-4 rounded-none bg-white border border-espresso-900/10 flex items-start gap-2.5 text-[10px] text-espresso-500 leading-normal">
                <span className="relative flex h-2 w-2 mt-1 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>
                  <p className="font-bold text-espresso-900">هوشمندی سیستم ترابری کربن خنثی</p>
                  <p className="mt-1">تحویل تقریبی: <strong>۲ الی ۳ روز کاری</strong> با لایسنس دلیوری بهداشتی و کالیبراسیون برقی.</p>
                </span>
              </div>

            </div>
          </motion.div>
        ) : (
          /* Step C: Successful Order confirmation */
          <motion.div
            key="checkout-complete"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto bg-white border border-espresso-900/10 p-8 sm:p-12 rounded-none shadow-xl text-center space-y-8"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto relative border border-emerald-200">
              <CheckCircle2 className="w-9 h-9" />
              <div className="absolute -top-1 -right-1">
                <Sparkles className="w-4 h-4 text-terracotta-500 fill-terracotta-500" />
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold uppercase tracking-wider px-3.5 py-1 rounded-none">تایید اعتبار پرداخت</span>
              <h2 className="font-serif text-2xl font-bold text-espresso-950">محمـوله قهوه شما در ردیف روست قرار گرفت!</h2>
              <p className="text-xs text-espresso-600 max-w-sm mx-auto leading-relaxed font-bold">
                از پیوستن شما به دایره حامیان مزارع پایدار سپاسگزاریم. رسید تراکنش دیجیتال به آدرس <span className="text-espresso-950 underline">{email || 'ایمیل شما'}</span> ارسال گردید.
              </p>
            </div>

            {/* Generated Parcel invoice details */}
            <div className="bg-espresso-50 border border-espresso-900/10 rounded-none p-5 space-y-4 max-w-sm mx-auto text-xs text-right">
              <div className="flex justify-between items-center pb-2.5 border-b border-espresso-900/5">
                <span className="text-espresso-500">کد رهگیری شتاب سفارش:</span>
                <span 
                  onClick={handleCopyOrder}
                  className="font-bold text-espresso-950 flex items-center gap-1.5 cursor-pointer hover:text-terracotta-600 select-none bg-white px-2.5 py-1 rounded-none border border-espresso-900/10 font-mono"
                >
                  {placedOrderId}
                  <span className="text-[9px] uppercase font-bold text-espresso-400">
                    {copiedOrderId ? 'کپی شد!' : 'کپی'}
                  </span>
                </span>
              </div>

              <div className="space-y-1.5 font-bold text-espresso-600">
                <span className="text-[10px] uppercase tracking-wide text-espresso-400">اقلام آماده تحویل به پست</span>
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-[11px]">
                    <span>{toPersianDigits(item.quantity)}x {item.product.name} ({toPersianDigits(item.size)})</span>
                    <span>{formatPriceFA(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-espresso-900/5 pt-3 flex justify-between items-center font-bold font-serif text-espresso-950">
                <span>کل مبلغ پرداخت‌شده</span>
                <span className="text-terracotta-600 text-sm font-sans">{formatPriceFA(total)}</span>
              </div>
            </div>

            <button
              onClick={handleDoneClick}
              className="bg-espresso-950 text-[#FDFBF7] hover:bg-terracotta-600 transition-colors w-full py-4 rounded-none text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              پایان پرداخت و بازگشت به لابی خانه
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
