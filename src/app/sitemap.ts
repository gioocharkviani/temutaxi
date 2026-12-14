import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";
import { getPublicPrivacyPage, getPublicRatingSettings } from "@/lib/public-data";
import { CONTENT_UPDATED, getSeo, SEO_PAGE_PATHS } from "@/lib/seo";
import type { SeoPageKey } from "@/db/entities";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const seo = await getSeo();
  if (!seo.indexing) return [];

  const [rating, privacy] = await Promise.all([getPublicRatingSettings(), getPublicPrivacyPage(defaultLocale)]);
  const pages = (Object.keys(SEO_PAGE_PATHS) as SeoPageKey[]).filter(
    (page) =>
      !seo.hiddenPages.includes(page) && (page !== "rating" || rating?.enabled),
  );

  // The latest real change: the page's text in the code, or what the admin or the rating update last changed.
  const changedAt: Partial<Record<SeoPageKey, Date | null | undefined>> = {
    privacy: privacy.updatedAt,
    rating: rating?.lastSyncAt,
  };
  const lastModified = (page: SeoPageKey) => {
    const code = new Date(CONTENT_UPDATED[page]);
    const data = changedAt[page];
    return data && data > code ? data : code;
  };

  return pages.flatMap((page) => {
    const address = (lang: string) =>
      `${seo.siteUrl}/${lang}${SEO_PAGE_PATHS[page]}`;
    const languages = {
      ...Object.fromEntries(locales.map((l) => [l, address(l)])),
      "x-default": address(defaultLocale),
    };
    return locales.map((lang) => ({
      url: address(lang),
      lastModified: lastModified(page),
      alternates: { languages },
    }));
  });
}
