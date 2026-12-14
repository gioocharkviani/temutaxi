import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { site } from "@/config/site";
import { Icon } from "./Icon";

const button = "flex h-12 min-w-0 items-center justify-center gap-1.5 rounded-xl px-2 text-sm font-semibold transition active:scale-[0.98]";

/**
 * Register, call and WhatsApp, always at hand on phones. It is part of the first HTML and fixed to the bottom,
 * so it never moves the page; the body reserves its height (see the layout) so it never covers content.
 */
export function MobileActionBar({ lang, t }: { lang: Locale; t: Dictionary["actionBar"] }) {
  return (
    <nav
      aria-label={t.label}
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-site grid-cols-3 items-center gap-2 px-3">
        <Link href={`/${lang}/register`} className={`${button} bg-brand text-ink`}>
          <Icon name="arrowUpRight" className="size-4 shrink-0" />
          <span className="truncate">{t.register}</span>
        </Link>
        <a href={site.phone.href} aria-label={t.callLabel} className={`${button} bg-surface-2 text-ink`}>
          <Icon name="phone" className="size-4 shrink-0" />
          <span className="truncate">{t.call}</span>
        </a>
        <a href={site.whatsapp.href} target="_blank" rel="noopener" aria-label={t.whatsappLabel} className={`${button} bg-ink text-surface`}>
          <Icon name="message" className="size-4 shrink-0" />
          <span className="truncate">{t.whatsapp}</span>
        </a>
      </div>
    </nav>
  );
}
