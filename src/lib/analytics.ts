// Conversion events for Google Analytics 4. Without a measurement ID the events only go to window.dataLayer,
// so nothing is sent anywhere and no cookie is set.

// TODO(owner): measurement ID — set NEXT_PUBLIC_GA_ID (G-XXXXXXXXXX) in .env.production and rebuild.
// Before turning it on, update the privacy policy: it currently says the site uses no analytics cookies.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

export type ConversionEvent = "generate_lead" | "click_call" | "click_whatsapp";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

const CITY_SLUGS = ["tbilisi", "batumi"] as const;

/** The city the visitor is looking at: a city page, or ?city= on the registration form. */
export function currentCity(): string | undefined {
  const fromPath = window.location.pathname.match(/\/cities\/([a-z-]+)/)?.[1];
  const fromQuery = new URLSearchParams(window.location.search).get("city") ?? undefined;
  const city = fromPath ?? fromQuery;
  return city && (CITY_SLUGS as readonly string[]).includes(city) ? city : undefined;
}

export function track(event: ConversionEvent, extra: { city?: string } = {}) {
  const city = extra.city || currentCity();
  const params: Record<string, string> = {
    locale: document.documentElement.lang,
    page_path: window.location.pathname,
    ...(city ? { city } : {}),
  };
  const w = window as unknown as { gtag?: Gtag; dataLayer?: unknown[] };
  if (w.gtag) w.gtag("event", event, params);
  else (w.dataLayer ??= []).push({ event, ...params });
}
