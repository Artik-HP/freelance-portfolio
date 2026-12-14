import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteUrl } from "@/lib/site";
import { isLocale, localizeHref, locales, ogLocales, type Locale } from "@/i18n/config";

/** Every page is generated once per language. */
export function localeParams() {
  return locales.map((lang) => ({ lang }));
}

/** Reads and checks the [lang] segment of a page or layout. */
export async function getLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

/**
 * Metadata of one page in one language, with the links search engines need
 * to connect the three versions (hreflang alternates). `path` is the page
 * address without a language prefix, e.g. "/about".
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  meta: { title?: string; description?: string },
): Metadata {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = localizeHref(path, l);
  languages["x-default"] = localizeHref(path, "ru");
  return {
    ...meta,
    // Without SITE_URL there is no public origin to advertise (AGENTS.md:
    // never point search engines at localhost), so no alternates either.
    alternates: getSiteUrl() ? { canonical: localizeHref(path, locale), languages } : undefined,
    openGraph: { locale: ogLocales[locale], ...meta },
  };
}
