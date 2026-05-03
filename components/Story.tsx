"use client";

import Image from "next/image";
import { useLang } from "@/context/LanguageContext";

export default function Story() {
  const { t } = useLang();

  return (
    <section id="story" className="bg-[#f5e6c8] relative overflow-hidden">
      {/* Tile texture top border */}
      <div
        className="w-full h-16 opacity-20"
        style={{
          backgroundImage: "url(/yellowtile-main.png)",
          backgroundSize: "120px",
          backgroundRepeat: "repeat-x",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 py-16 md:py-24">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[#8b6914] text-xs tracking-[0.4em] uppercase mb-3">
            Since 1940s
          </p>
          <h2 className="text-[#1a1008] text-4xl md:text-6xl font-bold font-serif mb-4">
            {t.story.title}
          </h2>
          <p className="text-[#5a3e1b] text-base md:text-lg tracking-wide">
            {t.story.subtitle}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#d4a843]/40 md:-translate-x-px" />

          <div className="space-y-12 md:space-y-16">
            {t.story.timeline.map((item, i) => (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Year bubble */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#d4a843] border-4 border-[#f5e6c8] flex items-center justify-center z-10" />

                {/* Content */}
                <div
                  className={`ml-16 md:ml-0 md:w-1/2 ${
                    i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                  }`}
                >
                  <span className="inline-block text-[#8b6914] text-xs tracking-widest font-semibold mb-2 uppercase">
                    {item.year}
                  </span>
                  <h3 className="text-[#1a1008] text-xl md:text-2xl font-bold font-serif mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[#5a3e1b] text-sm md:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>

        {/* Big quote */}
        <div className="my-20 text-center relative">
          <div className="text-[#d4a843] text-8xl font-serif leading-none mb-4 opacity-30">"</div>
          <blockquote className="text-[#1a1008] text-2xl md:text-4xl font-serif font-bold leading-relaxed max-w-3xl mx-auto -mt-12">
            {t.story.quote}
          </blockquote>
          <cite className="block mt-6 text-[#8b6914] text-sm tracking-widest not-italic">
            {t.story.quoteAuthor}
          </cite>
        </div>

        {/* Mirror + Tiles side by side stories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {/* Mirror story */}
          <div className="bg-[#1a1008] text-[#f5e6c8] overflow-hidden">
            <div className="relative h-56 md:h-64">
              <Image
                src="/IMG_1755.JPG"
                alt="卜公體育會贈鏡"
                fill
                className="object-cover object-center opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1008] to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="text-[#d4a843] text-lg font-bold font-serif mb-3">
                {t.story.mirrorTitle}
              </h3>
              <p className="text-[#f5e6c8]/80 text-sm leading-relaxed">
                {t.story.mirrorDesc}
              </p>
            </div>
          </div>

          {/* Tiles story */}
          <div className="bg-[#1a1008] text-[#f5e6c8] overflow-hidden">
            <div className="relative h-56 md:h-64">
              <Image
                src="/IMG_3352.JPG"
                alt="外婆親選的黃花磚"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1008] to-transparent" />
            </div>
            <div className="p-6">
              <h3 className="text-[#d4a843] text-lg font-bold font-serif mb-3">
                {t.story.tilesTitle}
              </h3>
              <p className="text-[#f5e6c8]/80 text-sm leading-relaxed">
                {t.story.tilesDesc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom tile border */}
      <div
        className="w-full h-16 opacity-20"
        style={{
          backgroundImage: "url(/yellowtile-main.png)",
          backgroundSize: "120px",
          backgroundRepeat: "repeat-x",
        }}
      />
    </section>
  );
}
