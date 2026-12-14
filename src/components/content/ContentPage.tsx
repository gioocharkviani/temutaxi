// Building blocks of the text pages (contact, about, cities) and of the text below the registration form.

import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { PageSection, PagesDictionary } from "@/i18n/dictionaries/pages-en";
import { Footer } from "../Footer";
import { Icon } from "../Icon";
import { SiteHeader } from "../SiteHeader";
import { Breadcrumbs } from "../StructuredData";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Text with [label](/path) links. Site paths get the page's language; other sites open in a new tab. */
export function RichText({ text, lang }: { text: string; lang: Locale }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    parts.push(text.slice(last, match.index));
    const className = "font-semibold underline decoration-brand decoration-2 underline-offset-4 transition hover:text-ink";
    parts.push(
      href.startsWith("/") ? (
        <Link key={match.index} href={`/${lang}${href}`} className={className}>
          {label}
        </Link>
      ) : (
        <a key={match.index} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={className}>
          {label}
        </a>
      ),
    );
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Skip link, header, breadcrumbs (JSON-LD) and footer around a page. */
export function PageShell({ lang, dict, name, path, children }: { lang: Locale; dict: Dictionary; name: string; path: string; children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {dict.nav.skip}
      </a>
      <Breadcrumbs lang={lang} homeName={dict.nav.home} name={name} path={path} />
      <SiteHeader lang={lang} nav={dict.nav} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer lang={lang} t={dict.footer} nav={dict.nav} apps={dict.apps} />
    </>
  );
}

/** Register, call and WhatsApp: the three ways to apply. */
export function ActionButtons({ lang, cta, registerHref = "/register", dark = false }: { lang: Locale; cta: PagesDictionary["cta"]; registerHref?: string; dark?: boolean }) {
  const secondary = dark
    ? "border-dark-3 text-surface hover:border-on-dark-muted"
    : "border-line bg-surface text-ink hover:border-ink-2";
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href={`/${lang}${registerHref}`}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-brand px-6 font-semibold text-ink transition hover:bg-brand-hover"
      >
        {cta.register}
        <Icon name="arrowRight" className="size-4" />
      </Link>
      <a href={site.phone.href} className={`inline-flex h-12 items-center justify-center gap-2 rounded-2xl border px-5 font-semibold transition ${secondary}`}>
        <Icon name="phone" className="size-4" />
        {cta.call}
      </a>
      <a
        href={site.whatsapp.href}
        target="_blank"
        rel="noopener"
        className={`inline-flex h-12 items-center justify-center gap-2 rounded-2xl border px-5 font-semibold transition ${secondary}`}
      >
        <Icon name="message" className="size-4" />
        {cta.whatsapp}
      </a>
    </div>
  );
}

/** The page's H1, intro and the apply buttons, all above the fold. */
export function PageHero({
  lang,
  label,
  title,
  lead,
  cta,
  registerHref,
}: {
  lang: Locale;
  label: string;
  title: string;
  lead: string;
  cta: PagesDictionary["cta"];
  registerHref?: string;
}) {
  return (
    <div className="mx-auto max-w-site px-4 pt-10 sm:px-6 lg:px-8 lg:pt-16">
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
        {label}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-2">
        <RichText text={lead} lang={lang} />
      </p>
      <div className="mt-8">
        <ActionButtons lang={lang} cta={cta} registerHref={registerHref} />
      </div>
    </div>
  );
}

/** Headed text sections; a section with no text yet is left out. */
export function Sections({ sections, lang }: { sections: PageSection[]; lang: Locale }) {
  const filled = sections.filter((s) => s.body.length > 0 || (s.list?.length ?? 0) > 0);
  if (filled.length === 0) return null;
  return (
    <div className="max-w-3xl space-y-12">
      {filled.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
          <h2 id={`${section.id}-title`} className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            {section.title}
          </h2>
          {section.body.map((paragraph, i) => (
            <p key={i} className="mt-4 leading-relaxed text-ink-2">
              <RichText text={paragraph} lang={lang} />
            </p>
          ))}
          {section.list && section.ordered && (
            <ol className="mt-5 space-y-4">
              {section.list.map((item, i) => (
                <li key={i} className="flex gap-4 leading-relaxed text-ink-2">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-bold text-ink">{i + 1}</span>
                  <span className="pt-1">
                    <RichText text={item} lang={lang} />
                  </span>
                </li>
              ))}
            </ol>
          )}
          {section.list && !section.ordered && (
            <ul className="mt-4 space-y-2.5">
              {section.list.map((item, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-ink-2">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-ink" />
                  <span>
                    <RichText text={item} lang={lang} />
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

/** Company, office, phone, WhatsApp and email, with the apply buttons. */
export function ContactBlock({ lang, t, cta, registerHref }: { lang: Locale; t: PagesDictionary["contactBlock"]; cta: PagesDictionary["cta"]; registerHref?: string }) {
  const rows = [
    { icon: "briefcase", label: t.company, value: `${site.company.name[lang]}, ${t.companyId} ${site.company.id}` },
    { icon: "mapPin", label: t.address, value: site.company.address[lang] },
    { icon: "phone", label: t.phone, value: `+995 ${site.phone.display}`, href: site.phone.href },
    { icon: "message", label: t.whatsapp, value: `+995 ${site.whatsapp.display}`, href: site.whatsapp.href, external: true },
    { icon: "mail", label: t.email, value: site.email, href: `mailto:${site.email}` },
  ] as const;
  return (
    <section aria-labelledby="contact-block-title" className="rounded-[28px] bg-dark p-6 text-surface sm:p-8 lg:p-10">
      <h2 id="contact-block-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
        {t.title}
      </h2>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label} className="flex gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-dark-2 text-brand">
              <Icon name={row.icon} className="size-5" />
            </span>
            <div className="min-w-0">
              <dt className="text-sm text-on-dark-muted">{row.label}</dt>
              <dd className="mt-0.5 break-words font-semibold">
                {"href" in row ? (
                  <a
                    href={row.href}
                    target={"external" in row ? "_blank" : undefined}
                    rel={"external" in row ? "noopener" : undefined}
                    className="transition hover:text-brand"
                  >
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>
      <div className="mt-8">
        <ActionButtons lang={lang} cta={cta} registerHref={registerHref} dark />
      </div>
    </section>
  );
}
