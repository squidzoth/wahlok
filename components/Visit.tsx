"use client";

import { useLang } from "@/context/LanguageContext";

export default function Visit() {
  const { t } = useLang();

  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=華樂冰室+上環東街16號";

  return (
    <section id="visit" className="bg-[#1a1008]">
      {/* Tile border */}
      <div
        className="w-full h-16 opacity-15"
        style={{
          backgroundImage: "url(/yellowtile-main.png)",
          backgroundSize: "120px",
          backgroundRepeat: "repeat-x",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 py-16 md:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#d4a843] text-xs tracking-[0.4em] uppercase mb-3">
            上環東街16號
          </p>
          <h2 className="text-[#f5e6c8] text-4xl md:text-6xl font-bold font-serif mb-4">
            {t.visit.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: info */}
          <div>
            {/* Hours */}
            <div className="mb-10">
              <h3 className="text-[#d4a843] text-sm tracking-[0.3em] uppercase mb-6 border-b border-[#d4a843]/20 pb-3">
                {t.visit.hoursTitle}
              </h3>
              <div className="space-y-4">
                {t.visit.hours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-[#f5e6c8]/70 text-sm tracking-wider">
                      {h.day}
                    </span>
                    <span className="text-[#f5e6c8] font-semibold text-sm tracking-wider">
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[#d4a843] text-xs mt-4 tracking-wide">
                {t.visit.sundayNote}
              </p>
            </div>

            {/* Last order callout */}
            <div className="bg-[#d4a843]/10 border border-[#d4a843]/30 px-5 py-4 mb-10">
              <p className="text-[#d4a843] text-sm tracking-widest font-semibold">
                ⚠ {t.visit.lastOrder}
              </p>
            </div>

            {/* Contact */}
            <div className="mb-8">
              <h3 className="text-[#d4a843] text-sm tracking-[0.3em] uppercase mb-6 border-b border-[#d4a843]/20 pb-3">
                {t.visit.address}
              </h3>
              <a
                href={`tel:+852${t.visit.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-[#f5e6c8] hover:text-[#d4a843] transition-colors group mb-3"
              >
                <svg className="w-4 h-4 text-[#d4a843]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-sm tracking-widest">{t.visit.phone}</span>
              </a>
            </div>

            {/* Map button */}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 w-full justify-center bg-[#d4a843] text-[#1a1008] font-bold text-sm tracking-widest py-4 hover:bg-[#f0c060] transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {t.visit.mapBtn}
            </a>
          </div>

          {/* Right: Map embed */}
          <div className="w-full h-80 md:h-full min-h-[320px] overflow-hidden border border-[#d4a843]/20">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.5!2d114.1505!3d22.2855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3404007b8d826bcb%3A0x6ab94e9e1a9a5a7d!2z5Y2a5qW857Si5YOP5a245ZOl16號!5e0!3m2!1szh-HK!2shk!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Wah Lok Cafe location"
            />
          </div>
        </div>

        {/* Hours image reference */}
        <div className="mt-12 flex justify-center">
          <div className="relative w-full max-w-sm overflow-hidden border border-[#d4a843]/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/IMG_3343.JPG"
              alt="營業時間"
              className="w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
