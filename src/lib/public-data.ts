// What the public pages read from the database, cached so the pages can be served as static HTML.
// The admin panel reads the database directly; its saves refresh these caches by tag.

import "server-only";
import { cacheLife, cacheTag, revalidateTag } from "next/cache";
import type { Locale } from "@/i18n/config";
import { carClasses, type CarClass } from "@/data/car-classes";
import { getCars } from "./cars";
import { getPrivacyPage } from "./privacy";
import { getActivePromotions } from "./promotions";
import { getPublicTop, getRatingSettings, hasStoredPhones } from "./rating/service";

export const PUBLIC_TAGS = {
  promotions: "promotions",
  rating: "rating",
  cars: "cars",
  privacy: "privacy",
} as const;

export async function getPublicPromotions(lang: Locale) {
  "use cache";
  cacheTag(PUBLIC_TAGS.promotions);
  cacheLife("site");
  return getActivePromotions(lang);
}

/** The rating settings, or null when the database is unavailable. */
export async function getPublicRatingSettings() {
  "use cache";
  cacheTag(PUBLIC_TAGS.rating);
  cacheLife("site");
  return getRatingSettings().catch((error) => {
    console.error("Rating unavailable", error);
    return null;
  });
}

/**
 * The time the cached rating was rendered. The page is static, so whether a fixed period has ended is decided
 * with this time, never with each visitor's clock; it moves on whenever the rating is refreshed.
 */
export async function getRatingRenderTime() {
  "use cache";
  cacheTag(PUBLIC_TAGS.rating);
  cacheLife("site");
  return Date.now();
}

/** The top drivers of the current period, or null when they cannot be read. */
export async function getPublicLeaders(count: number) {
  "use cache";
  cacheTag(PUBLIC_TAGS.rating);
  cacheLife("site");
  const settings = await getPublicRatingSettings();
  if (!settings?.enabled) return null;
  return getPublicTop(settings, count).catch((error) => {
    console.error("Rating could not be read", error);
    return null;
  });
}

export async function getPublicPhoneSearch() {
  "use cache";
  cacheTag(PUBLIC_TAGS.rating);
  cacheLife("site");
  return hasStoredPhones().catch(() => false);
}

/** The whole car list: served to the browser from /api/cars, never inside a page. */
export async function getPublicCars() {
  "use cache";
  cacheTag(PUBLIC_TAGS.cars);
  cacheLife("site");
  return getCars();
}

/** How many models each tariff accepts, so a page can show the counts without the list itself. */
export async function getPublicCarCounts(): Promise<Record<CarClass, number>> {
  "use cache";
  cacheTag(PUBLIC_TAGS.cars);
  cacheLife("site");
  const cars = await getPublicCars();
  return Object.fromEntries(carClasses.map((c) => [c, cars.filter((m) => typeof m.years[c] === "number").length])) as Record<CarClass, number>;
}

export async function getPublicPrivacyPage(lang: Locale) {
  "use cache";
  cacheTag(PUBLIC_TAGS.privacy);
  cacheLife("site");
  return getPrivacyPage(lang);
}

/**
 * For background jobs, which run outside a request: marks the cache as stale so the next visit gets new data.
 * If it cannot run there, the cache still expires on its own within five minutes.
 */
export function refreshPublicData(tag: (typeof PUBLIC_TAGS)[keyof typeof PUBLIC_TAGS]) {
  try {
    revalidateTag(tag, "max");
  } catch (error) {
    console.error(`Could not refresh the "${tag}" cache; it expires on its own`, error);
  }
}
