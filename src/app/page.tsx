import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Contact from "@/components/contact";
import OrderButton from "@/components/order-button";
import { PortfolioProjectCard } from "@/components/portfolio-project";
import { capabilities, featuredProjects, githubRepositoriesUrl } from "@/content/portfolio";
import { profile } from "@/content/profile";
import { loadCatalog } from "@/lib/github/catalog";
import { projectReleases } from "@/lib/github/project-release";
import "./programs.css";

// Featured cards show each project's latest GitHub release; same refresh
// period as the catalog (src/content/github-catalog.ts).
export const revalidate = 600;

export default async function Home() {
  const releases = projectReleases((await loadCatalog()).catalog);
  return (
    <>
      <Header />
      <main data-page="home" className="portfolio-page">
        <section className="portfolio-hero">
          <div className="portfolio-hero-copy">
            <p className="portfolio-kicker">ARTEM / ARTIK-HP</p>
            <h1><em>Приложения,</em> боты и сайты.</h1>
            <p className="portfolio-intro">
              Делаю инструменты для складского учёта, работы с Excel и мониторинга.
              Собираю приложения для Windows и Android, интегрирую Telegram и AI.
            </p>
            <div className="portfolio-hero-actions">
              <Link className="button" href="/projects">Проекты и загрузки <span aria-hidden="true">↗</span></Link>
              <Link className="button button-ghost" href="/resume">Резюме</Link>
              <a className="portfolio-text-link" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero-cta portfolio-service-actions">
              <OrderButton source="hero" className="text-button">Заказать разработку</OrderButton>
              <Link href="/demo">Посмотреть демонстрацию</Link>
              <Link href="/estimate">Рассчитать стоимость</Link>
            </div>
          </div>
          <figure className="portfolio-hero-preview">
            <div className="portfolio-preview-bar">
              <span className="portfolio-preview-mark" aria-hidden="true" />
              <span>StoreFlow Business Manager</span>
              <span className="portfolio-preview-os">WINDOWS</span>
            </div>
            <Image
              src="/portfolio/storeflow.webp"
              alt="Окно сверки остатков в StoreFlow на тестовых данных"
              width={1440}
              height={787}
              sizes="(max-width: 900px) 90vw, 540px"
              priority
            />
            <figcaption>
              <span>Локальный учёт · Excel · SQLite</span>
              <Link href="/projects#storeflow">О проекте <span aria-hidden="true">↗</span></Link>
            </figcaption>
          </figure>
        </section>
        <section className="portfolio-section" id="projects" aria-labelledby="home-projects-heading">
          <div className="portfolio-section-head">
            <h2 id="home-projects-heading">Избранные проекты</h2>
            <div className="portfolio-section-links">
              <Link className="portfolio-text-link" href="/projects">Все проекты <span aria-hidden="true">↗</span></Link>
              <a className="portfolio-text-link" href={githubRepositoriesUrl} target="_blank" rel="noopener noreferrer">
                Все проекты на GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="portfolio-featured-grid">
            {featuredProjects.map((project) => <PortfolioProjectCard key={project.slug} project={project} release={project.repo ? releases.get(project.repo.toLowerCase()) : null} compact />)}
          </div>
        </section>
        <section className="portfolio-section" id="skills" aria-labelledby="home-skills-heading">
          <div className="portfolio-section-head">
            <h2 id="home-skills-heading">С чем я работаю</h2>
            <Link className="portfolio-text-link" href="/skills">Навыки подробнее <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="portfolio-capabilities">
            {capabilities.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <Link href={`/projects#${item.project}`}>{item.example} <span aria-hidden="true">↗</span></Link>
              </div>
            ))}
          </div>
        </section>
        <section className="portfolio-handoff">
          <div>
            <h2>Обо мне</h2>
            <p>{profile.about}</p>
          </div>
          <div className="portfolio-hero-actions">
            <Link className="button button-ghost" href="/about">Профиль</Link>
            <Link className="button button-ghost" href="/resume">Резюме для печати</Link>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
