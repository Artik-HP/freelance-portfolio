"use client";
import NextLink from "next/link";
import { useParams } from "next/navigation";
import type { ComponentProps } from "react";
import { defaultLocale, isLocale, localizeHref, type Locale } from "@/i18n/config";

/** The language of the page being rendered, from the [lang] route segment. */
export function useLocale(): Locale {
  const params = useParams<{ lang?: string }>();
  return isLocale(params?.lang) ? params.lang : defaultLocale;
}

/**
 * Drop-in replacement for next/link used across the site: pages keep writing
 * href="/about", and the link points to /uk/about or /en/about on the
 * Ukrainian and English versions. Pass `locale` to link to a specific
 * language (the header switcher does).
 */
export default function Link({
  href,
  locale,
  ...props
}: ComponentProps<typeof NextLink> & { locale?: Locale }) {
  const current = useLocale();
  const target = typeof href === "string" ? localizeHref(href, locale ?? current) : href;
  return <NextLink href={target} {...props} />;
}
