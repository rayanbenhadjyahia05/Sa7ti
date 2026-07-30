import { getDictionary } from "@/lib/i18n/dictionaries";
import { isValidLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import { getDoctors } from "@/lib/store/doctors";
import { getSpecialtyLabel } from "@/lib/medical";
import PageHeading from "@/components/PageHeading";
import DoctorFilters from "@/components/DoctorFilters";
import EmptyState from "@/components/EmptyState";
import Icon from "@/components/Icon";

export default async function DoctorsPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { name?: string; specialty?: string; city?: string };
}) {
  if (!isValidLocale(params.locale)) notFound();
  const dict = await getDictionary(params.locale);

  let doctors = await getDoctors();

  if (searchParams.name) {
    const q = searchParams.name.toLowerCase();
    doctors = doctors.filter((d) => d.name.toLowerCase().includes(q));
  }
  if (searchParams.specialty) {
    doctors = doctors.filter((d) => d.specialty === searchParams.specialty);
  }
  if (searchParams.city) {
    doctors = doctors.filter((d) => d.city === searchParams.city);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <PageHeading title={dict.doctors.title} />
      <DoctorFilters locale={params.locale} dict={dict} />

      <div className="mt-8">
        {doctors.length === 0 ? (
          <EmptyState
            icon="user"
            title={dict.empty.noDoctors}
            text={dict.search.noResults}
          />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="panel p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon name="user" size={24} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-ink truncate">
                      {doctor.name}
                    </h3>
                    <p className="text-sm text-mint font-medium">
                      {getSpecialtyLabel(doctor.specialty, params.locale)}
                    </p>
                    <div className="flex items-center gap-1 mt-1 text-sm text-ink-muted">
                      <Icon name="location" size={14} />
                      <span>{doctor.city}</span>
                    </div>
                    {doctor.phone && (
                      <div className="flex items-center gap-1 mt-1 text-sm text-ink-muted">
                        <Icon name="phone" size={14} />
                        <span>{doctor.phone}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
