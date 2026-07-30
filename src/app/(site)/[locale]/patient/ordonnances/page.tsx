import { getDictionary } from "@/lib/i18n/dictionaries";
import { isValidLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import PageHeading from "@/components/PageHeading";
import EmptyState from "@/components/EmptyState";

export default async function PrescriptionsPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();
  const dict = await getDictionary(params.locale);

  return (
    <div>
      <PageHeading title={dict.patient.prescriptions} />
      <EmptyState
        icon="prescription"
        title={dict.empty.noPrescriptions}
        text={dict.empty.text}
      />
    </div>
  );
}
