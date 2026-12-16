import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { SITE } from "@/lib/config";
import { getDict } from "@/lib/i18n";
import "./globals.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "EV Mandi | Electric Bikes, Scooty & EV Cars Buy & Sell in Pakistan", template: "%s | EV Mandi" },
  description:
    "EV Mandi: Pakistan's EV marketplace. Buy and sell electric bikes, electric scooty, EV cars and spare parts. Post your ad free.",
  openGraph: { siteName: "EV Mandi", type: "website", locale: "en_PK" },
  alternates: { canonical: "/" },
  robots: process.env.NOINDEX === "1" ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#0A0A0A", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang } = await getDict();
  return (
    <html lang={lang === "ur" ? "ur-Latn" : "en"} className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
