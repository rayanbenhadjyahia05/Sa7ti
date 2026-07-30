"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { Dictionary } from "@/lib/i18n/types";
import { specialties, cities } from "@/lib/medical";
import { getSpecialtyLabel } from "@/lib/medical";

interface DoctorFiltersProps {
  locale: string;
  dict: Dictionary;
}

function DoctorFiltersInner({ locale, dict }: DoctorFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/${locale}/medecins?${params.toString()}`);
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        placeholder={dict.doctors.filterByName}
        defaultValue={searchParams.get("name") || ""}
        onChange={(e) => update("name", e.target.value)}
        className="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-[var(--glass-border)] text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-primary"
      />
      <select
        defaultValue={searchParams.get("specialty") || ""}
        onChange={(e) => update("specialty", e.target.value)}
        className="px-4 py-2.5 rounded-xl bg-surface border border-[var(--glass-border)] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="">{dict.search.allSpecialties}</option>
        {specialties.map((s) => (
          <option key={s.value} value={s.value}>
            {getSpecialtyLabel(s.value, locale)}
          </option>
        ))}
      </select>
      <select
        defaultValue={searchParams.get("city") || ""}
        onChange={(e) => update("city", e.target.value)}
        className="px-4 py-2.5 rounded-xl bg-surface border border-[var(--glass-border)] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="">{dict.search.allCities}</option>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function DoctorFilters(props: DoctorFiltersProps) {
  return (
    <Suspense fallback={<div className="h-12" />}>
      <DoctorFiltersInner {...props} />
    </Suspense>
  );
}
