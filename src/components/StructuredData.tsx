import type { Locale } from "@/i18n/config";

export const SITE_URL = "https://temutaxi.ge";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** A JSON-LD block, rendered on the server. "<" is escaped so that no text can close the script tag. */
export function JsonLdScript({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function breadcrumbList(lang: Locale, homeName: string, page: { name: string; path: string }) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: homeName, item: `${SITE_URL}/${lang}` },
      { "@type": "ListItem", position: 2, name: page.name, item: `${SITE_URL}/${lang}${page.path}` },
    ],
  };
}

/** Home › Page, for every page below the home page. */
export function Breadcrumbs({ lang, homeName, name, path }: { lang: Locale; homeName: string; name: string; path: string }) {
  return <JsonLdScript data={{ "@context": "https://schema.org", ...breadcrumbList(lang, homeName, { name, path }) }} />;
}
