import type { MetadataRoute } from "next";
import { locales, localizeHref } from "@/i18n/config";
import { getSiteUrl } from "@/lib/site";

// Public pages, each listed once per language with its translations as
// alternates. The pages merged in v2 (/stack, /tools → /skills; /experience,
// /now → /about; /contact, /estimate → /order) only redirect now, so they are
// not here. Account pages (/login, /register, /profile) are not worth indexing.
const PAGES = [
  "/",
  "/projects",
  "/programs",
  "/about",
  "/services",
  "/process",
  "/skills",
  "/automation",
  "/ai-lab",
  "/playground",
  "/code",
  "/shop",
  "/resume",
  "/order",
  "/demo",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();
  if (!origin) return [];
  return PAGES.flatMap((path) => {
    const languages = Object.fromEntries(locales.map((l) => [l, origin + localizeHref(path, l)]));
    return locales.map((locale) => ({ url: origin + localizeHref(path, locale), alternates: { languages } }));
  });
}
