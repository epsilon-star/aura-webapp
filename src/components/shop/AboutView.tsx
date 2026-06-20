import React from 'react';
import { useApp } from '../../context/AppContext';
import { Coffee, Award, Shield, Heart, ArrowLeft } from 'lucide-react';
import { toPersianDigits } from '../../utils/faUtils';

export const AboutView: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="space-y-20 pb-20 text-right">
      
      {/* 1. HERO HEADER BANNER */}
      <section className="bg-espresso-950 text-cream-50 pt-20 pb-24 text-center space-y-4 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-terracotta-700/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-espresso-800/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 space-y-4 relative z-10">
          <span className="text-xs font-bold tracking-widest text-terracotta-500 uppercase">داستان ما و فلسفه برشته‌کاری اورا</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
            در جستجوی فنجان قهوه بی‌نقص و اصیل
          </h1>
          <p className="text-xs sm:text-sm text-espresso-200 leading-relaxed max-w-2xl mx-auto font-medium">
            اورا توسط جمعی از عاشقان دیوانه قهوه، متخصصین علوم حسی و فعالان محیط‌زیست پایه‌گذاری شد. هدف ما ایجاد یک سیستم شفاف، کاملاً قابل ردیابی و با کیفیتی بی‌نظیر در خاورمیانه است.
          </p>
        </div>
      </section>

      {/* 2. THE CHRONOLOGY / STORY MATTE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-espresso-950 leading-tight">
              تلاقی علم شیمی و ذوق برشته‌کاری حسی
            </h2>
            <p className="text-xs sm:text-sm text-espresso-750 leading-relaxed font-medium">
              ما نمی‌خواستیم یک کافه تجاری ساده دیگر باز کنیم؛ بلکه قصدمان فراتر از آن بود؛ تاسیس یک آزمایشگاه ارزیابی حسی و کارگاه برشته‌کاری مدرن که بتواند ویژگی‌های طعمی بی‌همتای دانه‌ها را از خاک‌های آتشفشانی مزارع کهن صیانت کند.
            </p>
            <p className="text-xs sm:text-sm text-espresso-750 leading-relaxed font-medium">
              در سال {toPersianDigits('2021')}، ما کارگاه مرکزی خود را با مجهزترین دستگاه‌های برشته‌کاری هوای گرم پی‌ریزی کردیم. با به جریان درآوردن اکسیژن داغ و خالص به جای درام‌های گازی مستقیم، توانستیم انتشار گازهای کربنی را تا {toPersianDigits('۸۰%')} کاهش دهیم و عطر خوش یاسمن و مرکبات دانه اتیوپی را با ملایمت حفظ کنیم.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2 border-r-2 border-terracotta-500 pr-4">
                <span className="font-serif text-xl font-bold text-espresso-950 block">{toPersianDigits('2021')}</span>
                <p className="text-xs text-espresso-500 font-bold">اولین پارت تخصصی لورینگ روست شده و نمره بالا کسب کرد.</p>
              </div>
              <div className="space-y-2 border-r-2 border-terracotta-500 pr-4">
                <span className="font-serif text-lg sm:text-xl font-bold text-espresso-950 block">کربن خنثی صددرصد</span>
                <p className="text-xs text-espresso-500 font-bold">تمام مراحل تامین ترابری مرسوله‌های مستقیم خاستگاه بهینه‌سازی شد.</p>
              </div>
            </div>
          </div>

          <div className="rounded-none overflow-hidden shadow-sm aspect-[4/3] relative border border-espresso-900/10">
            <img 
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800"
              alt="The Aura Roastery Lab setup with clean chrome machines" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* 3. FOUR SOURCING PILLARS */}
      <section className="bg-cream-100/50 py-16 border-y border-espresso-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-2 max-w-lg mx-auto">
            <span className="text-xs font-bold tracking-widest text-[#D48C45] uppercase">اصول تجارت مستقیم ما</span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-espresso-950">پایه‌های سه‌گانه اورا</h2>
            <p className="text-xs text-espresso-500 font-bold">چگونگی ایجاد روابط پایدار با کشاورزان مزارع و صیانت از مرغوبیت سالانه محصول.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-right">
            
            <div className="p-8 bg-white rounded-none shadow-sm border border-espresso-900/5 flex flex-col space-y-3">
              <div className="w-10 h-10 rounded-none bg-terracotta-100 flex items-center justify-center text-terracotta-600">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-espresso-950">ارزش‌گذاری عادلانه و اخلاقی</h3>
              <p className="text-xs text-espresso-600 leading-relaxed font-medium">
                با خرید از طریق سیستم تجارت مستقیم، دلالان بین‌المللی را به طور کامل حذف می‌کنیم. ما به کشاورزان تا {toPersianDigits('۸۰%')} فراتر از تعرفه‌های بنیاد تجارت منصفانه پرداخت می‌کنیم.
              </p>
            </div>

            <div className="p-8 bg-white rounded-none shadow-sm border border-espresso-900/5 flex flex-col space-y-3">
              <div className="w-10 h-10 rounded-none bg-terracotta-100 flex items-center justify-center text-terracotta-600">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-espresso-950">حفاظت از تنوع زیستی مزارع</h3>
              <p className="text-xs text-espresso-600 leading-relaxed font-medium">
                ما فقط با مزارع ارگانیک و بدون آفت‌کش کار می‌کنیم که قهوه‌ها را در سایه درختان جنگلی کشت می‌کنند. این امر از زیستگاه پرندگان مهاجر حفاظت کرده فاکتور خاک را بارور می‌سازد.
              </p>
            </div>

            <div className="p-8 bg-white rounded-none shadow-sm border border-espresso-900/5 flex flex-col space-y-3">
              <div className="w-10 h-10 rounded-none bg-terracotta-100 flex items-center justify-center text-terracotta-600">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-base text-espresso-950">کالیبراسیون و سنجش مداوم حسی</h3>
              <p className="text-xs text-espresso-600 leading-relaxed font-medium">
                هر محصول خرد یا میکرولات جدید قبل از انتقال به انبار به صورت نمونه کوبیده شده و کاپینگ می‌شود تا تراز رطوبتی و ترش‌مزه بودن جذاب آن تضمین گردد.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FINAL CALL TO WORKSHOP */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-6">
        <h3 className="font-serif text-2xl font-bold text-espresso-950">آیا به جزئیات برشته‌کاری ما علاقه‌مند شدید؟</h3>
        <p className="text-xs sm:text-sm text-espresso-600 max-w-xl mx-auto leading-relaxed font-medium">
          امروز یک دانه اصیل کلمبیا گیشا یا ترکیب امضای منولیت اورا را سفارش داده و طعم اصیل قهوه تخصصی و بدون مصالحه را کشف کنید.
        </p>
        <button
          onClick={() => navigateTo('shop')}
          className="bg-espresso-950 text-[#FDFBF7] hover:bg-terracotta-500 transition-colors px-8 py-3.5 rounded-none text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-2 mx-auto"
        >
          <span>آرشیو دانه‌های فصل برداشت را کاوش کنید</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </section>

    </div>
  );
};
