"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { patientNav } from "@/lib/patient";
import type { Dictionary } from "@/lib/i18n/types";

interface PatientSidebarProps {
  locale: string;
  dict: Dictionary;
}

export default function PatientSidebar({ locale, dict }: PatientSidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const basePath = `/${locale}/patient`;

  function getLabel(key: string): string {
    return (dict.patient as Record<string, string>)[key] || key;
  }

  function isActive(href: string): boolean {
    const full = basePath + href;
    if (href === "") return pathname === basePath;
    return pathname.startsWith(full);
  }

  const navItems = patientNav.map((item) => (
    <Link
      key={item.key}
      href={basePath + item.href}
      onClick={() => setOpen(false)}
      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-colors ${
        isActive(item.href)
          ? "bg-primary text-white"
          : "text-ink-muted hover:bg-surface hover:text-ink"
      }`}
    >
      <Icon name={item.icon} size={20} />
      <span>{getLabel(item.key)}</span>
    </Link>
  ));

  return (
    <>
      <button
        className="lg:hidden fixed bottom-4 end-4 z-40 p-3 bg-primary text-white rounded-full shadow-lg"
        onClick={() => setOpen(!open)}
        aria-label="Menu patient"
      >
        <Icon name={open ? "close" : "menu"} size={24} />
      </button>

      {open && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/30"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-16 z-30 h-[calc(100vh-4rem)] w-64 p-4 glass transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full rtl:translate-x-full lg:translate-x-0 lg:rtl:translate-x-0"
        }`}
      >
        <nav className="flex flex-col gap-1">{navItems}</nav>
      </aside>
    </>
  );
}
