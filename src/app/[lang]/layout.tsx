import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteMetadata } from "@/lib/seo";
import { fontVariables } from "../fonts";
import "../globals.css";
import { Suspense } from "react";
import { SitePromotions } from "@/components/promo/SitePromotions";
import { MobileActionBar } from "@/components/MobileActionBar";
import { Analytics } from "@/components/Analytics";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  return siteMetadata();
}

export const viewport: Viewport = {
  themeColor: "#fce000",
  viewportFit: "cover",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${fontVariables} antialiased`}>
      {/* On phones the bottom padding is the height of the action bar, so it never covers the end of the page. */}
      <body className="min-h-dvh pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        {/* The top bar and the pop-up, from the database (cached, refreshed when the admin saves). */}
        <Suspense fallback={null}>
          <SitePromotions lang={lang} />
        </Suspense>
        {children}
        <MobileActionBar lang={lang} t={dict.actionBar} />
        <Analytics />
      </body>
    </html>
  );
}
