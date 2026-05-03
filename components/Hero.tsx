"use client";

import { useMemo } from "react";
import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

function getStoreStatus(t: ReturnType<typeof useLang>["t"]) {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon...6=Sat
  const hour = now.getHours();
  const min = now.getMinutes();
  const timeVal = hour * 60 + min;

  const open = 7 * 60; // 07:00
  let close: number;
  if (day === 0) close = 17 * 60;       // Sun: 17:00
  else if (day === 6) close = 16 * 60 + 30; // Sat: 16:30
  else close = 16 * 60;                  // Mon-Fri: 16:00

  const isOpen = timeVal >= open && timeVal < close;

  let todayHours: string;
  if (day === 0) todayHours = "07:00 – 17:00";
  else if (day === 6) todayHours = "07:00 – 16:30";
  else todayHours = "07:00 – 16:00";

  return { isOpen, todayHours };
}

export default function Hero() {
  const { t } = useLang();
  const { isOpen, todayHours } = useMemo(() => getStoreStatus(t), [t]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-main.png"
          alt="華樂冰室外觀"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay with warm tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1008]/70 via-[#1a1008]/50 to-[#1a1008]/90" />
        {/* Tile texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "url(/yellowtile-main.png)",
            backgroundSize: "200px",
            backgroundRepeat: "repeat",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
        {/* Est. badge */}
        <p className="text-[#d4a843] text-xs md:text-sm tracking-[0.4em] uppercase mb-4 font-light">
          {t.hero.est}
        </p>

        {/* Store name */}
        <h1 className="text-[#f5e6c8] text-5xl md:text-8xl font-bold tracking-wider font-serif mb-4 leading-tight">
          {t.hero.name}
        </h1>

        {/* Address */}
        <p className="text-[#d4a843]/80 text-sm md:text-base tracking-widest mb-8">
          {t.hero.subtitle}
        </p>

        {/* OPEN / CLOSED badge */}
        <div className="flex flex-col items-center gap-2 mb-10">
          <div
            className={`inline-flex items-center gap-2 px-5 py-2 border text-sm md:text-base tracking-widest font-semibold ${
              isOpen
                ? "border-[#4caf50] text-[#4caf50] bg-[#4caf50]/10"
                : "border-[#e53e3e] text-[#e53e3e] bg-[#e53e3e]/10"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${isOpen ? "bg-[#4caf50]" : "bg-[#e53e3e]"}`}
              style={{ animation: isOpen ? "ping 1.5s cubic-bezier(0,0,0.2,1) infinite" : "none" }}
            />
            {isOpen ? t.hero.open : t.hero.closed}
          </div>
          <p className="text-[#f5e6c8]/50 text-xs tracking-widest">
            {t.hero.openHours}: {todayHours}
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="px-8 py-3 bg-[#d4a843] text-[#1a1008] font-bold text-sm tracking-widest hover:bg-[#f0c060] transition-colors duration-200"
          >
            {t.hero.cta}
          </a>
          <a
            href="#story"
            className="px-8 py-3 border border-[#f5e6c8]/50 text-[#f5e6c8] font-light text-sm tracking-widest hover:border-[#d4a843] hover:text-[#d4a843] transition-colors duration-200"
          >
            {t.hero.ctaStory}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#d4a843]/50">
        <span className="text-xs tracking-widest">SCROLL</span>
        <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      <style jsx>{`
        @keyframes ping {
          75%, 100% { transform: scale(1.8); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
