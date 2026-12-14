import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactBlock, PageHero, PageShell, Sections } from "@/components/content/ContentPage";
import { JsonLdScript, ORGANIZATION_ID, SITE_URL } from "@/components/StructuredData";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getPagesDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? pageMetadata(lang, "about") : {};
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [dict, pages] = await Promise.all([getDictionary(lang), getPagesDictionary(lang)]);
  const t = pages.about;

  return (
    <PageShell lang={lang} dict={dict} name={dict.nav.about} path="/about">
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${SITE_URL}/${lang}/about#webpage`,
          url: `${SITE_URL}/${lang}/about`,
          name: t.title,
          inLanguage: lang,
          about: { "@id": ORGANIZATION_ID },
        }}
      />
      <PageHero lang={lang} label={t.label} title={t.title} lead={t.lead} cta={pages.cta} />
      {/* TODO(owner): team members, year founded and office photos */}
      <div className="mx-auto max-w-site space-y-16 px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pb-28">
        <Sections sections={t.sections} lang={lang} />
        <ContactBlock lang={lang} t={pages.contactBlock} cta={pages.cta} />
      </div>
    </PageShell>
  );
}
