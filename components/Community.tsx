"use client";

import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

export default function Community() {
  const { t } = useLang();

  return (
    <section id="community" className="bg-[#f5e6c8] relative">
      <div className="max-w-5xl mx-auto px-4 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#8b6914] text-xs tracking-[0.4em] uppercase mb-3">
            人情味 · 情懷
          </p>
          <h2 className="text-[#1a1008] text-4xl md:text-6xl font-bold font-serif mb-4">
            {t.community.title}
          </h2>
          <p className="text-[#5a3e1b] text-base md:text-lg tracking-wide">
            {t.community.subtitle}
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {t.community.reviews.map((review, i) => (
            <div key={i} className="bg-[#1a1008] p-8 relative">
              {/* Quote mark */}
              <div className="text-[#d4a843] text-6xl font-serif leading-none mb-4 opacity-40">"</div>
              <p className="text-[#f5e6c8] text-sm leading-relaxed mb-6 -mt-6">
                {review.quote}
              </p>
              <div className="border-t border-[#d4a843]/20 pt-4">
                <p className="text-[#d4a843] font-bold text-sm">{review.name}</p>
                <p className="text-[#f5e6c8]/50 text-xs mt-1">{review.age} · {review.years}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Photo + community collage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Interior community photo */}
          <div className="relative h-72 md:h-96 overflow-hidden">
            <Image
              src="/IMG_3345.JPG"
              alt="華樂冰室內部人氣景象"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1008]/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-[#d4a843] text-xs tracking-widest uppercase mb-1">人氣熱鬧</p>
              <p className="text-[#f5e6c8] text-sm">每日座無虛席，這就是華樂的日常</p>
            </div>
          </div>

          {/* Staff / community photo */}
          <div className="relative h-72 md:h-96 overflow-hidden">
            <Image
              src="/IMG_1763.JPG"
              alt="華樂街坊"
              fill
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1008]/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-[#d4a843] text-xs tracking-widest uppercase mb-1">街坊情懷</p>
              <p className="text-[#f5e6c8] text-sm">鄰里之情，幾十年如一日</p>
            </div>
          </div>
        </div>

        {/* Awards + Media row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* HK Historical Shops */}
          <div className="bg-[#1a1008] p-6 flex items-start gap-5">
            <div className="relative w-20 h-20 shrink-0">
              <Image
                src="/IMG_1751.JPG"
                alt="香港老鋪認證"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-[#d4a843] font-bold text-sm tracking-wider mb-2">
                {t.community.awards}
              </p>
              <p className="text-[#f5e6c8]/70 text-xs leading-relaxed">
                香港老舖認證計劃 — Hong Kong Historical Shops
              </p>
            </div>
          </div>

          {/* Korean TV feature */}
          <div className="bg-[#1a1008] p-6 flex items-start gap-5">
            <div className="relative w-20 h-20 shrink-0 overflow-hidden">
              <Image
                src="/IMG_3348.JPG"
                alt="韓國電視台報導"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-[#d4a843] font-bold text-sm tracking-wider mb-2">
                {t.community.media}
              </p>
              <p className="text-[#f5e6c8]/70 text-xs leading-relaxed">
                {t.community.mediaDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Window display / media clippings */}
        <div className="mt-8 relative h-64 overflow-hidden border border-[#d4a843]/20">
          <Image
            src="/IMG_3349.JPG"
            alt="媒體報導與食物展示"
            fill
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#1a1008]/30" />
          <div className="absolute bottom-4 left-4">
            <p className="text-[#d4a843] text-xs tracking-widest">全新推出 · 精選推介</p>
          </div>
        </div>
      </div>
    </section>
  );
}
