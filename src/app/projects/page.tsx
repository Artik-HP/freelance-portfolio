import type { Metadata } from "next";
import Link from "next/link";
import { Header, Footer } from "@/components/header";
import { PortfolioProjectCard } from "@/components/portfolio-project";
import { githubRepositoriesUrl, portfolioProjects, projectGroups } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Проекты и загрузки",
  description: "Приложения для Windows и Android, Telegram-боты и веб-проекты Artem (Artik-HP). Возможности, технологии, демо и установочные файлы.",
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main data-page="projects" className="portfolio-page">
        <div className="portfolio-page-intro">
          <p className="portfolio-kicker">ARTIK-HP / ПОРТФОЛИО</p>
          <h1>Проекты и загрузки</h1>
          <p>Что решает каждый проект, как он сделан и где его попробовать.</p>
          <nav className="portfolio-jump" aria-label="Категории проектов">
            {projectGroups.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        </div>
        {projectGroups.map(({ id, label }) => (
          <section id={id} key={id} className="portfolio-project-group" aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{label}</h2>
            <div className="portfolio-project-grid">
              {portfolioProjects.filter((project) => project.group === id).map((project) => (
                <PortfolioProjectCard key={project.slug} project={project} />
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
