"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";

export default function LoadingScreen() {
  const { t } = useLang();
  const [visible, setVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 2800);
    const hideTimer = setTimeout(() => setVisible(false), 3400);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1a1008] transition-opacity duration-600 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Tram track lines */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#d4a843]/30" />
      <div className="absolute bottom-2 left-0 right-0 h-px bg-[#d4a843]/20" />

      {/* Tram SVG animation */}
      <div className="tram-container mb-8">
        <svg
          viewBox="0 0 120 60"
          className="w-32 h-16 text-[#d4a843]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Tram body */}
          <rect x="5" y="15" width="110" height="35" rx="3" fill="#d4a843" opacity="0.9" />
          {/* Windows */}
          <rect x="12" y="20" width="20" height="14" rx="1" fill="#1a1008" opacity="0.7" />
          <rect x="38" y="20" width="20" height="14" rx="1" fill="#1a1008" opacity="0.7" />
          <rect x="64" y="20" width="20" height="14" rx="1" fill="#1a1008" opacity="0.7" />
          <rect x="88" y="20" width="20" height="14" rx="1" fill="#1a1008" opacity="0.7" />
          {/* Door */}
          <rect x="48" y="34" width="16" height="16" rx="1" fill="#c49030" />
          {/* Roof */}
          <rect x="5" y="10" width="110" height="7" rx="2" fill="#c49030" />
          {/* Wheels */}
          <circle cx="25" cy="52" r="6" fill="#8b6914" />
          <circle cx="25" cy="52" r="3" fill="#d4a843" />
          <circle cx="90" cy="52" r="6" fill="#8b6914" />
          <circle cx="90" cy="52" r="3" fill="#d4a843" />
          {/* Pantograph */}
          <line x1="60" y1="10" x2="60" y2="2" stroke="#d4a843" strokeWidth="1.5" />
          <line x1="50" y1="2" x2="70" y2="2" stroke="#d4a843" strokeWidth="1.5" />
          {/* Text on tram */}
          <text x="60" y="31" textAnchor="middle" fill="#d4a843" fontSize="7" fontFamily="serif">
            華樂
          </text>
        </svg>
      </div>

      {/* Store name */}
      <h1 className="text-[#d4a843] text-4xl font-bold tracking-[0.2em] font-serif mb-2">
        {t.loading.line1}
      </h1>
      <p className="text-[#f5e6c8]/60 text-sm tracking-widest">
        {t.loading.line2}
      </p>

      {/* Animated dots */}
      <div className="flex gap-2 mt-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[#d4a843]"
            style={{
              animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .tram-container {
          animation: tramRide 2.5s ease-in-out forwards;
        }
        @keyframes tramRide {
          0% { transform: translateX(-60px); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(60px); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}
