import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer } from "@/components/header";
import { CatalogBrowser, type CatalogItem } from "@/components/programs/catalog-browser";
import { displayName, ProgramCard, repoDescription } from "@/components/programs/program-card";
import { githubProfileUrl } from "@/content/github-catalog";
import { loadCatalog } from "@/lib/github/catalog";
import { formatDate, formatDateTime, formatNumber, plural } from "@/lib/github/format";
import type { Catalog } from "@/lib/github/types";
import "../programs.css";

// Re-generated in the background at most every 10 minutes (keep in step with
// githubCatalogConfig.revalidateSeconds; this value has to be a literal).
// A GitHub webhook refreshes it sooner — see src/app/api/github/webhook.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Программы и проекты",
  description:
    "Каталог программ и проектов Artem (Artik-HP), который собирается из GitHub автоматически: актуальные версии, история релизов, установочные файлы для Windows и Android.",
};

function Stats({ catalog }: { catalog: Catalog }) {
  const { stats } = catalog;
  const recent = catalog.repos.slice(0, 3);
  const cells: [number, string][] = [
    [stats.repositories, plural(stats.repositories, ["репозиторий", "репозитория", "репозиториев"])],
    [stats.withReleases, plural(stats.withReleases, ["проект с релизами", "проекта с релизами", "проектов с релизами"])],
    [stats.releases, plural(stats.releases, ["опубликованный релиз", "опубликованных релиза", "опубликованных релизов"])],
    [stats.downloads, plural(stats.downloads, ["скачивание программ", "скачивания программ", "скачиваний программ"])],
    [stats.stars, plural(stats.stars, ["звезда GitHub", "звезды GitHub", "звёзд GitHub"])],
  ];
  return (
    <section className="programs-stats" aria-labelledby="programs-stats-heading">
      <h2 id="programs-stats-heading" className="sr-only">
        Статистика проектов
      </h2>
      <dl className="programs-stats-grid">
        {cells.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{formatNumber(value)}</dd>
          </div>
        ))}
      </dl>
      <div className="programs-recent">
        <h3>Последние обновления</h3>
        <ol>
          {recent.map((repo) => (
            <li key={repo.name}>
              <Link href={`/programs/${encodeURIComponent(repo.name)}`}>{displayName(repo)}</Link>
              <time dateTime={repo.updatedAt}>{formatDate(repo.updatedAt)}</time>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default async function ProgramsPage() {
  const { catalog } = await loadCatalog();

  const items: CatalogItem[] =
    catalog?.repos.map((repo) => ({
      name: repo.name,
      haystack: `${repo.name} ${displayName(repo)} ${repoDescription(repo) ?? ""} ${repo.description ?? ""} ${repo.topics.join(" ")}`.toLowerCase(),
      language: repo.language,
      platforms: repo.platforms,
      hasReleases: repo.releases.length > 0,
      status: repo.status,
      updatedAt: repo.updatedAt,
      stars: repo.stars,
      downloads: repo.totalDownloads,
      lastReleaseAt: repo.releases[0]?.publishedAt ?? null,
    })) ?? [];
  const cards = Object.fromEntries(catalog?.repos.map((repo) => [repo.name, <ProgramCard key={repo.name} repo={repo} />]) ?? []);

  return (
    <>
      <Header />
      <main data-page="programs" className="portfolio-page programs-page">
        <div className="portfolio-page-intro">
          <p className="portfolio-kicker">ARTIK-HP / GITHUB RELEASES</p>
          <h1>Программы и проекты</h1>
          <p>
            Все публичные репозитории с GitHub — с актуальными версиями, историей изменений и установочными файлами.
            Каталог обновляется сам: новый релиз появляется здесь без правок сайта.
          </p>
          {catalog && (
            <p className="programs-sync">
              Данные GitHub синхронизированы <time dateTime={catalog.fetchedAt}>{formatDateTime(catalog.fetchedAt)}</time>
            </p>
          )}
        </div>

        <div className="programs-body">
          {catalog ? (
            <>
              <Stats catalog={catalog} />
              <CatalogBrowser items={items} cards={cards} />
            </>
          ) : (
            <div className="programs-unavailable" role="status">
              <h2>Каталог временно недоступен</h2>
              <p>
                Не удалось получить данные от GitHub. Страница обновится автоматически при следующей синхронизации, а пока
                все проекты можно открыть прямо на GitHub.
              </p>
              <a className="button" href={githubProfileUrl} target="_blank" rel="noopener noreferrer">
                Открыть GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>

        <div className="portfolio-page-end">
          <Link className="button button-ghost" href="/projects">
            Описания проектов
          </Link>
          <a className="button button-ghost" href={githubProfileUrl} target="_blank" rel="noopener noreferrer">
            Профиль на GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
