import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import { PortfolioProjectCard } from "@/components/portfolio-project";
import { getPortfolioProjects, githubRepositoriesUrl, projectGroups } from "@/content/portfolio";
import { homeCopy } from "@/content/pages/home";
import { loadCatalog } from "@/lib/github/catalog";
import { formatDateTime } from "@/lib/github/format";
import { projectReleases } from "@/lib/github/project-release";
import { getLocale, pageMetadata } from "@/i18n/server";
import "../programs.css";

// Versions, downloads and changelogs come from GitHub releases and refresh with
// the catalog — publishing a release is enough, no edit of this page.
export const revalidate = 600;

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = homeCopy[locale].projects;
  return pageMetadata(locale, "/projects", { title: t.metaTitle, description: t.metaDescription });
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const locale = await getLocale(params);
  const t = homeCopy[locale].projects;
  const { catalog } = await loadCatalog();
  const releases = projectReleases(catalog, locale);
  const groups = projectGroups[locale];
  const projects = getPortfolioProjects(locale);
  return (
    <>
      <Header />
      <main data-page="projects" className="portfolio-page">
        <div className="portfolio-page-intro">
          <p className="portfolio-kicker">{t.kicker}</p>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
          <p className="portfolio-service-actions">
            {t.fresh}{" "}
            <Link className="portfolio-text-link" href="/programs">{t.freshLink}</Link>
          </p>
          {catalog && (
            <p className="programs-sync">
              {t.synced}{" "}
              <time dateTime={catalog.fetchedAt}>{formatDateTime(catalog.fetchedAt, locale)}</time>
            </p>
          )}
          <nav className="portfolio-jump" aria-label={t.categories}>
            {groups.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </div>
        {groups.map(({ id, label }) => (
          <section id={id} key={id} className="portfolio-project-group" aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{label}</h2>
            <div className="portfolio-project-grid">
              {projects.filter((project) => project.group === id).map((project) => (
                <PortfolioProjectCard
                  key={project.slug}
                  locale={locale}
                  project={project}
                  release={project.repo ? releases.get(project.repo.toLowerCase()) : null}
                />
              ))}
            </div>
          </section>
        ))}
        <div className="portfolio-page-end">
          <Link className="button" href="/resume">{t.resume}</Link>
          <Link className="button button-ghost" href="/order">{t.order}</Link>
          <a className="button button-ghost" href={githubRepositoriesUrl} target="_blank" rel="noopener noreferrer">
            {t.allOnGithub} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
