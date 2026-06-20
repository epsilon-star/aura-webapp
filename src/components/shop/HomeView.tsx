import React from 'react';
import { useApp } from '../../context/AppContext';
import { ProductCard } from './ProductCard';
import { motion } from 'motion/react';
import { Coffee, ArrowRight, ShieldCheck, Heart, Sparkles, Award } from 'lucide-react';
import { toPersianDigits } from '../../utils/faUtils';

export const HomeView: React.FC = () => {
  const { navigateTo, products } = useApp();

  // Pick top 3 popular products for home curation dynamically from CMS state
  const featuredProducts = products.filter((p) => p.popular).slice(0, 3);

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-espresso-950 text-cream-50 pt-24 pb-32">
        {/* Abstract background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-terracotta-700/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-espresso-800/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-right">
            
            {/* Right Tagline Column (Under RTL, it flows beautifully) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="space-y-6"
            >
              <div className="mb-4">
                <span className="text-terracotta-500 text-xs font-bold uppercase tracking-[0.3em] block">
                  مجموعه فصلی اختصاصی — {toPersianDigits('۱۴۰۵')}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-[62px] lg:text-[76px] leading-[1.1] tracking-tight text-white font-medium mb-8">
                ارتقای <br /> <span className="font-light italic text-[#FDFBF7]/90 text-3xl sm:text-[50px]">آیین قهوه صبحگاهی</span> <br /> به هنر ناب حسی.
              </h1>

              <p className="text-sm sm:text-base text-espresso-200 leading-relaxed max-w-lg">
                پیچیدگی منحصربه‌فرد خاستگاه مه‌آلود اتیوپی را کشف کنید. دانه قهوه‌های تک‌خاستگاه ویژه، برشته در دسته‌های بسیار کوچک برای وضوح طعمی بی‌سابقه و شیرینی طبیعی عسل.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => navigateTo('shop')}
                  className="bg-terracotta-500 hover:bg-terracotta-600 text-white transition-all px-9 py-4 rounded-none text-xs font-bold uppercase tracking-widest flex items-center gap-2 group cursor-pointer shadow-md"
                >
                  <span>سفارش قهوه تازه</span>
                  <ArrowRight className="w-4 h-4 group-hover:-translate-x-1.5 rotate-180 transition-transform" />
                </button>
                <button
                  onClick={() => navigateTo('about')}
                  className="bg-transparent hover:bg-white/10 text-white border border-white/20 hover:border-white/50 transition-all px-8 py-4 rounded-none text-xs font-bold uppercase tracking-widest cursor-pointer"
                >
                  داستان اصالت ما
                </button>
              </div>

              {/* USP Row */}
              <div className="grid grid-cols-3 gap-6 pt-10 border-t border-espresso-900/40">
                <div>
                  <span className="block font-serif text-2xl font-black text-terracotta-400">+{toPersianDigits(88)}</span>
                  <span className="text-[10px] tracking-wide text-espresso-300 uppercase block mt-1">امتیاز ارزیابی حسی SCAA</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl font-black text-terracotta-400">{toPersianDigits('۱۰۰%')}</span>
                  <span className="text-[10px] tracking-wide text-espresso-300 uppercase block mt-1">تجارت مستقیم با کشاورز</span>
                </div>
                <div>
                  <span className="block font-serif text-2xl font-black text-terracotta-400">سفر سبز</span>
                  <span className="text-[10px] tracking-wide text-espresso-300 uppercase block mt-1">ردپای کربن صفر درصد</span>
                </div>
              </div>
            </motion.div>

            {/* Left Image Feature Column (RTL-flowed) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
              className="relative"
            >
              <div className="absolute -inset-2 border border-terracotta-500/10 rounded-none pointer-events-none" />
              
              <div className="aspect-[4/3] rounded-none overflow-hidden shadow-2xl relative bg-espresso-900 border border-espresso-800">
                <img
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop"
                  alt="دم آوری برتر و دقیق قهوه چکه‌ای"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Embedded Floating tactile badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-espresso-950/85 backdrop-blur-md p-4 rounded-none border border-white/10 flex items-center justify-between text-xs text-stone-200">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <div>
                      <p className="font-bold text-white text-[11px] uppercase tracking-wider block">هم‌اکنون در حال برشته‌کاری</p>
                      <p className="text-espresso-300 text-[10px] mt-0.5">اتیوپی ممتاز بکر، فرآوری عسلی (شاهدانه ویژه)</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigateTo('product', 'ethiopia-yirgacheffe')}
                    className="text-terracotta-400 hover:text-white font-bold tracking-wider uppercase text-[10px] flex items-center gap-1.5 hover:underline cursor-pointer"
                  >
                    <span>جزئیات میکرولوت ←</span>
                  </button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. CATEGORIES PREVIEW CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="group relative p-10 bg-white border border-espresso-900/10 rounded-none shadow-sm hover:shadow-md transition-shadow flex flex-col items-start space-y-4">
            <div className="w-12 h-12 bg-espresso-100 rounded-none flex items-center justify-center text-espresso-900 mb-2">
              <Coffee className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-espresso-950">دانه قهوه میکرولوت</h3>
            <p className="text-xs text-espresso-600 leading-relaxed text-right">
              قهوه‌های خاستگاهی فوق‌العاده و ترکیب‌های امضاشده برشته‌شده در سطوح روشن، متوسط و تیره با نظارت متعهدانه تیم حسی.
            </p>
            <button 
              onClick={() => navigateTo('shop')}
              className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 flex items-center gap-1 group cursor-pointer pt-2"
            >
              <span>مشاهده و خرید قهوه </span>
              <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span>
            </button>
          </div>

          <div className="group relative p-10 bg-white border border-espresso-900/10 rounded-none shadow-sm hover:shadow-md transition-shadow flex flex-col items-start space-y-4">
            <div className="w-12 h-12 bg-espresso-100 rounded-none flex items-center justify-center text-espresso-900 mb-2">
              <Sparkles className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-espresso-950">کپسول‌های اسپرسو سازگار</h3>
            <p className="text-xs text-espresso-600 leading-relaxed text-right">
              پادهای آلومینیومی زیست‌تجزیه‌پذیر حاوی قهوه‌های تازه آسیاب‌شده پر از نیتروژن برای تهیه کافی‌شاپ سریع و لوکس در خانه.
            </p>
            <button 
              onClick={() => navigateTo('shop')}
              className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 flex items-center gap-1 group cursor-pointer pt-2"
            >
              <span>مشاهده کپسول‌ها </span>
              <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span>
            </button>
          </div>

          <div className="group relative p-10 bg-white border border-espresso-900/10 rounded-none shadow-sm hover:shadow-md transition-shadow flex flex-col items-start space-y-4">
            <div className="w-12 h-12 bg-espresso-100 rounded-none flex items-center justify-center text-espresso-900 mb-2">
              <Award className="w-6 h-6 stroke-[1.5]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-espresso-950">تجهیزات و دم‌افزار</h3>
            <p className="text-xs text-espresso-600 leading-relaxed text-right">
              آسیاب‌های مکانیکی اعلاء با بلبرینگ دوبل و تفلونی تیتانیوم، ابزار دم‌آوری دستی و کتری‌های برقی حرارت‌کالیبره آراسته.
            </p>
            <button 
              onClick={() => navigateTo('shop')}
              className="text-xs font-bold text-terracotta-600 hover:text-terracotta-700 flex items-center gap-1 group cursor-pointer pt-2"
            >
              <span>تجهیزات تخصصی </span>
              <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span>
            </button>
          </div>

        </div>
      </section>

      {/* 3. CURATED SELECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-right">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-espresso-100 pb-6 gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-terracotta-500 uppercase block">پیشنهاد برشته‌کار</span>
            <h2 className="font-serif text-3xl font-bold text-espresso-950 mt-2">
              قهوه‌های برگزیده فصل و کالکشن طعمی
            </h2>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold uppercase text-espresso-900 hover:text-terracotta-600 transition-colors flex items-center gap-2 group cursor-pointer self-start md:self-auto"
          >
            <span>مشاهده همه محصولات آرشیو کافی‌شاپ</span>
            <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span>
          </button>
        </div>

        {featuredProducts.length === 0 ? (
          <div className="text-center py-12 bg-white border border-espresso-900/5">
            <p className="text-xs text-espresso-500">هیچ محصول شاخصی یافت نشد. به بخش مدیریت بروید و محصولات را به عنوان محبوب علامت بزنید!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 4. BRAND STORY PHILOSOPHY HIGHLIGHT */}
      <section className="bg-espresso-100/30 py-24 border-y border-espresso-900/10 text-right">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold tracking-widest text-terracotta-500 uppercase block">اصالت خاک و فلسفه کافی شاپ</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-950 leading-tight">
                آیین جادویی تامین خاستگاه سبز و کالیبراسیون روسترها
              </h2>
              <p className="text-sm text-espresso-750 leading-relaxed">
                ما باور داریم که عالی‌ترین فنجان قهوه اسپرسو از ژنتیک غنی در دامنه‌های شیب‌دار کوهستانی، و احترام متقابل با کشاورزان محلی بومی رشد می‌کند. به همین دلیل هرگز دانه‌ سبزمان را از بازارهای فله‌ای و حراجی‌های تجاری صنعتی تهیه نمی‌کنیم.
              </p>
              <p className="text-sm text-espresso-750 leading-relaxed">
                در سایه روابط شفاف، تضمین می‌کنیم که تولیدکنندگان عضو تعاونی‌های خانوادگی بالاتر از نرخ عادلانه تجاری پاداش دریافت کنند. در مقابل، آنها میوه‌های گیلاس فوق‌العاده با قند بالا را کاملاً دستی دست‌چین و با وسواس سورت می‌کنند.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded bg-terracotta-500/10 flex items-center justify-center text-terracotta-600 mt-0.5 flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-espresso-900 uppercase">رهگیری‌پذیری صد در صدی تبار قهوه‌ها</h4>
                    <p className="text-[11px] text-espresso-500 mt-0.5">روی هر پاکت، ارتفاع خاک، نام متعهد مزرعه و ایستگاه شستشو درج شده است.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded bg-terracotta-500/10 flex items-center justify-center text-terracotta-600 mt-0.5 flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-espresso-900 uppercase">پروفایل حرارتی هوشمند روسترها</h4>
                    <p className="text-[11px] text-espresso-500 mt-0.5">تمام دسته‌ها بر روی دستگاه های هدایت دمایی پیشرفته کالیبره و بسته‌بندی می‌شوند.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => navigateTo('about')}
                  className="bg-espresso-900 hover:bg-espresso-950 text-cream-50 px-6 py-3 rounded-none text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  دیدار با قهرمانان مزرعه ما
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-12 gap-4">
                {/* Larger image block */}
                <div className="col-span-7 rounded-none overflow-hidden shadow-lg h-96 border border-espresso-900/10">
                  <img
                    src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop"
                    alt="داخل دفتر برشته کاری اورا"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grader-filter hover:scale-105 transition-all duration-500"
                  />
                </div>
                
                {/* Two stacked visuals */}
                <div className="col-span-5 flex flex-col gap-4">
                  <div className="h-[184px] rounded-none overflow-hidden shadow-md border border-espresso-900/10">
                    <img
                      src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop"
                      alt="عصاره گیری اسپرسو کربنی"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="h-[184px] bg-espresso-950 text-cream-100 flex flex-col justify-center items-start p-6 rounded-none border border-espresso-900/10 text-right">
                    <span className="text-[10px] font-bold text-terracotta-400 tracking-widest uppercase mb-1">دعوتنامه ویژه</span>
                    <h3 className="font-serif text-base font-bold text-white leading-tight">چالش حسی و ارزیابی عسلی</h3>
                    <p className="text-[10px] text-espresso-300 mt-1">تست حسی ۱۲ مدل گیشای تازه رسیده به کالیبر برشته‌کار.</p>
                    <button 
                      onClick={() => navigateTo('contact')}
                      className="text-[10px] font-bold uppercase text-terracotta-400 hover:underline mt-3 cursor-pointer"
                    >
                      رزرو رایگان صندلی کارگاه ←
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
