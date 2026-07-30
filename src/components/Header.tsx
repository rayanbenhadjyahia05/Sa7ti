"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import Icon from "./Icon";
import type { Dictionary } from "@/lib/i18n/types";

interface HeaderProps {
  locale: string;
  dict: Dictionary;
}

export default function Header({ locale, dict }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="glass sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Logo locale={locale} />

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href={`/${locale}`}
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            {dict.nav.home}
          </Link>
          <Link
            href={`/${locale}/medecins`}
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            {dict.nav.doctors}
          </Link>
          <Link
            href={`/${locale}/patient`}
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            {dict.nav.patient}
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher currentLocale={locale} />
          <ThemeToggle />
          <Link
            href={`/${locale}/patient`}
            className="ms-2 px-5 py-2 bg-gradient-to-r from-[#0e7c6e] to-mint text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            {dict.nav.login}
          </Link>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <Icon name={menuOpen ? "close" : "menu"} size={24} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden glass border-t border-[var(--glass-border)]">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4">
            <Link
              href={`/${locale}`}
              className="text-ink-muted hover:text-ink transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {dict.nav.home}
            </Link>
            <Link
              href={`/${locale}/medecins`}
              className="text-ink-muted hover:text-ink transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {dict.nav.doctors}
            </Link>
            <Link
              href={`/${locale}/patient`}
              className="text-ink-muted hover:text-ink transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {dict.nav.patient}
            </Link>
            <Link
              href={`/${locale}/patient`}
              className="px-5 py-2.5 bg-gradient-to-r from-[#0e7c6e] to-mint text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity text-center"
              onClick={() => setMenuOpen(false)}
            >
              {dict.nav.login}
            </Link>
            <div className="flex items-center gap-4 pt-2 border-t border-[var(--glass-border)]">
              <LanguageSwitcher currentLocale={locale} />
              <ThemeToggle />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
