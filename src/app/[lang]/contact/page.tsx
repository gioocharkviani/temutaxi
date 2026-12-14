import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactBlock, PageHero, PageShell, Sections } from "@/components/content/ContentPage";
import { Icon } from "@/components/Icon";
import { JsonLdScript, ORGANIZATION_ID, SITE_URL } from "@/components/StructuredData";
import { site } from "@/config/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getPagesDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

// The office on Google Maps. The embed needs no API key.
const MAP_QUERY = encodeURIComponent(`TemuTaxi, ${site.company.address.en}`);
const MAP_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "contact") : {};
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, pages] = await Promise.all([getDictionary(lang), getPagesDictionary(lang)]);
  const t = pages.contact;

  return (
    <PageShell lang={lang} dict={dict} name={dict.nav.contact} path="/contact">
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${SITE_URL}/${lang}/contact#webpage`,
          url: `${SITE_URL}/${lang}/contact`,
          name: t.title,
          inLanguage: lang,
          about: { "@id": ORGANIZATION_ID },
          mainEntity: { "@id": ORGANIZATION_ID },
        }}
      />
      <PageHero lang={lang} label={t.label} title={t.title} lead={t.lead} cta={pages.cta} />
      <div className="mx-auto max-w-site space-y-16 px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* TODO(owner): opening hours (days and times), then add them here and to the Organization JSON-LD */}
          <ContactBlock lang={lang} t={pages.contactBlock} cta={pages.cta} />
          <div className="flex flex-col gap-3">
            <iframe
              src={MAP_EMBED}
              title={t.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full flex-1 rounded-[28px] border border-line bg-surface-3 lg:aspect-auto"
            />
            <a href={MAP_LINK} target="_blank" rel="noopener" className="inline-flex items-center gap-2 self-start text-sm font-semibold underline underline-offset-4">
              <Icon name="mapPin" className="size-4" />
              {t.openMap}
            </a>
          </div>
        </div>
        <Sections sections={t.sections} lang={lang} />
      </div>
    </PageShell>
  );
}
