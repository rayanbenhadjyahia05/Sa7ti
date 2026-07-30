import { getDictionary } from "@/lib/i18n/dictionaries";
import { isValidLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import PageHeading from "@/components/PageHeading";
import EmptyState from "@/components/EmptyState";

export default async function AppointmentsPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();
  const dict = await getDictionary(params.locale);

  return (
    <div>
      <PageHeading title={dict.patient.appointments} />
      <EmptyState
        icon="calendar"
        title={dict.empty.noAppointments}
        text={dict.empty.text}
      />
    </div>
  );
}
