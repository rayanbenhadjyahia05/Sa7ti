"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { locales, localeShort, type Locale } from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  currentLocale: string;
}

export default function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const pathname = usePathname();

  function getLocalePath(locale: Locale) {
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/");
  }

  return (
    <div className="flex items-center gap-1">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={getLocalePath(locale)}
          className={`px-2 py-1 text-sm rounded-md transition-colors ${
            locale === currentLocale
              ? "bg-primary text-white"
              : "text-ink-muted hover:text-ink hover:bg-surface"
          }`}
        >
          {localeShort[locale]}
        </Link>
      ))}
    </div>
  );
}
