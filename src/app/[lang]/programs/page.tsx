import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import { CatalogBrowser, type CatalogItem } from "@/components/programs/catalog-browser";
import { displayName, ProgramCard, repoDescription } from "@/components/programs/program-card";
import { githubProfileUrl } from "@/content/github-catalog";
import { loadCatalog } from "@/lib/github/catalog";
import { formatDate, formatDateTime, formatNumber } from "@/lib/github/format";
import type { Catalog } from "@/lib/github/types";
import { programsCopy, type ProgramsCopy } from "@/content/pages/programs";
import { profileText } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";
import "../programs.css";

// Re-generated in the background at most every 10 minutes (keep in step with
// githubCatalogConfig.revalidateSeconds; this value has to be a literal).
// A GitHub webhook refreshes it sooner — see src/app/api/github/webhook.
export const revalidate = 600;

export async function generateMetadata({ params }: PageProps<"/[lang]/programs">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = programsCopy(locale).page;
  return pageMetadata(locale, "/programs", { title: t.metaTitle, description: t.metaDescription });
}

function Stats({ catalog, locale, copy }: { catalog: Catalog; locale: Locale; copy: ProgramsCopy }) {
  const { stats } = catalog;
  const recent = catalog.repos.slice(0, 3);
  const c = copy.count.stat;
  const cells: [number, string][] = [
    [stats.repositories, c.repositories(stats.repositories)],
    [stats.withReleases, c.withReleases(stats.withReleases)],
    [stats.releases, c.releases(stats.releases)],
    [stats.downloads, c.downloads(stats.downloads)],
    [stats.stars, c.stars(stats.stars)],
  ];
  return (
    <section className="programs-stats" aria-labelledby="programs-stats-heading">
      <h2 id="programs-stats-heading" className="sr-only">
        {copy.page.statsHeading}
      </h2>
      <dl className="programs-stats-grid">
        {cells.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{formatNumber(value, locale)}</dd>
          </div>
        ))}
      </dl>
      <div className="programs-recent">
        <h3>{copy.page.recent}</h3>
        <ol>
          {recent.map((repo) => (
            <li key={repo.name}>
              <Link href={`/programs/${encodeURIComponent(repo.name)}`}>{displayName(repo, locale)}</Link>
              <time dateTime={repo.updatedAt}>{formatDate(repo.updatedAt, locale)}</time>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default async function ProgramsPage({ params }: PageProps<"/[lang]/programs">) {
  const locale = await getLocale(params);
  const copy = programsCopy(locale);
  const t = copy.page;
  const { catalog } = await loadCatalog();

  const items: CatalogItem[] =
    catalog?.repos.map((repo) => ({
      name: repo.name,
      haystack: `${repo.name} ${displayName(repo, locale)} ${repoDescription(repo, locale) ?? ""} ${repo.description ?? ""} ${repo.topics.join(" ")}`.toLowerCase(),
      language: repo.language,
      platforms: repo.platforms,
      hasReleases: repo.releases.length > 0,
      status: repo.status,
      updatedAt: repo.updatedAt,
      stars: repo.stars,
      downloads: repo.totalDownloads,
      lastReleaseAt: repo.releases[0]?.publishedAt ?? null,
    })) ?? [];
  const cards = Object.fromEntries(catalog?.repos.map((repo) => [repo.name, <ProgramCard key={repo.name} repo={repo} locale={locale} copy={copy} />]) ?? []);

  return (
    <>
      <Header />
      <main data-page="programs" className="portfolio-page programs-page">
        <div className="portfolio-page-intro">
          <p className="portfolio-kicker">ARTIK-HP / GITHUB RELEASES</p>
          <h1>{t.title}</h1>
          <p className="programs-author">
            <strong>{t.author(profileText[locale].name)}</strong>
          </p>
          <p>
            {t.authorDetails} {t.autoUpdate}
          </p>
          {catalog && (
            <p className="programs-sync">
              {t.synced} <time dateTime={catalog.fetchedAt}>{formatDateTime(catalog.fetchedAt, locale)}</time>
            </p>
          )}
        </div>

        <div className="programs-body">
          {catalog ? (
            <>
              <Stats catalog={catalog} locale={locale} copy={copy} />
              <CatalogBrowser items={items} cards={cards} />
            </>
          ) : (
            <div className="programs-unavailable" role="status">
              <h2>{t.unavailableTitle}</h2>
              <p>{t.unavailableText}</p>
              <a className="button" href={githubProfileUrl} target="_blank" rel="noopener noreferrer">
                {t.openGithub} <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>

        <div className="portfolio-page-end">
          <Link className="button button-ghost" href="/projects">
            {t.descriptions}
          </Link>
          <a className="button button-ghost" href={githubProfileUrl} target="_blank" rel="noopener noreferrer">
            {t.profile} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
