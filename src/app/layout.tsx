import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans-src" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono-src" });

const title = "BurnKit: chip programming for the XGecu T48";
const description =
  "Read, program, verify, and test chips with the XGecu T48. BurnKit is a desktop app from SolderDemon.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title,
  description,
  applicationName: "BurnKit",
  creator: "SolderDemon",
  publisher: "SolderDemon",
  authors: [{ name: "SolderDemon", url: "https://solderdemon.com" }],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    siteName: "BurnKit",
    title,
    description,
    url: siteUrl ? "/" : undefined,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
