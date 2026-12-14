import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getPagesDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { ContactBlock, PageHero, PageShell, Sections } from "./ContentPage";

export type City = "tbilisi" | "batumi";

export async function cityMetadata(params: Promise<{ lang: string }>, city: City): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, city) : {};
}

/** A city page: the apply buttons go to the form with the city already chosen. */
export async function CityPage({ params, city }: { params: Promise<{ lang: string }>; city: City }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, pages] = await Promise.all([getDictionary(lang), getPagesDictionary(lang)]);
  const t = pages.cities[city];
  const registerHref = `/register?city=${city}`;

  return (
    <PageShell lang={lang} dict={dict} name={dict.nav[city]} path={`/cities/${city}`}>
      <PageHero lang={lang} label={t.label} title={t.title} lead={t.lead} cta={pages.cta} registerHref={registerHref} />
      <div className="mx-auto max-w-site space-y-16 px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28">
        <Sections sections={t.sections} lang={lang} />
        <ContactBlock lang={lang} t={pages.contactBlock} cta={pages.cta} registerHref={registerHref} />
      </div>
    </PageShell>
  );
}
