// Search engine settings: edited in the admin panel, with the dictionaries as the starting text.

import "server-only";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getDb } from "@/db/data-source";
import {
  SiteSettingsEntity,
  type SeoPageKey,
  type SeoSettings,
  type SeoText,
} from "@/db/entities";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import {
  getDictionary,
  getPagesDictionary,
  getPrivacyDictionary,
  getRegisterDictionary,
  getTariffsDictionary,
} from "@/i18n/dictionaries";
import { DEFAULT_RATING_CONTENT } from "@/lib/rating/content";

export const SEO_TAG = "seo";

export const SEO_PAGE_PATHS: Record<SeoPageKey, string> = {
  home: "",
  tariffs: "/tariffs",
  register: "/register",
  rating: "/leaderboard",
  referral: "/referral",
  privacy: "/privacy",
  contact: "/contact",
  about: "/about",
  tbilisi: "/cities/tbilisi",
  batumi: "/cities/batumi",
};

/**
 * When each page's own text last changed in the code, for the sitemap's lastmod.
 * Update the date when you change a page's content. Pages edited in the admin panel also use the save date.
 */
export const CONTENT_UPDATED: Record<SeoPageKey, string> = {
  home: "2026-12-15",
  tariffs: "2026-12-15",
  register: "2026-12-15",
  rating: "2026-12-15",
  referral: "2026-12-15",
  privacy: "2026-12-15",
  contact: "2026-12-15",
  about: "2026-12-15",
  tbilisi: "2026-12-15",
  batumi: "2026-12-15",
};

const OG_LOCALES: Record<Locale, string> = {
  ka: "ka_GE",
  en: "en_US",
  ru: "ru_RU",
};

async function defaultTexts(
  lang: Locale,
): Promise<Record<SeoPageKey, SeoText>> {
  const [dict, tariffs, register, privacy, pages] = await Promise.all([
    getDictionary(lang),
    getTariffsDictionary(lang),
    getRegisterDictionary(lang),
    getPrivacyDictionary(lang),
    getPagesDictionary(lang),
  ]);
  return {
    home: dict.meta,
    tariffs: tariffs.meta,
    register: register.meta,
    rating: {
      title: dict.rating.metaTitle,
      description: dict.rating.metaDescription,
    },
    referral: {
      title: dict.referral.metaTitle,
      description: dict.referral.metaDescription,
    },
    privacy: privacy.meta,
    contact: pages.contact.meta,
    about: pages.about.meta,
    tbilisi: pages.cities.tbilisi.meta,
    batumi: pages.cities.batumi.meta,
  };
}

/** The visible H1 of each page: what a title or description left empty falls back to. */
async function pageHeading(lang: Locale, page: SeoPageKey): Promise<string> {
  const [dict, tariffs, register, privacy, pages] = await Promise.all([
    getDictionary(lang),
    getTariffsDictionary(lang),
    getRegisterDictionary(lang),
    getPrivacyDictionary(lang),
    getPagesDictionary(lang),
  ]);
  const headings: Record<SeoPageKey, string> = {
    home: `${dict.hero.title} ${dict.hero.titleAccent}`,
    tariffs: tariffs.title,
    register: register.title,
    rating: DEFAULT_RATING_CONTENT[lang].pageTitle,
    referral: dict.referral.title,
    privacy: privacy.title,
    contact: pages.contact.title,
    about: pages.about.title,
    tbilisi: pages.cities.tbilisi.title,
    batumi: pages.cities.batumi.title,
  };
  return headings[page];
}

async function defaultSeo(): Promise<SeoSettings> {
  const [ka, en, ru] = await Promise.all(locales.map(defaultTexts));
  const pages = Object.fromEntries(
    (Object.keys(SEO_PAGE_PATHS) as SeoPageKey[]).map((key) => [key, { ka: ka[key], en: en[key], ru: ru[key] }]),
  ) as SeoSettings["pages"];
  return {
    siteUrl: "https://temutaxi.ge",
    siteName: "TemuTaxi",
    ogImage: "",
    googleVerification: "",
    bingVerification: "",
    yandexVerification: "",
    indexing: true,
    hiddenPages: [],
    pages,
  };
}

/** Pages added after the settings were saved, and any language missing from them, start from the default texts. */
async function withNewPages(stored: SeoSettings): Promise<SeoSettings> {
  const defaults = await defaultSeo();
  const pages = Object.fromEntries(
    (Object.keys(SEO_PAGE_PATHS) as SeoPageKey[]).map((key) => [
      key,
      Object.fromEntries(locales.map((lang) => [lang, stored.pages?.[key]?.[lang] ?? defaults.pages[key][lang]])),
    ]),
  ) as SeoSettings["pages"];
  return { ...stored, pages };
}

export async function getSeo(): Promise<SeoSettings> {
  "use cache";
  cacheTag(SEO_TAG);
  cacheLife("site");

  try {
    const db = await getDb();
    const stored = await db
      .getRepository(SiteSettingsEntity)
      .findOneBy({ id: 1 });
    if (stored?.seo) return withNewPages(stored.seo);
  } catch (error) {
    console.error("SEO settings could not be read from the database", error);
  }
  return defaultSeo();
}

export async function saveSeo(seo: SeoSettings) {
  const db = await getDb();
  await db.getRepository(SiteSettingsEntity).update(1, { seo });
}

export async function siteMetadata(): Promise<Metadata> {
  const seo = await getSeo();
  return {
    metadataBase: new URL(seo.siteUrl),
    applicationName: seo.siteName,
    robots: seo.indexing
      ? { index: true, follow: true }
      : { index: false, follow: false },
    verification: {
      google: seo.googleVerification || undefined,
      yandex: seo.yandexVerification || undefined,
      other: seo.bingVerification
        ? { "msvalidate.01": seo.bingVerification }
        : undefined,
    },
  };
}

export async function pageMetadata(
  lang: Locale,
  page: SeoPageKey,
): Promise<Metadata> {
  const seo = await getSeo();
  // A field left empty in the admin panel shows the page heading, never an empty tag.
  const text = seo.pages[page][lang];
  const heading = text.title.trim() && text.description.trim() ? "" : await pageHeading(lang, page);
  const title = text.title.trim() || heading;
  const description = text.description.trim() || heading;
  const address = (l: Locale) => `/${l}${SEO_PAGE_PATHS[page]}`;
  const image = seo.ogImage || `/og-${lang}.png`;

  return {
    metadataBase: new URL(seo.siteUrl),
    title,
    description,
    alternates: {
      canonical: address(lang),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, address(l)])),
        "x-default": address(defaultLocale),
      },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: address(lang),
      siteName: seo.siteName,
      locale: OG_LOCALES[lang],
      alternateLocale: locales
        .filter((l) => l !== lang)
        .map((l) => OG_LOCALES[l]),
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots:
      seo.indexing && !seo.hiddenPages.includes(page)
        ? { index: true, follow: true }
        : { index: false, follow: true },
  };
}
