import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Icon } from "../Icon";

/** The cities we register drivers in, with links to their pages. */
export function WhereWeWork({ t, lang }: { t: Dictionary["whereWeWork"]; lang: Locale }) {
  const cities = [
    { href: `/${lang}/cities/tbilisi`, label: t.tbilisi },
    { href: `/${lang}/cities/batumi`, label: t.batumi },
  ];
  return (
    <section id="cities" aria-labelledby="cities-title" className="scroll-mt-20 bg-surface-2">
      <div className="mx-auto grid max-w-site gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-8 lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            {t.label}
          </p>
          <h2 id="cities-title" className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-ink-2">{t.text}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {cities.map((city) => (
            <li key={city.href}>
              <Link
                href={city.href}
                className="flex h-full items-center justify-between gap-4 rounded-[20px] border border-line bg-surface p-5 font-semibold transition hover:border-ink-2"
              >
                <span className="flex items-center gap-3">
                  <Icon name="mapPin" className="size-5 shrink-0" />
                  {city.label}
                </span>
                <Icon name="arrowUpRight" className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
