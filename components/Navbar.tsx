"use client";

import { useState, useEffect } from "react";
import { useLang } from "@/context/LanguageContext";

export default function Navbar() {
  const { t, toggleLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: t.nav.story, href: "#story" },
    { label: t.nav.menu, href: "#menu" },
    { label: t.nav.community, href: "#community" },
    { label: t.nav.visit, href: "#visit" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#1a1008]/95 shadow-lg backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="text-[#d4a843] font-bold text-xl tracking-widest font-serif">
            華樂冰室
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[#f5e6c8] hover:text-[#d4a843] text-sm tracking-wider transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={toggleLang}
            className="ml-4 px-3 py-1 border border-[#d4a843] text-[#d4a843] text-xs tracking-widest hover:bg-[#d4a843] hover:text-[#1a1008] transition-all duration-200"
          >
            {t.nav.langToggle}
          </button>
        </nav>

        {/* Mobile: lang + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleLang}
            className="px-2 py-1 border border-[#d4a843] text-[#d4a843] text-xs tracking-widest"
          >
            {t.nav.langToggle}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#f5e6c8] p-1"
            aria-label="Menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a1008]/98 border-t border-[#d4a843]/20 px-4 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#f5e6c8] text-base tracking-wider py-1 border-b border-[#d4a843]/10"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
