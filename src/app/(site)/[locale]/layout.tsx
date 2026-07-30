import { Inter } from "next/font/google";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, isRtl } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import ThemeScript from "@/components/ThemeScript";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  if (!isValidLocale(params.locale)) return {};
  const dict = await getDictionary(params.locale);

  return {
    title: {
      default: dict.meta.title,
      template: `%s | ${SITE_NAME}`,
    },
    description: dict.meta.description,
    metadataBase: new URL(SITE_URL),
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: SITE_NAME,
      locale: params.locale,
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    alternates: {
      languages: {
        fr: `${SITE_URL}/fr`,
        ar: `${SITE_URL}/ar`,
        en: `${SITE_URL}/en`,
      },
    },
  };
}

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();

  const dict = await getDictionary(params.locale);
  const rtl = isRtl(params.locale);

  return (
    <html lang={params.locale} dir={rtl ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <Header locale={params.locale} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer dict={dict} locale={params.locale} />
      </body>
    </html>
  );
}
