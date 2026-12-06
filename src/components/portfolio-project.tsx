import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/content/portfolio";

function ProjectAction({ href, label }: PortfolioProject["actions"][number]) {
  return href.startsWith("/") ? (
    <Link href={href}>{label} <span aria-hidden="true">↗</span></Link>
  ) : (
    <a href={href}>{label} <span aria-hidden="true">↗</span></a>
  );
}

export function PortfolioProjectCard({ project, compact = false }: {
  project: PortfolioProject;
  compact?: boolean;
}) {
  return (
    <article className={`portfolio-card portfolio-card--${project.group}`} id={compact ? undefined : project.slug}>
      <p className="portfolio-kicker">{project.type}</p>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="portfolio-card-actions">
        {project.actions.slice(0, compact ? 1 : undefined).map((action) => (
          <ProjectAction key={action.href} {...action} />
        ))}
        {compact && <Link href={`/projects#${project.slug}`}>Подробнее <span aria-hidden="true">↗</span></Link>}
      </div>
      {!compact && (
        <ul className="portfolio-highlights">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
      <ul className="portfolio-tags" aria-label="Технологии">
        {project.stack.slice(0, compact ? 3 : undefined).map((item) => <li key={item}>{item}</li>)}
      </ul>
      {!compact && project.access && <p className="portfolio-access">{project.access}{" "}
        {project.group === "bots" && <Link href="/contact">Связаться</Link>}
      </p>}
      {!compact && project.image && (
        <Image
          className="portfolio-card-image"
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(max-width: 740px) 90vw, 480px"
        />
      )}
    </article>
  );
}
