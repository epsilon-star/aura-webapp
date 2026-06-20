import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, Instagram, Twitter, ShieldCheck } from 'lucide-react';
import { toPersianDigits } from '../../utils/faUtils';

export const Footer: React.FC = () => {
  const { navigateTo, addToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      addToast(
        'عضویت با موفقیت انجام شد', 
        'success', 
        `به حلقه دوست‌داران اورا خوش آمدید. کاتالوگ‌های فصلی به ایمیل ${email} ارسال خواهند شد.`
      );
      setEmail('');
    }
  };

  return (
    <footer id="app-footer" className="bg-espresso-950 text-espresso-100/90 pt-16 pb-12 border-t border-espresso-900 mt-auto text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand block */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-1 justify-start">
              <span className="font-serif text-2xl font-bold tracking-tight text-white uppercase leading-none">
                Aura<span className="text-terracotta-500 font-sans">.</span>
              </span>
            </div>
            <p className="text-xs text-espresso-300 leading-relaxed max-w-xs font-medium">
              تأمین مرغوب‌ترین دانه‌های تک‌خاستگاه اتیوپی و جاوه و برشته‌کاری علمی با تکیه بر کالیبراسیون دقیق دما جهت صیانت از نت‌های میوه‌ای و گلی قهوه.
            </p>
            <div className="flex gap-3 pt-2 justify-start">
              <a href="#instagram" className="p-2 bg-espresso-900/50 rounded-none hover:bg-terracotta-500/20 hover:text-white transition-colors" aria-label="Aura Coffee on Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#twitter" className="p-2 bg-espresso-900/50 rounded-none hover:bg-terracotta-500/20 hover:text-white transition-colors" aria-label="Aura Coffee on Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wide text-white uppercase mb-4">کاوش در خاستگاه‌ها</h4>
            <ul className="space-y-2.5 text-xs text-espresso-300 font-semibold">
              <li>
                <button onClick={() => navigateTo('shop')} className="hover:text-terracotta-400 transition-colors cursor-pointer">
                  لیست دانه‌های روست امضا
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('shop')} className="hover:text-terracotta-400 transition-colors cursor-pointer">
                  میکرولات‌های تک‌خاستگاه تخصصی
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('shop')} className="hover:text-terracotta-400 transition-colors cursor-pointer">
                  تجهیزات و ابزارهای کافی‌شاپ
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-terracotta-400 transition-colors cursor-pointer">
                  معیارهای تجارت مستقیم (Direct Trade)
                </button>
              </li>
            </ul>
          </div>

          {/* Contact and address */}
          <div>
            <h4 className="font-serif font-bold text-sm tracking-wide text-white uppercase mb-4">آدرس بــار و کارگاه</h4>
            <p className="text-xs text-espresso-300 leading-loose font-medium">
              تهران، خیابان ولیعصر، بالاتر از میدان ونک،<br />
              بن‌بست آفتاب، پلاک ۱۲، اورا لب<br />
              <span className="text-white font-bold block mt-1">ساعات فعالیت کافه: همه‌روزه {toPersianDigits('۶:۳۰')} صبح الی {toPersianDigits('۱۶:۰۰')} عصر</span>
            </p>
          </div>

          {/* Newsletter signup */}
          <div className="space-y-4">
            <h4 className="font-serif font-bold text-sm tracking-wide text-white uppercase mb-2">بولتن پژوهش‌های برشته‌کاری</h4>
            <p className="text-xs text-espresso-300 leading-relaxed font-bold">
              از توزیع پارت‌های تک‌خاستگاه گیشا و اتیوپی لیمتد زودتر از بقیه آگاه شوید.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <Mail className="absolute right-3 top-3.5 w-4 h-4 text-espresso-550" />
                <input
                  type="email"
                  placeholder="ایمیل خود را وارد کنید"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-espresso-900 border border-espresso-800 rounded-none py-2.5 pr-10 pl-3 text-xs text-white placeholder-espresso-500 focus:outline-none focus:border-terracotta-500 transition-colors text-right"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-terracotta-500 text-white hover:bg-terracotta-600 transition-colors px-5 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest whitespace-nowrap cursor-pointer"
              >
                عضویت
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-espresso-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-espresso-400 gap-3">
          <p className="font-semibold">حق امتیاز © {toPersianDigits(new Date().getFullYear())} متعلق به کارگاه برشته‌کاری قهوه تخصصی اورا است.</p>
          <div className="flex items-center gap-4 mt-2 sm:mt-0 font-semibold flex-wrap justify-center">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-terracotta-500" />
              درگاه امن شاپرک SSL
            </span>
            <a href="#privacy" className="hover:text-espresso-300">قوانین و حریم خصوصی</a>
            <a href="#terms" className="hover:text-espresso-300">قوانین سفارش‌گذاری</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
