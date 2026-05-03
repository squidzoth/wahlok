"use client";

import { useLang } from "@/context/LanguageContext";

export default function Footer() {
  const { t, toggleLang } = useLang();

  return (
    <footer className="bg-[#0f0a04] border-t border-[#d4a843]/20 relative">
      {/* Tile texture top */}
      <div
        className="w-full h-12 opacity-10"
        style={{
          backgroundImage: "url(/yellowtile-main.png)",
          backgroundSize: "100px",
          backgroundRepeat: "repeat-x",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="text-[#d4a843] text-2xl font-bold font-serif tracking-widest mb-2">
              華樂冰室
            </h3>
            <p className="text-[#f5e6c8]/40 text-xs tracking-widest mb-1">
              WAH LOK CAFE
            </p>
            <p className="text-[#f5e6c8]/60 text-xs tracking-wide mt-4 leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#d4a843] text-xs tracking-[0.3em] uppercase mb-5">
              聯絡我們
            </h4>
            <div className="space-y-3">
              <p className="text-[#f5e6c8]/60 text-xs leading-relaxed">
                {t.footer.address}
              </p>
              <a
                href="tel:+85225439559"
                className="block text-[#f5e6c8]/60 hover:text-[#d4a843] text-xs transition-colors"
              >
                📞 2543 9559
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[#d4a843] text-xs tracking-[0.3em] uppercase mb-5">
              快速導航
            </h4>
            <div className="space-y-2">
              {[
                { label: t.nav.story, href: "#story" },
                { label: t.nav.menu, href: "#menu" },
                { label: t.nav.community, href: "#community" },
                { label: t.nav.visit, href: "#visit" },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="block text-[#f5e6c8]/50 hover:text-[#d4a843] text-xs tracking-wider transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#d4a843]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#f5e6c8]/30 text-xs tracking-wider text-center">
            {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            {/* Lang toggle */}
            <button
              onClick={toggleLang}
              className="text-[#d4a843] text-xs tracking-widest border border-[#d4a843]/40 px-3 py-1 hover:bg-[#d4a843] hover:text-[#1a1008] transition-all"
            >
              {t.nav.langToggle}
            </button>
            {/* HK Historical badge reference */}
            <span className="text-[#f5e6c8]/30 text-xs">香港老舖認證</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
