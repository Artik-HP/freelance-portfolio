// Site languages. Russian is the default and lives at the root without a
// prefix (/projects); Ukrainian and English get a prefix (/uk/projects,
// /en/projects). Internally every page sits under src/app/[lang]: the proxy
// (src/proxy.ts) rewrites unprefixed URLs to /ru/… so the address bar never
// shows /ru.
//
// The URL segment is the ISO 639-1 language code ("uk", not "ua" — UA is the
// country code). The switcher in the header still shows "UA", which is what
// visitors expect to see.

export const locales = ["ru", "uk", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ru";

/** Order and labels of the header switcher: "Язык: UA · RU · ENG". */
export const switcherLocales: readonly Locale[] = ["uk", "ru", "en"];
export const localeLabels: Record<Locale, string> = { uk: "UA", ru: "RU", en: "ENG" };
/** Full language names, used as accessible names of the switcher buttons. */
export const localeNames: Record<Locale, string> = {
  uk: "Українська",
  ru: "Русский",
  en: "English",
};
/** Open Graph locale for metadata. */
export const ogLocales: Record<Locale, string> = { ru: "ru_RU", uk: "uk_UA", en: "en_US" };
/** BCP 47 tag for Intl (dates, numbers, plural rules). */
export const intlLocales: Record<Locale, string> = { ru: "ru-RU", uk: "uk-UA", en: "en-US" };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/**
 * Splits a browser pathname into its language and the path without the
 * language prefix: "/uk/projects" → { locale: "uk", path: "/projects" },
 * "/projects" → { locale: "ru", path: "/projects" }.
 * `prefixed` tells whether the language was written in the URL.
 */
export function splitLocale(pathname: string): { locale: Locale; path: string; prefixed: boolean } {
  const segment = pathname.split("/")[1];
  if (isLocale(segment)) {
    const rest = pathname.slice(segment.length + 1);
    return { locale: segment, path: rest === "" ? "/" : rest, prefixed: true };
  }
  return { locale: defaultLocale, path: pathname || "/", prefixed: false };
}

/**
 * Static files served from /public. An explicit list rather than "anything
 * with a dot": repository names in /programs/<repo> may contain dots. The
 * proxy matcher (src/proxy.ts) lists the same extensions.
 */
export const FILE_EXTENSION = /\.(?:ico|svg|png|jpe?g|webp|avif|gif|pdf|mp4|webm|txt|xml|json|webmanifest|md|zip)$/i;

/**
 * Turns a site-internal href into the address for the given language:
 * localizeHref("/about", "en") → "/en/about", localizeHref("/about", "ru") → "/about".
 * Used by the site-wide <Link> wrapper (src/components/locale-link.tsx), so
 * pages keep writing plain "/about" and every language gets the right URL.
 */
export function localizeHref(href: string, locale: Locale): string {
  // Russian lives at the root, and only site paths get a prefix: external
  // links, "#section", "?query", API routes and files (/portfolio/x.webp,
  // /resume.pdf) stay as they are.
  if (locale === defaultLocale || !href.startsWith("/") || href.startsWith("//")) return href;
  const pathEnd = href.search(/[?#]/);
  const path = pathEnd === -1 ? href : href.slice(0, pathEnd);
  const rest = pathEnd === -1 ? "" : href.slice(pathEnd);
  if (path === "/api" || path.startsWith("/api/") || FILE_EXTENSION.test(path)) return href;
  // Already localized ("/en/about") — leave it, whichever language it names.
  if (splitLocale(path).prefixed) return href;
  return "/" + locale + (path === "/" ? "" : path) + rest;
}
