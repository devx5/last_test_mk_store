import React from 'react';
import { Link } from 'react-router-dom';

import acneImg from '../assets/img/icon/acne.webp';
import droughtImg from '../assets/img/icon/drought.jpg';
import witImg from '../assets/img/icon/wit.webp';
import hairlessImg from '../assets/img/icon/hairless.webp';

function getSafeImageUrl(rawUrl, fallback = '') {
  if (!rawUrl) return fallback;
  if (typeof rawUrl !== 'string') return rawUrl;
  const trimmed = rawUrl.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.href;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

const concerns = [
  {
    id: 1,
    title: 'حب الشباب والعيوب',
    description: 'تنقية وتنظيف عميق للبشرة',
    bgImage: acneImg,
  },
  {
    id: 2,
    title: 'الجفاف والترطيب',
    description: 'استعادة النضارة والنعومة',
    bgImage: droughtImg,
  },
  {
    id: 3,
    title: 'الهالات والتفتيح',
    description: 'توحيد لون البشرة والإشراق',
    bgImage: witImg,
  },
  {
    id: 4,
    title: 'تساقط وتقوية الشعر',
    description: 'تغذية البصيلات وتكثيف الشعر',
    bgImage: hairlessImg,
  },
];

export default function ShopByConcern() {
  return (
    <section className="py-12 bg-gradient-to-b from-[#659287] to-[#CFECF3]">
      <div className="container mx-auto px-10 bg-white/30 p-15 rounded-2xl shadow-lg">
        <div className="text-center mx-auto" style={{ marginBottom: '2rem' }}>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800">
            تسوقي حسب احتياج بشرتك وشعرك
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            اختاري المشكلة التي ترغبين في علاجها واكتشفي المنتجات المخصصة لها
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {concerns.map((item, index) => {
            const safeBgImage = getSafeImageUrl(item.bgImage, '');
            const safeTitle = String(item.title || 'احتياج');
            const safeDescription = String(item.description || '');

            return (
              <div
                key={item.id ?? `concern-${index}`}
                className="relative group block aspect-square rounded-2xl border overflow-hidden cursor-pointer shadow-sm hover:shadow-md active:shadow-md bg-cover bg-center"
                style={safeBgImage ? { backgroundImage: `url(${safeBgImage})` } : undefined}
              >
                {/* طبقة التعتيم المنزلقة من الأعلى للأسفل (feature-one__img::before) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-black/80 opacity-0 -translate-y-full group-hover:opacity-100 group-hover:translate-y-0 group-active:opacity-100 group-active:translate-y-0 transition-all duration-700 ease-in-out z-10"
                />

                {/* المحتوى النصي والزر الصاعد من الأسفل للمنتصف (feature-one__content) */}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-5 py-[60px] opacity-0 translate-y-[50px] group-hover:opacity-100 group-hover:translate-y-0 group-active:opacity-100 group-active:translate-y-0 transition-all duration-700 ease-in-out">
                  <h3 className="text-[20px] leading-[34px] font-bold text-white">
                    <Link
                      to="/all-products"
                      className="text-white hover:text-[#659287] transition-colors duration-300"
                    >
                      {safeTitle}
                    </Link>
                  </h3>

                  <p className="text-white/70 text-sm my-[20px]">
                    {safeDescription}
                  </p>

                  <div>
                    <Link
                      to="/all-products"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white text-[#1C1C1C] hover:bg-[#659287] hover:text-white text-xs font-bold transition-all duration-300"
                    >
                      <span>استكشفي المنتجات</span>
                      <span>&#8592;</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}