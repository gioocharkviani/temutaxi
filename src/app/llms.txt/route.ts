// A short plain summary of the site for language-model tools. Facts only, built from the site config.

import { site } from "@/config/site";
import { locales } from "@/i18n/config";
import { SEO_PAGE_PATHS } from "@/lib/seo";
import { SITE_URL } from "@/components/StructuredData";

const PAGES: { path: string; name: string }[] = [
  { path: SEO_PAGE_PATHS.home, name: "Home" },
  { path: SEO_PAGE_PATHS.register, name: "Driver registration form" },
  { path: SEO_PAGE_PATHS.tariffs, name: "Tariffs and car requirements" },
  { path: SEO_PAGE_PATHS.tbilisi, name: "Taxi driver job in Tbilisi" },
  { path: SEO_PAGE_PATHS.batumi, name: "Yandex Go driver in Batumi" },
  { path: SEO_PAGE_PATHS.contact, name: "Contact" },
  { path: SEO_PAGE_PATHS.about, name: "About TemuTaxi" },
  { path: SEO_PAGE_PATHS.privacy, name: "Privacy policy" },
];

const LANGUAGE_NAMES = { ka: "Georgian", en: "English", ru: "Russian" } as const;

export function GET() {
  const body = `# ${site.name}

> ${site.name} (${site.company.name.en}, ID ${site.company.id}) is a Yandex partner park in Georgia. It registers taxi drivers for ${site.services.join(", ")} in Tbilisi, Batumi and across Georgia. It is not the official Yandex Go website.

## Facts

- Company: ${site.company.name.en} (${site.company.name.ka}), ID ${site.company.id}
- Office: ${site.company.address.en}
- Phone and WhatsApp: +995 ${site.phone.display}
- Email: ${site.email}
- Registration: online, in 5 steps (personal and contact details, driving licence, car, tariff, then a call from a manager)
- Tariffs: Economy, Comfort, Comfort+, Electro, Minivan, Business (the final decision is made by Yandex Go)
- Site languages: Georgian (default), English, Russian

${locales
  .map(
    (lang) => `## Pages in ${LANGUAGE_NAMES[lang]}

${PAGES.map((p) => `- [${p.name}](${SITE_URL}/${lang}${p.path})`).join("\n")}`,
  )
  .join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
