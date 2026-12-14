import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import Contact from "@/components/contact";
import OrderButton from "@/components/order-button";
import { PortfolioProjectCard } from "@/components/portfolio-project";
import { capabilities, getFeaturedProjects, githubRepositoriesUrl } from "@/content/portfolio";
import { profile, profileText } from "@/content/profile";
import { homeCopy } from "@/content/pages/home";
import { ui } from "@/content/i18n/ui";
import { loadCatalog } from "@/lib/github/catalog";
import { projectReleases } from "@/lib/github/project-release";
import { getLocale, pageMetadata } from "@/i18n/server";
import "./programs.css";

// Featured cards show each project's latest GitHub release; same refresh
// period as the catalog (src/content/github-catalog.ts).
export const revalidate = 600;

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "/", { description: ui[locale].meta.description });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const locale = await getLocale(params);
  const t = homeCopy[locale].home;
  const releases = projectReleases((await loadCatalog()).catalog, locale);
  return (
    <>
      <Header />
      <main data-page="home" className="portfolio-page">
        <section className="portfolio-hero">
          <div className="portfolio-hero-copy">
            <p className="portfolio-kicker" translate="no">{t.kicker}</p>
            <h1><em>{t.titleEm}</em>{t.titleRest}</h1>
            <p className="portfolio-intro">{t.intro}</p>
            <div className="portfolio-hero-actions">
              <Link className="button" href="/programs">{t.programs} <span aria-hidden="true">↗</span></Link>
              <Link className="button button-ghost" href="/projects">{t.projects}</Link>
              <Link className="button button-ghost" href="/resume">{t.resume}</Link>
              <a className="portfolio-text-link" href={profile.github}>GitHub <span aria-hidden="true">↗</span></a>
            </div>
            <div className="hero-cta portfolio-service-actions">
              <OrderButton source="hero" className="text-button">{t.order}</OrderButton>
              <Link href="/demo">{t.demo}</Link>
              <Link href="/order#estimate">{t.estimate}</Link>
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
              alt={t.previewAlt}
              width={1440}
              height={787}
              sizes="(max-width: 900px) 90vw, 540px"
              priority
            />
            <figcaption>
              <span>{t.previewCaption}</span>
              <Link href="/projects#storeflow">{t.aboutProject} <span aria-hidden="true">↗</span></Link>
            </figcaption>
          </figure>
        </section>
        <section className="portfolio-section" id="projects" aria-labelledby="home-projects-heading">
          <div className="portfolio-section-head">
            <h2 id="home-projects-heading">{t.featured}</h2>
            <div className="portfolio-section-links">
              <Link className="portfolio-text-link" href="/projects">{t.allProjects} <span aria-hidden="true">↗</span></Link>
              <a className="portfolio-text-link" href={githubRepositoriesUrl} target="_blank" rel="noopener noreferrer">
                {t.allOnGithub} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="portfolio-featured-grid">
            {getFeaturedProjects(locale).map((project) => (
              <PortfolioProjectCard
                key={project.slug}
                locale={locale}
                project={project}
                release={project.repo ? releases.get(project.repo.toLowerCase()) : null}
                compact
              />
            ))}
          </div>
        </section>
        <section className="portfolio-section" id="skills" aria-labelledby="home-skills-heading">
          <div className="portfolio-section-head">
            <h2 id="home-skills-heading">{t.workWith}</h2>
            <Link className="portfolio-text-link" href="/skills">{t.skillsMore} <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="portfolio-capabilities">
            {capabilities[locale].map((item) => (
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
            <h2>{t.about}</h2>
            <p>{profileText[locale].about}</p>
          </div>
          <div className="portfolio-hero-actions">
            <Link className="button button-ghost" href="/about">{t.profile}</Link>
            <Link className="button button-ghost" href="/resume">{t.printResume}</Link>
          </div>
        </section>
        <Contact locale={locale} />
      </main>
      <Footer />
    </>
  );
}
