import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ORGANIZATION_ID, JsonLdScript, SITE_URL } from "../StructuredData";

const phone = site.phone.href.replace("tel:", "");

/** The company behind the site; other pages refer to it by its @id. */
export const organization = {
  "@type": ["Organization", "EmploymentAgency"],
  "@id": ORGANIZATION_ID,
  name: site.name,
  legalName: site.company.name.en,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  identifier: site.company.id,
  telephone: phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "41 David Guramishvili Ave",
    addressLocality: "Tbilisi",
    postalCode: "0178",
    addressCountry: "GE",
  },
  areaServed: [
    { "@type": "City", name: "Tbilisi" },
    { "@type": "City", name: "Batumi" },
    { "@type": "Country", name: "Georgia" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: phone,
    contactType: "customer support",
    availableLanguage: ["ka", "en", "ru"],
  },
  // TODO(owner): sameAs — add the social profile and Google Business Profile URLs.
  // TODO(owner): openingHoursSpecification — add the office opening hours.
};

/** What Google reads about the site, on the home page. */
export function JsonLd({ lang, faq }: { lang: string; faq: Dictionary["faq"] }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: site.name, url: SITE_URL, inLanguage: lang, publisher: { "@id": ORGANIZATION_ID } },
      {
        "@type": "FAQPage",
        inLanguage: lang,
        mainEntity: faq.items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };

  return <JsonLdScript data={data} />;
}
