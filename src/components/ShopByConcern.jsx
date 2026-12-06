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
                className="p-6 rounded-2xl border transition-all duration-300 cursor-pointer text-center bg-cover bg-center overflow-hidden relative group aspect-square flex flex-col justify-end shadow-sm hover:shadow-md active:shadow-md"
                style={safeBgImage ? { backgroundImage: `url(${safeBgImage})` } : undefined}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-active:opacity-100 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10 transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-active:translate-y-0 group-active:opacity-100 transition-all duration-300 ease-out">
                  <h3 className="font-bold text-white text-lg mb-1">{safeTitle}</h3>
                  <p className="text-xs text-slate-200 mb-3">{safeDescription}</p>
                  <Link
                    to="/all-products"
                    className="inline-flex items-center gap-1 text-xs font-bold text-pink-300 group-hover:-translate-x-1 group-active:-translate-x-1 transition-transform duration-300"
                  >
                    <span>استكشفي المنتجات</span>
                    <span>&#8592;</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}