"use client";
import { useLocale } from "@/components/locale-link";
import { programsCopy } from "@/content/pages/programs";

// Shown while a page of the catalog is generated on demand (a repository that
// appeared after the build, or the first request after a cache refresh).
export default function Loading() {
  const t = programsCopy(useLocale()).page;
  return (
    <main data-page="programs" className="portfolio-page programs-page" aria-busy="true">
      <div className="programs-body programs-loading" role="status">
        <span className="programs-spinner" aria-hidden="true" />
        <p>{t.loading}</p>
        <div className="programs-skeleton" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
    </main>
  );
}
