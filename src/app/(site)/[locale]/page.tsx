import Link from "next/link";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { isValidLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import { specialties } from "@/lib/medical";
import { getSpecialtyLabel } from "@/lib/medical";
import SearchBar from "@/components/SearchBar";
import Icon from "@/components/Icon";

const specialtyIcons: Record<string, string> = {
  "Médecine générale": "stethoscope",
  Cardiologie: "heart",
  Dermatologie: "user",
  Pédiatrie: "baby",
  Gynécologie: "woman",
  Ophtalmologie: "eye",
  Dentiste: "tooth",
  Laboratoire: "flask",
  Pharmacie: "pill",
};

const specialtyColors: Record<string, { bg: string; icon: string }> = {
  "Médecine générale": { bg: "bg-blue-50 dark:bg-blue-950/40", icon: "text-blue-500" },
  Cardiologie: { bg: "bg-red-50 dark:bg-red-950/40", icon: "text-red-500" },
  Dermatologie: { bg: "bg-amber-50 dark:bg-amber-950/40", icon: "text-amber-500" },
  Pédiatrie: { bg: "bg-emerald-50 dark:bg-emerald-950/40", icon: "text-emerald-500" },
  Gynécologie: { bg: "bg-pink-50 dark:bg-pink-950/40", icon: "text-pink-500" },
  Ophtalmologie: { bg: "bg-indigo-50 dark:bg-indigo-950/40", icon: "text-indigo-500" },
  Dentiste: { bg: "bg-cyan-50 dark:bg-cyan-950/40", icon: "text-cyan-500" },
  Laboratoire: { bg: "bg-violet-50 dark:bg-violet-950/40", icon: "text-violet-500" },
  Pharmacie: { bg: "bg-teal-50 dark:bg-teal-950/40", icon: "text-teal-500" },
};

function HeroTitle({ title, accent }: { title: string; accent: string }) {
  const parts = title.split(accent);
  if (parts.length < 2) return <>{title}</>;
  return (
    <>
      {parts[0]}
      <span className="text-mint">{accent}</span>
      {parts[1]}
    </>
  );
}

export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();
  const dict = await getDictionary(params.locale);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b4d4e] via-[#0e7c6e] to-mint">
        {/* Decorative shapes */}
        <div className="absolute top-10 -end-16 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -start-24 w-96 h-96 rounded-full bg-[#0b4d4e]/40 blur-3xl" />
        <div className="absolute top-1/2 end-1/4 w-4 h-4 rounded-full bg-white/30" />
        <div className="absolute top-1/3 end-1/3 w-2 h-2 rounded-full bg-white/20" />
        <div className="absolute bottom-1/4 start-1/4 w-3 h-3 rounded-full bg-white/15" />

        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-36 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            <HeroTitle title={dict.hero.title} accent={dict.hero.titleAccent} />
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12">
            {dict.hero.subtitle}
          </p>
          <div className="flex justify-center">
            <SearchBar locale={params.locale} dict={dict} variant="hero" />
          </div>
        </div>
      </section>

      {/* Spécialités */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-bold text-ink text-center mb-4">
          {dict.specialties.title}
        </h2>
        <p className="text-ink-muted text-center mb-12 max-w-xl mx-auto">
          {dict.hero.subtitle.split(",")[0]}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {specialties.map((s) => {
            const colors = specialtyColors[s.value] || { bg: "bg-gray-50 dark:bg-gray-900", icon: "text-primary" };
            return (
              <Link
                key={s.value}
                href={`/${params.locale}/medecins?specialty=${encodeURIComponent(s.value)}`}
                className="group relative rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg bg-surface border border-[var(--glass-border)]"
              >
                <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110`}>
                  <Icon
                    name={specialtyIcons[s.value] || "stethoscope"}
                    size={28}
                    className={colors.icon}
                  />
                </div>
                <span className="text-sm font-semibold text-ink">
                  {getSpecialtyLabel(s.value, params.locale)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Pourquoi Sa7ti */}
      <section className="bg-[#f0faf6] dark:bg-[#0c1f1a]">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <h2 className="text-2xl md:text-3xl font-bold text-ink text-center mb-14">
            {dict.whySa7ti.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "calendar",
                title: dict.whySa7ti.feature1Title,
                text: dict.whySa7ti.feature1Text,
                color: "from-blue-400 to-blue-600",
                bgLight: "bg-blue-100 dark:bg-blue-900/30",
              },
              {
                icon: "message",
                title: dict.whySa7ti.feature2Title,
                text: dict.whySa7ti.feature2Text,
                color: "from-emerald-400 to-teal-600",
                bgLight: "bg-emerald-100 dark:bg-emerald-900/30",
              },
              {
                icon: "heart",
                title: dict.whySa7ti.feature3Title,
                text: dict.whySa7ti.feature3Text,
                color: "from-rose-400 to-pink-600",
                bgLight: "bg-rose-100 dark:bg-rose-900/30",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="text-center p-8 rounded-2xl bg-surface border border-[var(--glass-border)] hover:shadow-lg transition-shadow"
              >
                <div className={`w-16 h-16 rounded-2xl ${feature.bgLight} flex items-center justify-center mx-auto mb-6`}>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                    <Icon name={feature.icon} size={22} className="text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-ink mb-3">
                  {feature.title}
                </h3>
                <p className="text-ink-muted leading-relaxed">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-bold text-ink text-center mb-14">
          {dict.howItWorks.title}
        </h2>
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-12 start-[calc(16.67%+24px)] end-[calc(16.67%+24px)] h-0.5 bg-gradient-to-r from-primary via-mint to-primary opacity-20" />

          {[
            {
              num: "1",
              icon: "search",
              title: dict.howItWorks.step1Title,
              text: dict.howItWorks.step1Text,
            },
            {
              num: "2",
              icon: "calendar",
              title: dict.howItWorks.step2Title,
              text: dict.howItWorks.step2Text,
            },
            {
              num: "3",
              icon: "check",
              title: dict.howItWorks.step3Title,
              text: dict.howItWorks.step3Text,
            },
          ].map((step) => (
            <div key={step.num} className="text-center relative">
              <div className="relative inline-flex items-center justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0e7c6e] to-mint flex items-center justify-center shadow-lg shadow-mint/20">
                  <Icon name={step.icon} size={36} className="text-white" />
                </div>
                <span className="absolute -top-1 -end-1 w-8 h-8 rounded-full bg-mint text-white text-sm font-bold flex items-center justify-center shadow-md">
                  {step.num}
                </span>
              </div>
              <h3 className="text-xl font-bold text-ink mb-3">
                {step.title}
              </h3>
              <p className="text-ink-muted max-w-xs mx-auto">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-gradient-to-r from-[#0b4d4e] to-[#0e7c6e]">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {dict.hero.cta}
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto">
            {dict.hero.subtitle}
          </p>
          <Link
            href={`/${params.locale}/medecins`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0e7c6e] rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg"
          >
            {dict.hero.cta}
            <Icon name="chevronRight" size={20} />
          </Link>
        </div>
      </section>
    </>
  );
}
