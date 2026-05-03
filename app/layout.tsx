import type { Metadata } from "next";
import { Noto_Serif_TC, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const notoSerifTC = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-noto-serif-tc",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "華樂冰室 | Wah Lok Cafe — 創始於一九四零年代",
  description:
    "上環東街16號，始創於1940年代的香港茶餐廳。四代人的情懷，六十年的老主顧。A Sheung Wan institution since the 1940s.",
  keywords: "華樂冰室, Wah Lok Cafe, 上環茶餐廳, Hong Kong cha chaan teng, Sheung Wan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-HK">
      <body className={`${notoSerifTC.variable} ${playfair.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
