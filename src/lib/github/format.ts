import { intlLocales, type Locale } from "@/i18n/config";

// Formatting for catalog numbers and dates in the site's languages (Russian by
// default). Dates are formatted in a fixed time zone so the server-rendered
// page and the browser agree.

const TIME_ZONE = "Europe/Kyiv";

const BYTE_UNITS: Record<Locale, [string, string, string, string]> = {
  ru: ["Б", "КБ", "МБ", "ГБ"],
  uk: ["Б", "КБ", "МБ", "ГБ"],
  en: ["B", "KB", "MB", "GB"],
};

export function formatBytes(bytes: number, locale: Locale = "ru"): string {
  const units = BYTE_UNITS[locale];
  if (bytes < 1024) return `${bytes} ${units[0]}`;
  let value = bytes / 1024;
  let unit = 1;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toLocaleString(intlLocales[locale], { maximumFractionDigits: value < 10 ? 1 : 0 })} ${units[unit]}`;
}

export function formatDate(iso: string, locale: Locale = "ru"): string {
  return new Date(iso).toLocaleDateString(intlLocales[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  });
}

export function formatDateTime(iso: string, locale: Locale = "ru"): string {
  return new Date(iso).toLocaleString(intlLocales[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
    timeZoneName: "short",
  });
}

export function formatNumber(value: number, locale: Locale = "ru"): string {
  return value.toLocaleString(intlLocales[locale]);
}

/**
 * Russian/Ukrainian plural: plural(5, ["релиз", "релиза", "релизов"]) → "релизов".
 * Ukrainian follows the same one/few/many rule. For English pass the
 * singular twice and the plural last: plural(5, ["release", "release", "releases"]).
 */
export function plural(n: number, forms: [string, string, string], locale: Locale = "ru"): string {
  if (locale === "en") return n === 1 ? forms[0] : forms[2];
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}
