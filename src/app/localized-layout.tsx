import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import { getDictionary, type Locale } from "./dictionaries";
import "./globals.css";

const sans = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-sans-src" });
const mono = IBM_Plex_Mono({ subsets: ["latin", "cyrillic"], weight: ["400", "600"], variable: "--font-mono-src" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export async function localizedMetadata(language: Locale): Promise<Metadata> {
  const { metaTitle: title, metaDescription: description } = await getDictionary(language);
  const path = language === "uk" ? "/uk" : "/";
  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title, description,
    applicationName: "BurnKit", creator: "SolderDemon", publisher: "SolderDemon",
    authors: [{ name: "SolderDemon", url: "https://solderdemon.com" }],
    alternates: siteUrl ? { canonical: path, languages: { en: "/", uk: "/uk", "x-default": "/" } } : undefined,
    openGraph: { type: "website", siteName: "BurnKit", title, description, url: siteUrl ? path : undefined, locale: language === "uk" ? "uk_UA" : "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function PageLayout({ language, children }: { language: Locale; children: React.ReactNode }) {
  return <html lang={language} className={`${sans.variable} ${mono.variable}`}><body>{children}</body></html>;
}
