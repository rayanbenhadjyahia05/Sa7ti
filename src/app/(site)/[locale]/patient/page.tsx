import { getDictionary } from "@/lib/i18n/dictionaries";
import { isValidLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import PageHeading from "@/components/PageHeading";
import EmptyState from "@/components/EmptyState";

export default async function PatientDashboard({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();
  const dict = await getDictionary(params.locale);

  return (
    <div>
      <PageHeading title={dict.patient.dashboard} subtitle={dict.patient.welcome} />
      <EmptyState
        icon="dashboard"
        title={dict.empty.title}
        text={dict.empty.text}
      />
    </div>
  );
}
