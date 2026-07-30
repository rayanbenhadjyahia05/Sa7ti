"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import type { Dictionary } from "@/lib/i18n/types";
import { cities } from "@/lib/medical";

interface SearchBarProps {
  locale: string;
  dict: Dictionary;
  variant?: "hero" | "default";
}

export default function SearchBar({ locale, dict, variant = "default" }: SearchBarProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (name) params.set("name", name);
    if (city) params.set("city", city);
    router.push(`/${locale}/medecins?${params.toString()}`);
  }

  if (variant === "hero") {
    return (
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white dark:bg-[#1e293b] rounded-2xl shadow-2xl shadow-black/10 flex flex-col sm:flex-row items-stretch overflow-hidden"
      >
        <div className="flex-1 flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-e border-gray-100 dark:border-gray-700">
          <Icon name="search" size={22} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder={dict.search.placeholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none text-base"
          />
        </div>
        <div className="flex items-center gap-3 px-5 py-4 border-b sm:border-b-0 sm:border-e border-gray-100 dark:border-gray-700">
          <Icon name="location" size={22} className="text-gray-400 shrink-0" />
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="bg-transparent text-gray-900 dark:text-white focus:outline-none text-base appearance-none cursor-pointer pe-6"
          >
            <option value="">{dict.search.allCities}</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0e7c6e] to-mint hover:opacity-90 text-white font-semibold transition-opacity text-base"
        >
          {dict.hero.cta}
          <Icon name="chevronRight" size={18} />
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl">
      <div className="flex-1 relative">
        <Icon
          name="search"
          size={20}
          className="absolute start-3 top-1/2 -translate-y-1/2 text-ink-faint"
        />
        <input
          type="text"
          placeholder={dict.search.placeholder}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full ps-10 pe-4 py-3 rounded-xl bg-surface border border-[var(--glass-border)] text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="px-4 py-3 rounded-xl bg-surface border border-[var(--glass-border)] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="">{dict.search.allCities}</option>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors font-medium"
      >
        {dict.hero.cta}
      </button>
    </form>
  );
}
