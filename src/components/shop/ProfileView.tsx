import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { motion } from 'motion/react';
import { toPersianDigits, formatPriceFA } from '../../utils/faUtils';
import { User, Mail, Phone, MapPin, Award, Wallet, Coffee, Package, Check, ArrowLeft, RefreshCw, CreditCard } from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { userProfile, updateUserProfile, orders, navigateTo } = useApp();
  
  // Local edit states
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [address, setAddress] = useState(userProfile.address);
  const [brewMethod, setBrewMethod] = useState(userProfile.brewMethod);
  const [sensoryPref, setSensoryPref] = useState(userProfile.sensoryPreference);
  
  // Wallet top up simulation
  const [topUpAmount, setTopUpAmount] = useState('۱۰۰,۰۰۰');
  const [isToppingUp, setIsToppingUp] = useState(false);

  // Status badges mapping
  const statusLabels: Record<string, { label: string; color: string }> = {
    'processing': { label: 'در حال پردازش', color: 'bg-amber-100 text-amber-700' },
    'shipped': { label: 'ارسال شده', color: 'bg-blue-100 text-blue-700' },
    'delivered': { label: 'تحویل داده شده', color: 'bg-emerald-100 text-emerald-700' }
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      email,
      phone,
      address,
      brewMethod,
      sensoryPreference: sensoryPref
    });
    setIsEditing(false);
  };

  const handleWalletRecharge = () => {
    // Convert Persian digits and format to float value
    const numericMap: Record<string, string> = { '۰':'0', '۱':'1', '۲':'2', '۳':'3', '۴':'4', '۵':'5', '۶':'6', '۷':'7', '۸':'8', '۹':'9' };
    const englishDigits = topUpAmount.replace(/[۰-۹]/g, char => numericMap[char] || char).replace(/,/g, '');
    const amountFloat = parseFloat(englishDigits);
    
    if (isNaN(amountFloat) || amountFloat <= 0) return;
    
    setIsToppingUp(true);
    setTimeout(() => {
      // Wallet balance update is calculated in terms of "Price * 10000" in Toman
      // To add custom Toman value we directly update the balance field
      updateUserProfile({
        balance: userProfile.balance + amountFloat
      });
      setIsToppingUp(false);
      setTopUpAmount('');
    }, 850);
  };

  // Determine Loyalty tier
  const getLoyaltyTier = (pts: number) => {
    if (pts >= 1000) return { label: 'طلایی اعلا', next: 'حداکثر امتیاز', progress: 100, color: 'text-yellow-600 border-yellow-500/30 bg-yellow-50/50' };
    if (pts >= 500) return { label: 'نقره‌ای', next: '۵۰۰ امتیاز تا طلایی', progress: (pts / 1000) * 100, color: 'text-slate-500 border-slate-300 bg-slate-50' };
    return { label: 'برنزی', next: 'پیشنهادهای ویژه در ۵۰۰ امتیاز', progress: (pts / 500) * 100, color: 'text-amber-800 border-amber-500/20 bg-amber-50/30' };
  };

  const tier = getLoyaltyTier(userProfile.loyaltyPoints);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Editorial Title banner */}
      <div className="mb-10 text-center md:text-right">
        <span className="text-terracotta-500 text-xs font-bold uppercase tracking-[0.3em] block mb-2">
          باشگاه مشتریان اورا
        </span>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-espresso-950">
          حساب کاربری و تاریخچه سفارش‌ها
        </h1>
        <p className="text-sm text-espresso-600 mt-2 max-w-xl">
          تنظیمات کاربری، مدیریت کیف پول الکترونیکی و رهگیری زنده محموله‌های فینکا و تجهیزات تخصصی کافی‌شاپ.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column / Side info panels - LOYALTY AND WALLET CARD */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* A. Dynamic Loyalty Card */}
          <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#D48C45] block mb-1">
                  سطح عضویت وفاداری
                </span>
                <span className="font-serif text-xl font-bold block">{userProfile.name}</span>
                <span className={`inline-block mt-2 text-xs font-bold px-2.5 py-1 border rounded-none ${tier.color}`}>
                  سطح {tier.label}
                </span>
              </div>
              <div className="w-12 h-12 rounded-full bg-espresso-900 flex items-center justify-center text-[#FDFBF7]">
                <Award className="w-6 h-6 stroke-[1.5]" />
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-espresso-900/10 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-espresso-500">مجموع دوره‌های همیاری قهوه</span>
                <span className="font-mono font-bold text-terracotta-500 text-sm">
                  {toPersianDigits(userProfile.loyaltyPoints)} امتیاز
                </span>
              </div>
              
              {/* Progress gauge */}
              <div className="w-full h-1.5 bg-[#F2EDE4] rounded-none overflow-hidden">
                <div 
                  className="h-full bg-terracotta-500 transition-all duration-500"
                  style={{ width: `${tier.progress}%` }}
                />
              </div>
              <p className="text-[10px] text-espresso-500 text-left italic">
                {tier.next}
              </p>
            </div>
          </div>

          {/* B. Digital Wallet Integration */}
          <div className="rounded-none border border-espresso-900/10 bg-espresso-950 text-[#FDFBF7] p-6 shadow-sm relative overflow-hidden">
            <div className="absolute -left-10 -bottom-10 opacity-10 pointer-events-none">
              <Wallet className="w-40 h-40" />
            </div>

            <span className="text-[10px] uppercase font-bold tracking-widest text-terracotta-500 block mb-1">
              کیف پول الکترونیکی اورا
            </span>
            <span className="text-xs text-[#F2EDE4]/70 block mb-2">تأمین اعتبار آنی سفارش‌ها بدون استرس بانکی</span>
            
            <span className="font-mono text-3xl font-bold block tracking-tight mb-6">
              {toPersianDigits(userProfile.balance.toLocaleString('en-US'))} تومان
            </span>

            {/* Quick Wallet Recharge */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <label className="text-[10px] uppercase font-bold text-terracotta-500 block">
                مبلغ افزایش اعتبار (تومان)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                  placeholder="مثلاً ۱۰۰,۰۰۰"
                  className="flex-grow bg-white/10 border border-white/20 rounded-none px-3 py-1.5 text-xs text-white focus:outline-none focus:border-terracotta-500"
                />
                <button
                  type="button"
                  onClick={handleWalletRecharge}
                  disabled={isToppingUp}
                  className="bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold px-4 py-1.5 rounded-none cursor-pointer flex items-center gap-1"
                >
                  {isToppingUp ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <CreditCard className="w-3.5 h-3.5" />}
                  <span>شارژ</span>
                </button>
              </div>
            </div>
          </div>

          {/* C. Taste Archetype Preferences */}
          <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-6 shadow-sm space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#D48C45] block">
              تنظیمات حسی و متد دم‌آوری قهوه
            </span>
            
            <div className="space-y-3">
              <div className="p-3 bg-[#F2EDE4]/30 border border-espresso-900/5">
                <span className="text-[10px] text-espresso-500 block mb-1">متد دم‌آوری محبوب خانه</span>
                <span className="text-xs font-bold text-espresso-900">{userProfile.brewMethod}</span>
              </div>
              <div className="p-3 bg-[#F2EDE4]/30 border border-espresso-900/5">
                <span className="text-[10px] text-espresso-500 block mb-1">رده حسی روست موردعلاقه</span>
                <span className="text-xs font-bold text-espresso-900 capitalize">
                  {userProfile.sensoryPreference === 'light' ? 'روست روشن (بکر میوه‌ای)' : 
                   userProfile.sensoryPreference === 'medium' ? 'روست متوسط (شکلاتی متوازن)' : 
                   userProfile.sensoryPreference === 'dark' ? 'روست تیره (سنگین و دودی)' : 'همه مشخصات حسی'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Right column / Edit profile & transactional logs */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* PROFILE DETAIL BLOCK */}
          <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-espresso-900/10 mb-6">
              <h3 className="font-serif text-lg font-bold text-espresso-950 flex items-center gap-2">
                <User className="w-5 h-5 text-terracotta-500" />
                <span>مشخصات تماس و ارسال محموله</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="text-xs font-bold text-terracotta-500 hover:text-espresso-900 transition-colors uppercase cursor-pointer underline decoration-dotted"
              >
                {isEditing ? 'انصراف' : 'ویرایش اطلاعات'}
              </button>
            </div>

            {!isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="text-[10px] text-espresso-500 block uppercase font-bold">نام و نام خانوادگی</span>
                  <div className="text-sm font-semibold flex items-center gap-2 text-espresso-900">
                    <span>{userProfile.name}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-espresso-500 block uppercase font-bold">پست الکترونیکی</span>
                  <div className="text-sm font-semibold flex items-center gap-2 text-espresso-900">
                    <Mail className="w-4 h-4 text-espresso-400" />
                    <span className="font-mono">{userProfile.email}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-espresso-500 block uppercase font-bold">شماره همراه</span>
                  <div className="text-sm font-semibold flex items-center gap-2 text-espresso-900">
                    <Phone className="w-4 h-4 text-espresso-400" />
                    <span className="font-mono">{toPersianDigits(userProfile.phone)}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-espresso-500 block uppercase font-bold">دم‌نوش‌ساز روزمره</span>
                  <div className="text-sm font-semibold flex items-center gap-2 text-espresso-900 p-1 bg-espresso-100/30">
                    <Coffee className="w-4 h-4 text-espresso-500" />
                    <span>{userProfile.brewMethod}</span>
                  </div>
                </div>

                <div className="md:col-span-2 space-y-1 pt-2 border-t border-espresso-900/5">
                  <span className="text-[10px] text-espresso-500 block uppercase font-bold">نشانی دقیق ارسال سفارش‌ها</span>
                  <div className="text-sm font-semibold flex items-center gap-2 text-espresso-900 leading-relaxed">
                    <MapPin className="w-4 h-4 text-terracotta-500 flex-shrink-0" />
                    <span>{userProfile.address}</span>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleProfileSave} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-espresso-750 block">نام کامل</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-espresso-750 block">ایمیل</label>
                    <input
                      type="email"
                      value={email}
                      className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500 font-mono text-left"
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-espresso-750 block">موبایل</label>
                    <input
                      type="text"
                      value={phone}
                      className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500 font-mono"
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-espresso-750 block">دم‌افزار محبوب فرآیند دم‌آوری</label>
                    <input
                      type="text"
                      value={brewMethod}
                      className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500"
                      onChange={(e) => setBrewMethod(e.target.value)}
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-espresso-750 block">رده حسی دلخواه روست</label>
                    <div className="flex gap-4 pt-2">
                      {['light', 'medium', 'dark', 'all'].map((prf) => (
                        <label key={prf} className="flex items-center gap-1.5 text-xs font-medium cursor-pointer">
                          <input
                            type="radio"
                            name="roastPref"
                            checked={sensoryPref === prf}
                            onChange={() => setSensoryPref(prf as any)}
                            className="text-terracotta-500 focus:ring-terracotta-500/20"
                          />
                          <span className="capitalize">
                            {prf === 'light' ? 'روشن' : prf === 'medium' ? 'متوسط' : prf === 'dark' ? 'تیره' : 'همه موارد'}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-espresso-750 block">محل دقیق سکونت برای ارسال دلیوری</label>
                    <textarea
                      value={address}
                      rows={3}
                      className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500 leading-relaxed"
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-3">
                  <button
                    type="submit"
                    className="bg-espresso-900 text-white hover:bg-terracotta-500 text-xs font-bold px-5 py-2 rounded-none transition-colors cursor-pointer"
                  >
                    ذخیره تنظیمات
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="border border-espresso-900/10 text-espresso-900 text-xs px-4 py-2 rounded-none cursor-pointer"
                  >
                    لغو عملیات
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* DYNAMIC ORDER LOGS HISTORY */}
          <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-6 shadow-sm">
            <h3 className="font-serif text-lg font-bold text-espresso-950 flex items-center gap-2 pb-4 border-b border-espresso-900/10 mb-6">
              <Package className="w-5 h-5 text-terracotta-500" />
              <span>تاریخچه و وضعیت سفارش‌های ثبت شده</span>
            </h3>

            {orders.length === 0 ? (
              <div className="text-center py-10 space-y-3">
                <p className="text-xs text-espresso-500">سفارشی یافت نشد. می‌توانید همین حالا اولین بسته قهوه خود را سفارش دهید!</p>
                <button
                  type="button"
                  onClick={() => navigateTo('shop')}
                  className="bg-espresso-900 hover:bg-terracotta-500 text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-none cursor-pointer"
                >
                  برو به فروشگاه
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((ord) => {
                  const status = statusLabels[ord.status] || { label: ord.status, color: 'bg-espresso-50 text-espresso-800' };
                  return (
                    <div 
                      key={ord.id} 
                      className="border border-espresso-900/10 p-4 rounded-none bg-espresso-50/10 space-y-3 shadow-none transition-all"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-espresso-900/5 pb-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-bold text-espresso-950 font-mono">{ord.id}</span>
                          <span className="text-[10px] text-espresso-400 font-mono">{toPersianDigits(ord.date)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-none ${status.color}`}>
                            {status.label}
                          </span>
                          <span className="text-xs font-bold font-mono text-terracotta-500">
                            {formatPriceFA(ord.total)}
                          </span>
                        </div>
                      </div>

                      {/* Products in this order */}
                      <div className="space-y-1.5">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex justify-between text-xs font-medium">
                            <span className="text-espresso-800">
                              {it.productName} ({toPersianDigits(it.size)} · {it.grind})
                            </span>
                            <span className="text-espresso-550 font-mono">
                              {toPersianDigits(it.quantity)} عدد
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-espresso-900/5 flex flex-wrap items-center justify-between text-[10px] text-espresso-500">
                        <span>نوع پرداخت: {ord.paymentMethod === 'wallet' ? 'اعتبار کیف پول الکترونیکی' : 'کارت بانکی مستقیم'}</span>
                        <span className="truncate max-w-sm">نشانی دلیوری: {ord.shippingAddress}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
