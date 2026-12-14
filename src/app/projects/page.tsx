import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer } from "@/components/header";
import { PortfolioProjectCard } from "@/components/portfolio-project";
import { githubRepositoriesUrl, portfolioProjects, projectGroups } from "@/content/portfolio";
import { loadCatalog } from "@/lib/github/catalog";
import { formatDateTime } from "@/lib/github/format";
import { projectReleases } from "@/lib/github/project-release";
import "../programs.css";

// Versions, downloads and changelogs come from GitHub releases and refresh with
// the catalog — publishing a release is enough, no edit of this page.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Проекты и загрузки",
  description: "Приложения для Windows и Android, Telegram-боты и веб-проекты Artem (Artik-HP). Возможности, технологии, демо и установочные файлы.",
};

export default async function ProjectsPage() {
  const { catalog } = await loadCatalog();
  const releases = projectReleases(catalog);
  return (
    <>
      <Header />
      <main data-page="projects" className="portfolio-page">
        <div className="portfolio-page-intro">
          <p className="portfolio-kicker">ARTIK-HP / ПОРТФОЛИО</p>
          <h1>Проекты и загрузки</h1>
          <p>Что решает каждый проект, как он сделан и где его попробовать.</p>
          <p className="portfolio-service-actions">
            Свежие версии и все релизы с GitHub —{" "}
            <Link className="portfolio-text-link" href="/programs">в каталоге программ</Link>
          </p>
          {catalog && (
            <p className="programs-sync">
              Версии и загрузки синхронизированы с GitHub{" "}
              <time dateTime={catalog.fetchedAt}>{formatDateTime(catalog.fetchedAt)}</time>
            </p>
          )}
          <nav className="portfolio-jump" aria-label="Категории проектов">
            {projectGroups.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </div>
        {projectGroups.map(({ id, label }) => (
          <section id={id} key={id} className="portfolio-project-group" aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{label}</h2>
            <div className="portfolio-project-grid">
              {portfolioProjects.filter((project) => project.group === id).map((project) => (
                <PortfolioProjectCard key={project.slug} project={project} release={project.repo ? releases.get(project.repo.toLowerCase()) : null} />
              ))}
            </div>
          </section>
        ))}
        <div className="portfolio-page-end">
          <Link className="button" href="/resume">Посмотреть резюме</Link>
          <Link className="button button-ghost" href="/contact">Связаться</Link>
          <a className="button button-ghost" href={githubRepositoriesUrl} target="_blank" rel="noopener noreferrer">
            Все проекты на GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
