"use client";
import Link, { useLocale } from "@/components/locale-link";
import { programsCopy } from "@/content/pages/programs";
import { Header, Footer } from "@/components/header";

// Reached only when a page of the catalog has never been generated and GitHub
// cannot be reached right now; pages generated earlier keep being served.
export default function ProgramsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = programsCopy(useLocale()).page;
  return (
    <>
      <Header />
    <main data-page="programs" className="portfolio-page programs-page">
      <div className="programs-body programs-unavailable" role="alert">
        <h1>{t.unavailableTitle}</h1>
        <p>{t.errorText}</p>
        <p className="programs-unavailable-actions">
          <button type="button" className="button" onClick={reset}>
            {t.retry}
          </button>
          <Link className="button button-ghost" href="/projects">
            {t.descriptions}
          </Link>
        </p>
      </div>
    </main>
      <Footer />
    </>
  );
}
