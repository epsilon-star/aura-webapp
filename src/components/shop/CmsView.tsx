import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../data/products';
import { motion } from 'motion/react';
import { toPersianDigits, formatPriceFA } from '../../utils/faUtils';
import { PlusCircle, Edit2, Trash2, Database, AlertCircle, Sparkles, Check, X, RefreshCw, BarChart2, Package, Tag, ArrowLeft } from 'lucide-react';

export const CmsView: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct, resetToDefaultProducts, navigateTo } = useApp();

  // Create & Edit form visibility state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('19.5');
  const [category, setCategory] = useState<'beans' | 'capsules' | 'equipment'>('beans');
  const [roast, setRoast] = useState<'light' | 'medium' | 'dark' | null>('medium');
  const [origin, setOrigin] = useState('');
  const [process, setProcess] = useState('');
  const [elevation, setElevation] = useState('');
  const [tastingNotes, setTastingNotes] = useState('شکلات تیره، فندق، شکر قهوه‌ای');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop');
  const [sizes, setSizes] = useState('۲۵۰ گرم، ۵۰۰ گرم، ۱ کیلوگرم');
  const [grinds, setGrinds] = useState('دانه کامل آسیاب‌نشده، آسیاب اسپرسو خانه، آسیاب موکاپات');
  const [popular, setPopular] = useState(false);
  const [stock, setStock] = useState('24');

  const startCreate = () => {
    setEditingId(null);
    setId('coffee-' + Math.floor(Math.random() * 9000));
    setName('');
    setTagline('');
    setDescription('');
    setPrice('15.00');
    setCategory('beans');
    setRoast('medium');
    setOrigin('');
    setProcess('');
    setElevation('');
    setTastingNotes('شکلات، عسل، میوه وحشی');
    setImageUrl('https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop');
    setSizes('۲۵۰ گرم، ۵۰۰ گرم');
    setGrinds('دانه کامل آسیاب‌نشده، آسیاب فیلتری، آسیاب اسپرسو');
    setPopular(false);
    setStock('20');
    setShowForm(true);
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setId(p.id);
    setName(p.name);
    setTagline(p.tagline);
    setDescription(p.description);
    setPrice(String(p.price));
    setCategory(p.category);
    setRoast(p.roast);
    setOrigin(p.origin || '');
    setProcess(p.process || '');
    setElevation(p.elevation || '');
    setTastingNotes(p.tastingNotes ? p.tastingNotes.join('، ') : '');
    setImageUrl(p.images && p.images[0] ? p.images[0] : '');
    setSizes(p.sizes ? p.sizes.join('، ') : '');
    setGrinds(p.grinds ? p.grinds.join('، ') : '');
    setPopular(p.popular || false);
    setStock(String(p.stock));
    setShowForm(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Parse numeric inputs
    const parsedPrice = parseFloat(price) || 15.0;
    const parsedStock = parseInt(stock, 10) || 10;
    
    // Parse commas
    const tastingArray = tastingNotes.split(/[،,؛]+/).map((s) => s.trim()).filter(Boolean);
    const sizesArray = sizes.split(/[،,؛]+/).map((s) => s.trim()).filter(Boolean);
    const grindsArray = grinds.split(/[،,؛]+/).map((s) => s.trim()).filter(Boolean);

    const productPayload: Product = {
      id: id.trim(),
      name: name.trim(),
      tagline: tagline.trim(),
      description: description.trim(),
      price: parsedPrice,
      rating: editingId ? (products.find((p) => p.id === editingId)?.rating || 4.8) : 4.8,
      reviewsCount: editingId ? (products.find((p) => p.id === editingId)?.reviewsCount || 10) : 10,
      category,
      roast: category === 'equipment' ? null : roast,
      origin: origin.trim() || 'نامشخص',
      process: process.trim() || undefined,
      elevation: elevation.trim() || undefined,
      tastingNotes: tastingArray.length > 0 ? tastingArray : undefined,
      images: [imageUrl.trim()],
      sizes: sizesArray.length > 0 ? sizesArray : ['۲۵۰ گرم'],
      grinds: grindsArray.length > 0 ? grindsArray : ['دانه کامل آسیاب‌نشده'],
      popular,
      stock: parsedStock,
    };

    if (editingId) {
      updateProduct(productPayload);
    } else {
      addProduct(productPayload);
    }

    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Editorial Title banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 border-b border-espresso-900/10 pb-6 gap-4">
        <div>
          <span className="text-terracotta-500 text-xs font-bold uppercase tracking-[0.3em] block mb-2">
            میز اداری اورا
          </span>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-espresso-950">
            سیستم مدیریت محتوای همیار کافی شاپ (CMS)
          </h1>
          <p className="text-sm text-espresso-600 mt-1">
            ویرایش مستقیم یا اضافه نمودن محصولات، کنترل انبارهای قهوه و بازیابی کاتالوگ فروشگاه به صورت زنده.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-center">
          <button
            onClick={startCreate}
            className="bg-espresso-900 text-white hover:bg-terracotta-500 font-bold px-4 py-2.5 text-xs uppercase tracking-wider rounded-none flex items-center gap-2 cursor-pointer transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>ثبت محصول جدید</span>
          </button>
          <button
            onClick={resetToDefaultProducts}
            className="border border-terracotta-500/30 text-terracotta-600 hover:bg-[#FDFBF7] font-bold px-4 py-2.5 text-xs rounded-none flex items-center gap-2 cursor-pointer transition-all"
            title="بازنشانی پایگاه داده به مقادیر پیش‌فرض"
          >
            <RefreshCw className="w-3.5 h-3.5 animate-pulse" />
            <span>بازنشانی پیش‌فرض‌ها</span>
          </button>
        </div>
      </div>

      {/* KPI METRICS OVERVIEW */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-4 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] text-espresso-500 block uppercase font-bold tracking-wide">کل محصولات</span>
            <span className="font-serif text-2xl font-bold block mt-1">{toPersianDigits(products.length)} مدل</span>
          </div>
          <div className="w-9 h-9 bg-espresso-900/5 flex items-center justify-center text-espresso-900">
            <Package className="w-5 h-5" />
          </div>
        </div>

        <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-4 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] text-espresso-500 block uppercase font-bold tracking-wide">قهوه تک‌خاستگاه</span>
            <span className="font-serif text-2xl font-bold block mt-1">
              {toPersianDigits(products.filter(p => p.category === 'beans').length)} قلم
            </span>
          </div>
          <div className="w-9 h-9 bg-espresso-900/5 flex items-center justify-center text-espresso-900">
            <Tag className="w-5 h-5" />
          </div>
        </div>

        <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-4 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] text-espresso-500 block uppercase font-bold tracking-wide">کپسول و پاد متعهد</span>
            <span className="font-serif text-2xl font-bold block mt-1">
              {toPersianDigits(products.filter(p => p.category === 'capsules').length)} نوع
            </span>
          </div>
          <div className="w-9 h-9 bg-espresso-900/5 flex items-center justify-center text-espresso-900">
            <Database className="w-5 h-5" />
          </div>
        </div>

        <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-4 flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] text-espresso-500 block uppercase font-bold tracking-wide">وضعیت انبار بحرانی</span>
            <span className="font-serif text-2xl font-semibold text-amber-700 block mt-1 flex items-center gap-1.5">
              <span>{toPersianDigits(products.filter(p => p.stock < 15).length)} محصول</span>
              {products.filter(p => p.stock < 15).length > 0 && <AlertCircle className="w-4 h-4 text-amber-600 animate-bounce" />}
            </span>
          </div>
          <div className="w-9 h-9 bg-amber-50 flex items-center justify-center text-amber-700 border border-amber-200/50">
            <BarChart2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* DYNAMIC PRODUCT EDIT FORM DRAWER / MODAL */}
      {showForm && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-none border border-[#D48C45]/30 bg-[#FAF2E8] p-6 mb-8 shadow-sm space-y-6"
        >
          <div className="flex items-center justify-between border-b border-espresso-900/10 pb-4">
            <h2 className="font-serif text-lg font-bold text-espresso-950 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-terracotta-500" />
              <span>{editingId ? 'اصلاح جزئیات قهوه / ابزار' : 'ثبت قهوه جدید و پیکربندی مشخصات حسی'}</span>
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="p-1 text-espresso-400 hover:text-espresso-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Product ID */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">کد یکتا محصول (ID)</label>
                <input
                  type="text"
                  value={id}
                  disabled={editingId !== null}
                  onChange={(e) => setId(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500 font-mono"
                  required
                />
              </div>

              {/* Product Name */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">نام کامل کالا / نام قهوه تخصصی</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: ترکیب قهوه لایت باران عسل"
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500"
                  required
                />
              </div>

              {/* Price */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">قیمت پایه (USD به تومان تبدیل می‌شود)</label>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="مثال: 19.50"
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500 font-mono"
                  required
                />
              </div>

              {/* Category */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">دسته‌بندی تخصصی کالا</label>
                <select
                  value={category}
                  onChange={(e: any) => setCategory(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs focus:outline-none focus:border-terracotta-500"
                >
                  <option value="beans">دانه کامل قهوه (Beans)</option>
                  <option value="capsules">کپسول نسپرسو (Capsules)</option>
                  <option value="equipment">تجهیزات تخصصی و دم‌افزار (Equipment)</option>
                </select>
              </div>

              {/* Roast level */}
              {category !== 'equipment' && (
                <div className="space-y-1">
                  <label className="text-xs font-bold text-espresso-850 block">درجه برشتگی (Roast Core)</label>
                  <select
                    value={roast || 'medium'}
                    onChange={(e: any) => setRoast(e.target.value)}
                    className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs"
                  >
                    <option value="light">سبک / روشن (Light)</option>
                    <option value="medium">متوسط / بالانس (Medium)</option>
                    <option value="dark">تیره / دودی (Dark)</option>
                  </select>
                </div>
              )}

              {/* Stock inventory */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">تعداد موجود در انبار (Stock)</label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs font-mono"
                  required
                />
              </div>

              {/* Tagline slogan */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">شعار یا برچسب حسی محصول (Tagline)</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="رایحه یاقوت کبود با تم بلوبری..."
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs"
                  required
                />
              </div>

              {/* Image URL */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">نشانی اینترنتی تصویر کالا (Image URL)</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs font-mono text-left"
                  required
                />
              </div>

              {/* Origin Region */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">مزرعه / منطقه خاستگاه (Origin)</label>
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="مثلاً شیراز، ایران یا هویلا، کلمبیا"
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs"
                />
              </div>

              {/* Processing Method */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">نوع فرآوری (Process)</label>
                <input
                  type="text"
                  value={process}
                  onChange={(e) => setProcess(e.target.value)}
                  placeholder="مثال: Anaerobic Washed"
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs"
                />
              </div>

              {/* Altitude Elevation */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">ارتفاع رشد از سطح دریا (Altitude)</label>
                <input
                  type="text"
                  value={elevation}
                  onChange={(e) => setElevation(e.target.value)}
                  placeholder="مثال: ۱,۸۰۰ متر"
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs"
                />
              </div>

              {/* Tasting Notes */}
              <div className="md:col-span-2 space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">پالت‌های طعمی (Tasting Notes با ویرگول جدا کنید)</label>
                <input
                  type="text"
                  value={tastingNotes}
                  onChange={(e) => setTastingNotes(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs"
                />
              </div>

              {/* Available Sizes / pack sizes */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">وزن‌ها / ظرفیت چای‌سازها</label>
                <input
                  type="text"
                  value={sizes}
                  onChange={(e) => setSizes(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs"
                />
              </div>

              {/* Predefined Grind Options */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-espresso-850 block">درجات آسیاب دردسترس</label>
                <input
                  type="text"
                  value={grinds}
                  onChange={(e) => setGrinds(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs"
                />
              </div>

              {/* Popular Checkbox */}
              <div className="flex items-center gap-1.5 md:pt-6">
                <input
                  type="checkbox"
                  id="pop"
                  checked={popular}
                  onChange={(e) => setPopular(e.target.checked)}
                  className="rounded-none border-espresso-900/25 text-terracotta-500 w-4 h-4 focus:ring-terracotta-500/20"
                />
                <label htmlFor="pop" className="text-xs font-bold text-espresso-850 cursor-pointer">نمایش در ردیف برگزیده صفحه اصلی</label>
              </div>

            </div>

            {/* Description Textarea */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-espresso-850 block">توضیحات حسی تفصیلی و داستان خاستگاه قهوه (Description)</label>
              <textarea
                value={description}
                rows={4}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#FDFBF7] border border-espresso-900/20 rounded-none px-3 py-2 text-xs leading-relaxed"
                required
              />
            </div>

            {/* Footer Form buttons */}
            <div className="flex gap-2 justify-end pt-3">
              <button
                type="submit"
                className="bg-[#2C1810] text-[#FDFBF7] hover:bg-terracotta-600 px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded-none cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>ذخیره نهایی کاتالوگ</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
                className="border border-espresso-900/10 text-espresso-900 text-xs px-4 py-2 rounded-none cursor-pointer hover:bg-white"
              >
                انصراف
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* CATALOG DOCK TABLE */}
      <div className="rounded-none border border-espresso-900/10 bg-[#FDFBF7] p-6 shadow-sm overflow-hidden">
        <h3 className="font-serif text-lg font-bold text-espresso-950 mb-4">آرشیو جامع محصولات فروشگاه</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs border-collapse">
            <thead>
              <tr className="border-b border-espresso-900/10 text-espresso-500 font-bold">
                <th className="pb-3 pt-1 font-semibold">تصویر و محصول</th>
                <th className="pb-3 pt-1 font-semibold">کد یکتا</th>
                <th className="pb-3 pt-1 font-semibold">دسته‌بندی</th>
                <th className="pb-3 pt-1 font-semibold">قیمت</th>
                <th className="pb-3 pt-1 font-semibold">موجودی انبار</th>
                <th className="pb-3 pt-1 font-semibold text-left">عملیات اداری</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso-900/5">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-espresso-50/20 group">
                  
                  {/* Image and basic identification */}
                  <td className="py-3.5 pr-2">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-espresso-100 flex-shrink-0 overflow-hidden border border-espresso-900/5">
                        <img src={p.images[0]} referrerPolicy="no-referrer" alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <span className="font-semibold text-espresso-950 block hover:text-terracotta-500 transition-colors cursor-pointer" onClick={() => navigateTo('product', p.id)}>
                          {p.name}
                        </span>
                        <span className="text-[10px] text-espresso-400 block truncate max-w-[260px]">{p.tagline}</span>
                      </div>
                    </div>
                  </td>

                  {/* ID */}
                  <td className="py-3.5 font-mono text-espresso-500 font-semibold">{p.id}</td>

                  {/* Category */}
                  <td className="py-3.5 text-espresso-750">
                    {p.category === 'beans' ? 'دانه کامل قهوه' : p.category === 'capsules' ? 'کپسول تخصصی' : 'دم‌افزار و ابزار'}
                  </td>

                  {/* Price */}
                  <td className="py-3.5">
                    <span className="font-mono font-bold text-espresso-950">{formatPriceFA(p.price)}</span>
                  </td>

                  {/* Stock inventory */}
                  <td className="py-3.5">
                    <span className={`font-mono font-bold text-xs ${p.stock < 15 ? 'text-amber-600' : 'text-espresso-800'}`}>
                      {toPersianDigits(p.stock)} عدد
                    </span>
                  </td>

                  {/* Actions column */}
                  <td className="py-3.5 text-left pl-2">
                    <div className="flex items-center justify-end gap-2.5">
                      <button
                        onClick={() => startEdit(p)}
                        className="p-1.5 text-espresso-500 hover:text-terracotta-500 hover:bg-espresso-50 hover:border-espresso-900/10 transition-all rounded"
                        title="ویرایش جزئیات کالا"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`آیا از حذف محصول "${p.name}" اطمینان دارید؟`)) {
                            deleteProduct(p.id);
                          }
                        }}
                        className="p-1.5 text-espresso-400 hover:text-red-600 hover:bg-espresso-50 transition-all rounded"
                        title="حذف از انبار سیستم"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
