import { getDictionary } from "@/lib/i18n/dictionaries";
import { isValidLocale } from "@/lib/i18n/config";
import { notFound } from "next/navigation";
import PatientSidebar from "@/components/PatientSidebar";

export default async function PatientLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();
  const dict = await getDictionary(params.locale);

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <PatientSidebar locale={params.locale} dict={dict} />
      <div className="flex-1 p-6 lg:p-8">{children}</div>
    </div>
  );
}
