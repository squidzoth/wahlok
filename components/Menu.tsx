"use client";

import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

const foodImages = [
  "/IMG_3349.JPG",
  "/IMG_1759.JPG",
  "/IMG_1760.JPG",
  "/IMG_1757.JPG",
  "/IMG_1758.JPG",
  "/IMG_1761.JPG",
  "/IMG_3349.JPG",
  "/IMG_1759.JPG",
];

export default function Menu() {
  const { t, lang } = useLang();

  return (
    <section id="menu" className="bg-[#1a1008] relative">
      {/* Tile texture divider */}
      <div
        className="w-full h-16 opacity-15"
        style={{
          backgroundImage: "url(/yellowtile-main.png)",
          backgroundSize: "120px",
          backgroundRepeat: "repeat-x",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[#d4a843] text-xs tracking-[0.4em] uppercase mb-3">
            Since 1940s
          </p>
          <h2 className="text-[#f5e6c8] text-4xl md:text-6xl font-bold font-serif mb-4">
            {t.menu.title}
          </h2>
          <p className="text-[#f5e6c8]/60 text-base md:text-lg tracking-wide">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Last order warning */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-3 border border-[#d4a843]/40 px-6 py-3 text-[#d4a843]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm tracking-widest">
              {t.menu.lastOrder}: <strong>{t.menu.lastOrderTime}</strong>
            </span>
          </div>
        </div>

        {/* Staff pick banner */}
        <div className="bg-[#d4a843] text-[#1a1008] text-center py-4 px-6 mb-12">
          <p className="text-sm md:text-base font-bold tracking-widest">
            ★ {t.menu.staffPick} ★
          </p>
          <p className="text-sm mt-1 font-medium italic">
            {t.menu.staffPickQuote}
          </p>
        </div>

        {/* Menu grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#d4a843]/10">
          {t.menu.items.map((item, i) => (
            <div
              key={i}
              className="bg-[#1a1008] p-6 hover:bg-[#261808] transition-colors duration-200 group relative"
            >
              {/* Photo area */}
              <div className="relative h-40 mb-4 overflow-hidden bg-[#261808]">
                <Image
                  src={foodImages[i % foodImages.length]}
                  alt={item.name}
                  fill
                  className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-400"
                />
                {/* Tag badge */}
                <div className="absolute top-2 left-2">
                  <span
                    className={`text-xs px-2 py-0.5 font-semibold tracking-wider ${
                      item.tag === t.menu.signature || item.tag === "Signature"
                        ? "bg-[#d4a843] text-[#1a1008]"
                        : item.tag === t.menu.limited || item.tag === "Limited"
                        ? "bg-[#e53e3e] text-white"
                        : "bg-[#2d6a4f] text-white"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
              </div>

              <h3 className="text-[#d4a843] text-lg font-bold font-serif mb-2">
                {item.name}
              </h3>
              <p className="text-[#f5e6c8]/60 text-xs leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Full menu image */}
        <div className="mt-16 text-center">
          <p className="text-[#f5e6c8]/50 text-xs tracking-widest mb-6 uppercase">
            {lang === "zh" ? "完整菜單" : "Full Menu"}
          </p>
          <div className="relative max-w-2xl mx-auto overflow-hidden border border-[#d4a843]/20">
            <Image
              src="/IMG_1761.JPG"
              alt="Wah Lok full menu"
              width={800}
              height={600}
              className="w-full object-contain"
            />
          </div>
        </div>
      </div>

      <div
        className="w-full h-16 opacity-15"
        style={{
          backgroundImage: "url(/yellowtile-main.png)",
          backgroundSize: "120px",
          backgroundRepeat: "repeat-x",
        }}
      />
    </section>
  );
}
