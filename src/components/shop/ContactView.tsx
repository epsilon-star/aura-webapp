import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Mail, Phone, MapPin, CheckCircle2, Send, Clock, Sparkles } from 'lucide-react';
import { toPersianDigits } from '../../utils/faUtils';

export const ContactView: React.FC = () => {
  const { addToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('general');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      setIsSubmitted(true);
      addToast(
        'پیام حسی شما ثبت شد', 
        'success', 
        `با تشکر از ${name} عزیز. سرپرست آزمایشگاه ارزیابی حسی اورا ظرف ۲۴ ساعت آینده به شما پاسخ خواهد داد.`
      );
    }
  };

  const roastTastingReservations = [
    { name: 'جلسه ارزیابی طعمی قهوه تخصصی (Cupping)', time: 'پنج‌شنبه‌ها، ساعت ۱۴:۰۰ ظهر', price: '۲۵۰,۰۰۰ تومان' },
    { name: 'کارگاه عملی دم‌آوری دستی پیشرفته (Pour-Over)', time: 'شنبه‌ها، ساعت ۱۰:۰۰ صبح', price: '۴۵۰,۰۰۰ تومان' },
    { name: 'کالیبراسیون و عصاره‌گیری تخصصی اسپرسو صنعتی', time: 'یکشنبه‌ها، ساعت ۱۱:۳۰ صبح', price: '۶۵۰,۰۰۰ تومان' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-right">
      
      {/* 1. HEADER */}
      <div className="border-b border-espresso-900/10 pb-8 text-center sm:text-right">
        <span className="text-xs font-bold tracking-widest text-terracotta-500 uppercase">مشاوره و رزرو جلسات کاپینگ</span>
        <h1 className="font-serif text-2xl sm:text-4xl font-black text-espresso-950 mt-1">
          ارتباط با آزمایشگاه و کارگاه مرکزی اورا
        </h1>
        <p className="text-xs sm:text-sm text-espresso-600 max-w-2xl mt-2 font-medium">
          سؤالی درباره سفارش‌های عمده دانه‌های سبز برشته، تنظیم درجه آسیاب خانگی خود یا مایل به شرکت در جلسات هفتگی سنجش رایحه قهوه دارید؟ با ما در تماس باشید.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* 2. CONTACT DETAILS + HOURS COLUMN */}
        <div className="lg:col-span-4 space-y-8 bg-espresso-950 text-[#FDFBF7] p-8 rounded-none shadow-md border border-espresso-900">
          
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wide">آزمایشگاه حسی اورا</h3>
            <p className="text-xs text-espresso-300 leading-relaxed font-semibold">
              برای امتحان قهوه‌های دمی تخصصی تک‌خاستگاه، خرید دانه‌های تازه روست‌شده یا گپ زدن درباره نمودارهای دمای برشته‌کاری به ما سر بزنید.
            </p>
          </div>

          <div className="space-y-6 pt-4 border-t border-espresso-900 text-xs text-right">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-terracotta-500 flex-shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider text-[11px]">آدرس کارگاه مرکزی و بــار</p>
                <p className="text-espresso-350 leading-relaxed mt-1.5 font-semibold">
                  تهران، خیابان ولیعصر، بالاتر از میدان ونک،<br />
                  بن‌بست آفتاب، پلاک ۱۲، ساختمان اورا لب
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-terracotta-500 flex-shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider text-[11px]">ساعات فعالیت بــار قهوه</p>
                <p className="text-espresso-350 mt-1.5 font-bold">همه‌روزه: ساعت {toPersianDigits('۶:۳۰')} صبح الی {toPersianDigits('۱۶:۰۰')} عصر</p>
                <p className="text-espresso-400 text-[10px] mt-1 font-medium italic">عملیات برشته‌کاری اصلی روزهای زوج انجام می‌شود.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-terracotta-500 flex-shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider text-[11px]">مکاتبات الکترونیکی تخصصی</p>
                <p className="text-espresso-300 mt-1.5 font-mono">roastery@auraspecialty.com</p>
                <p className="text-espresso-300 font-mono">wholesale@auraspecialty.com</p>
              </div>
            </div>
          </div>

          {/* Consultation tip */}
          <div className="pt-6 border-t border-espresso-900 text-[10px] text-espresso-400">
            * برای مشاوره در زمینه تامین دانه‌های سازمانی یا راه‌اندازی کارگاه کافی‌شاپ، لطفاً وقت ملاقات با مدیر کیفی هماهنگ بفرمایید.
          </div>

        </div>

        {/* 3. CONTACT FORM / SUCCESS FEEDBACK */}
        <div className="lg:col-span-8 bg-[#FDFBF7] border border-espresso-900/10 p-8 rounded-none shadow-sm">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-espresso-950">ارسال پیام مستقیم به واحد کیفی</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-espresso-850 uppercase tracking-wider">نام و نام خانوادگی شما</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="نام خود را وارد کنید"
                    required
                    className="w-full bg-[#F2EDE4]/30 border border-espresso-900/10 rounded-none px-3.5 py-2.5 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500 font-medium"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-espresso-850 uppercase tracking-wider">آدرس پست الکترونیکی</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@personal.com"
                    required
                    className="w-full bg-[#F2EDE4]/30 border border-espresso-900/10 rounded-none px-3.5 py-2.5 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500 font-mono text-left"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-espresso-850 uppercase block">موضوع درخواست</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-[#F2EDE4]/30 border border-espresso-900/10 rounded-none px-3.5 py-2.5 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500 cursor-pointer font-bold"
                >
                  <option value="general">پرسش‌های عمومی درباره قهوه و کاتالوگ</option>
                  <option value="wholesale">همکاری فروش عمده و تامین دانه‌های اسپرسو تجاری/تخصصی</option>
                  <option value="events">رزرو لایسنس کارگاه‌ها و نشست‌های هم‌افزایی حسی</option>
                  <option value="custom">سفارش پروفایل دما و روست سفارشی ویژه مزارع</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-espresso-850 uppercase">متن پیام یا پرسش شما</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="سرپرست کارگاه چطور می‌تواند شما را در فرآیند تهیه یا دم‌آوری دانه تخصصی هدایت کند؟"
                  required
                  rows={5}
                  className="w-full bg-[#F2EDE4]/30 border border-espresso-900/10 rounded-none px-3.5 py-2.5 text-xs text-espresso-900 focus:outline-none focus:border-terracotta-500 font-medium"
                />
              </div>

              <button
                type="submit"
                className="bg-espresso-950 text-[#FDFBF7] hover:bg-terracotta-600 transition-colors px-6 py-3 rounded-none text-xs font-bold uppercase tracking-widest flex items-center gap-2 group cursor-pointer shadow-sm"
              >
                <span>ثبت و ارسال پیام تخصصی</span>
                <Send className="w-3.5 h-3.5 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

            </form>
          ) : (
            /* Contact submitted state */
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2 text-right text-center">
                <h3 className="font-serif text-xl font-bold text-espresso-950">پیام شما با موفقیت مخابره شد، جناب آقای {name}</h3>
                <p className="text-xs text-espresso-600 max-w-md mx-auto leading-relaxed font-bold">
                  جزئیات حسی شما دریافت شد. همکاران کارگاه حداکثر ظرف ۲۴ ساعت مکاتبه پاسخگو را به آدرس <span className="text-espresso-900 underline">{email}</span> ارسال خواهند کرد.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="border border-espresso-900/15 text-espresso-800 hover:bg-espresso-100 px-5 py-2.5 rounded-none text-xs font-bold uppercase transition-colors tracking-wide"
              >
                ارسال پیام جدید
              </button>
            </div>
          )}
        </div>

      </div>

      {/* 4. TACTILE RESERVATIONS & CUPPING SECTION */}
      <section className="bg-cream-100/50 p-8 sm:p-12 rounded-none border border-espresso-900/10 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-terracotta-500 uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              نشست‌های آموزشی و دور هم‌آوری حسی
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-espresso-950 mt-1">
              ثبت صندلی در کارگاه‌های کالیبراسیون و برگه ارزیابی
            </h2>
          </div>
          <p className="text-xs text-espresso-600 max-w-sm leading-relaxed font-bold">
            روش‌های دقیق همکاران ما برای تعیین کیفیت طعمی دانه‌ها را بیاموزید. هزینه رزرو شامل ۲ ساعت آموزش پرکتیکال و یک بسته ۲۵۰ گرمی اهدایی خواهد بود.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roastTastingReservations.map((classItem, idx) => (
            <div key={idx} className="bg-white p-6 rounded-none border border-espresso-900/10 shadow-sm flex flex-col justify-between h-48 hover:shadow-md transition-shadow text-right">
              <div className="space-y-2">
                <h4 className="font-serif font-bold text-xs sm:text-sm text-espresso-950 leading-tight">{classItem.name}</h4>
                <p className="text-[10px] text-espresso-500 font-bold">{toPersianDigits(classItem.time)}</p>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-espresso-900/5 mt-auto">
                <span className="font-sans text-xs font-bold text-terracotta-600">{toPersianDigits(classItem.price)}</span>
                <button
                  onClick={() => {
                    addToast('درخواست حضور ثبت گردید', 'success', `حساب رزرو موقت برای ${classItem.name} صادر شد.`);
                  }}
                  className="bg-espresso-900 hover:bg-terracotta-500 text-white rounded-none px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wide cursor-pointer select-none transition-colors"
                >
                  رزرو صندلی کارگاه
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
