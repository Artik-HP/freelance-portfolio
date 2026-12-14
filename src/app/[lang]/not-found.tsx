"use client";
import Link, { useLocale } from "@/components/locale-link";
import { ui } from "@/content/i18n/ui";

// A client component: not-found.tsx gets no params, and the language comes
// from the [lang] segment of the URL that was not found.
export default function NotFound() {
  const t = ui[useLocale()].notFound;
  return (
    <main data-page="not-found" className="section case">
      <title>{t.title}</title>
      <p className="error-code">404</p>
      <h1>{t.title}</h1>
      <p className="lead">{t.lead}</p>
      <Link className="button" href="/">
        {t.home}
      </Link>
    </main>
  );
}
