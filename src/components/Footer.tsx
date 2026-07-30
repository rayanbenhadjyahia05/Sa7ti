import Link from "next/link";
import Image from "next/image";
import { specialties } from "@/lib/medical";
import { getSpecialtyLabel } from "@/lib/medical";
import type { Dictionary } from "@/lib/i18n/types";

interface FooterProps {
  dict: Dictionary;
  locale?: string;
}

export default function Footer({ dict, locale = "fr" }: FooterProps) {
  return (
    <footer className="bg-[#0f172a] text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image src="/logo-mark.png" alt="Sa7ti" width={32} height={32} />
              <span className="text-xl font-bold text-white">
                Sa<span className="text-mint">7</span>ti
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              {dict.footer.aboutText}
            </p>
            <p className="text-sm text-gray-500">{dict.footer.tagline}</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {dict.footer.navigation}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href={`/${locale}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {dict.nav.home}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/medecins`} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {dict.nav.doctors}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/patient`} className="text-sm text-gray-400 hover:text-white transition-colors">
                  {dict.nav.patient}
                </Link>
              </li>
            </ul>
          </div>

          {/* Spécialités */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {dict.footer.specialtiesTitle}
            </h3>
            <ul className="space-y-3">
              {specialties.slice(0, 6).map((s) => (
                <li key={s.value}>
                  <Link
                    href={`/${locale}/medecins?specialty=${encodeURIComponent(s.value)}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {getSpecialtyLabel(s.value, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {dict.footer.contact}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              {dict.footer.contactText}{" "}
              <a
                href="mailto:contact@sa7ti.tn"
                className="text-mint hover:text-mint/80 transition-colors"
              >
                contact@sa7ti.tn
              </a>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Sa<span className="text-mint">7</span>ti.{" "}
            {dict.footer.rights}
          </p>
          <p className="text-xs text-gray-600">sa7ti.tn</p>
        </div>
      </div>
    </footer>
  );
}
