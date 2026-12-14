import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE, locales, type Locale } from "./i18n/config";

function getLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  return saved && hasLocale(saved) ? saved : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasPrefix = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasPrefix) return;

  // Temporary (307) on purpose: the target depends on the visitor's saved language, so a browser or CDN
  // must not remember it. Without that cookie (search engines) it is always /ka.
  request.nextUrl.pathname = `/${getLocale(request)}${pathname}`;
  const response = NextResponse.redirect(request.nextUrl);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next|api|admin|fonts|favicon.ico|.*\\..*).*)"],
};
