import React, { useEffect, useRef, useState } from 'react';
import heroCutout from '../assets/img/New folder/herocutout.png';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [pulseActive, setPulseActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleAnimationEnd = (e) => {
    if (e.animationName === 'heroSlowFadeUp') {
      setPulseActive(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      dir="rtl"
      className="relative w-full min-h-[88vh] overflow-hidden bg-gradient-to-b from-[#CFECF3] to-[#659287] flex items-center"
    >
      <style>{`
        @keyframes heroSlowFadeUp {
          0% {
            opacity: 0;
            transform: translate3d(0, 145px, 0) scale(0.9);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes heroTextFadeIn {
          0% {
            opacity: 0;
            transform: translate3d(0, 44px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes heroPulseScale {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(0, -7px, 0) scale(1.075);
          }
        }

        .hero-fade-up-slow {
          animation: heroSlowFadeUp 2.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform, opacity;
        }

        .hero-text-fade {
          animation: heroTextFadeIn 1.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          will-change: transform, opacity;
        }

        .hero-pulse-scale {
          animation: heroPulseScale 3.8s cubic-bezier(0.37, 0, 0.63, 1) infinite;
          will-change: transform;
        }
      `}</style>

      {/* حاوية المحتوى بنفس مساحة الهيرو سيكشن مع توسيع مساحة النص لليسار */}
      <div className="w-full mx-auto px-3 sm:px-6 lg:px-8 py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 items-center justify-items-center lg:justify-items-stretch gap-4 lg:gap-6">
        
        {/* جانب الهوية بمساحة أوسع وحجم نص أكبر وحركة Fade In أبطأ بدون Scale */}
        <div
          className={`mx-auto lg:mx-0 mr-0 lg:mr-15 lg:col-span-5 text-center w-full space-y-6 order-2 lg:order-1 ${
            isVisible ? 'hero-text-fade' : 'opacity-0 translate-y-11'
          }`}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-gray-900 leading-tight">
            جمالك يبدأ بعناية حقيقية
          </h1>
          <p className="text-xl sm:text-2xl xl:text-[28px] text-gray-600 leading-relaxed max-w-none w-full">
            نحن علامة متخصصة في منتجات العناية بالبشرة ومستحضرات التجميل المختارة بعناية، نجمع بين الجودة العالية والتركيبات اللطيفة لنمنحك تجربة يومية تعبر عن هويتك بثقة.
          </p>
        </div>

        {/* جانب الصورة المفرغة في النص في التخطيط العمودي وفي نفس مكانه في الديسكتوب */}
        <div className="mx-auto lg:mx-0 mr-0 lg:mr-18 lg:col-span-6 w-full min-h-[360px] sm:min-h-[480px] lg:min-h-[78vh] flex items-center justify-center lg:justify-end order-1 lg:order-2">
          <img
            src={heroCutout}
            alt="منتجات العناية بالبشرة والتجميل"
            onAnimationEnd={handleAnimationEnd}
            className={`mx-auto lg:mx-0 w-[96%] sm:w-[90%] md:w-[86%] lg:w-full max-w-[960px] max-h-[470px] sm:max-h-[590px] lg:max-h-[83vh] h-auto object-contain select-none lg:-translate-x-8 xl:-translate-x-14 ${
              isVisible ? 'hero-fade-up-slow' : 'opacity-0 translate-y-28 scale-95'
            } ${pulseActive ? 'hero-pulse-scale' : ''}`}
          />
        </div>

      </div>
    </section>
  );
}