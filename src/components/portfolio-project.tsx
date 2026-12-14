import Image from "next/image";
import Link from "next/link";
import { repositoryUrl, type PortfolioProject } from "@/content/portfolio";
import { formatBytes, formatDate } from "@/lib/github/format";
import { Markdown } from "@/lib/github/markdown";
import type { ProjectRelease } from "@/lib/github/project-release";

function ProjectAction({ href, label }: PortfolioProject["actions"][number]) {
  return href.startsWith("/") ? (
    <Link href={href}>{label} <span aria-hidden="true">↗</span></Link>
  ) : (
    <a href={href}>{label} <span aria-hidden="true">↗</span></a>
  );
}

/**
 * A curated project. Text comes from src/content/portfolio.ts; version,
 * download buttons and "what's new" come from the project's latest GitHub
 * release (`release`, null when it has none or GitHub was unreachable).
 */
export function PortfolioProjectCard({ project, release = null, compact = false }: {
  project: PortfolioProject;
  release?: ProjectRelease | null;
  compact?: boolean;
}) {
  const downloads = (release?.downloads ?? []).map((d) => (
    <a key={d.href} href={d.href} title={d.description}>
      {d.label} <span className="portfolio-size">· {formatBytes(d.size)}</span>
    </a>
  ));
  const links = project.actions.map((action) => <ProjectAction key={action.href} {...action} />);
  const source = project.repo ? (
    <a key="source" href={repositoryUrl(project.repo)}>Код на GitHub <span aria-hidden="true">↗</span></a>
  ) : null;
  const versions = release ? (
    <Link key="versions" href={`/programs/${encodeURIComponent(release.repo)}#versions`}>
      Все версии ({release.totalReleases})
    </Link>
  ) : null;
  const actions = compact ? [downloads[0] ?? links[0] ?? source].filter(Boolean) : [...downloads, ...links, source, versions].filter(Boolean);

  return (
    <article className={`portfolio-card portfolio-card--${project.group}`} id={compact ? undefined : project.slug}>
      <p className="portfolio-kicker">{project.type}</p>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {release && (
        <p className="portfolio-release">
          Версия <strong>{release.version}</strong>
          <span className={`release-badge release-badge--${release.isLatest ? "latest" : release.channel}`}>{release.channelLabel}</span>
          <time dateTime={release.publishedAt}>{formatDate(release.publishedAt)}</time>
        </p>
      )}
      <div className="portfolio-card-actions">
        {actions}
        {compact && <Link href={`/projects#${project.slug}`}>Подробнее <span aria-hidden="true">↗</span></Link>}
      </div>
      {!compact && release && (
        <details className="portfolio-whatsnew">
          <summary>Что нового в {release.version}</summary>
          <div className="markdown">
            {release.name !== release.tag && <p><strong>{release.name}</strong></p>}
            {release.body ? <Markdown source={release.body} /> : <p>Описание изменений к этому релизу не добавлено.</p>}
            {release.bodyTruncated && (
              <p><a href={release.url} target="_blank" rel="noopener noreferrer">Полный текст на GitHub ↗</a></p>
            )}
          </div>
        </details>
      )}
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
