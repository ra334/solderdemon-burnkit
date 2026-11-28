"use client";

import Link from "next/link";
type Locale = "en" | "uk";

export function LanguageSwitch({ language, label }: { language: Locale; label: string }) {
  function remember(value: Locale) {
    document.cookie = `burnkit-language=${value}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  }

  return <div className="language-switch" role="group" aria-label={label}>
    <Link href="/" lang="en" aria-current={language === "en" ? "page" : undefined} onClick={() => remember("en")} prefetch={false}>EN</Link>
    <Link href="/uk" lang="uk" aria-current={language === "uk" ? "page" : undefined} onClick={() => remember("uk")} prefetch={false}>УК</Link>
  </div>;
}
