import Link from "@/components/locale-link";
import { projectForRepo } from "@/content/portfolio";
import type { CatalogRepo, ProjectStatus, Release } from "@/lib/github/types";
import { CHANNEL_LABELS } from "@/lib/github/assets";
import { formatDate, formatNumber } from "@/lib/github/format";
import { programsCopy, type ProgramsCopy } from "@/content/pages/programs";
import { ProgramVideoPlayer } from "@/components/program-video";
import { programVideo } from "@/lib/program-video";
import type { Locale } from "@/i18n/config";
import { Markdown } from "@/lib/github/markdown";
import { DownloadPicker } from "./download-picker";
import { PlatformList } from "./os-icon";


/** Latest / Stable / Beta / Alpha / RC badge of a release. */
export function ReleaseBadge({ release }: { release: Release }) {
  const label = release.isLatest ? "Latest" : CHANNEL_LABELS[release.channel];
  const tone = release.isLatest ? "latest" : release.channel;
  return <span className={`release-badge release-badge--${tone}`}>{label}</span>;
}

export function StatusBadge({ status, locale }: { status: ProjectStatus; locale: Locale }) {
  return <span className={`status-badge status-badge--${status}`}>{programsCopy(locale).status[status]}</span>;
}

export function RepoMark({ repo, size = 46 }: { repo: CatalogRepo; size?: number }) {
  if (repo.iconUrl) {
    return (
      // A release asset on GitHub: next/image would need every GitHub
      // redirect host allow-listed for a 46 px icon.
      // eslint-disable-next-line @next/next/no-img-element
      <img className="repo-mark" src={repo.iconUrl} alt="" width={size} height={size} loading="lazy" decoding="async" />
    );
  }
  const letters = repo.name.replace(/[^A-Za-zА-Яа-я0-9]+/g, " ").trim().split(" ").slice(0, 2).map((w) => w[0]).join("");
  return (
    <span className="repo-mark repo-mark--letters" style={{ width: size, height: size }} aria-hidden="true">
      {letters.toUpperCase() || "?"}
    </span>
  );
}

/**
 * Name shown for a repository: the project's name from src/content/portfolio.ts
 * when the site describes it, otherwise the repository name ("AI_BOT" → "AI BOT").
 */
export function displayName(repo: Pick<CatalogRepo, "name">, locale: Locale = "ru"): string {
  return projectForRepo(repo.name, locale)?.name ?? repo.name.replace(/[_]+/g, " ");
}

/**
 * Links of the curated project that are not releases (a Telegram bot, a web
 * version, demo videos), from src/content/portfolio.ts. Nothing for
 * repositories the site does not describe.
 */
export function ProjectLinks({ repoName, locale }: { repoName: string; locale: Locale }) {
  const actions = projectForRepo(repoName, locale)?.actions ?? [];
  return actions.map(({ href, label }) =>
    href.startsWith("/") ? (
      <Link key={href} href={href}>
        {label}
      </Link>
    ) : (
      <a key={href} href={href} target="_blank" rel="noopener noreferrer">
        {label} <span aria-hidden="true">↗</span>
      </a>
    ),
  );
}

/** The site's own description first (written for visitors), then GitHub's. */
export function repoDescription(repo: Pick<CatalogRepo, "name" | "description">, locale: Locale = "ru"): string | null {
  return projectForRepo(repo.name, locale)?.description ?? repo.description;
}

export function ProgramCard({ repo, locale, copy }: { repo: CatalogRepo; locale: Locale; copy: ProgramsCopy }) {
  const current = repo.current;
  const name = displayName(repo, locale);
  const t = copy.card;
  const video = programVideo(projectForRepo(repo.name, locale)?.slug, locale);
  return (
    <article className={`program-card${repo.archived ? " is-archived" : ""}`} id={repo.name} aria-labelledby={`${repo.name}-title`}>
      <header className="program-card-head">
        <RepoMark repo={repo} />
        <div>
          <h3 id={`${repo.name}-title`}>
            <Link href={`/programs/${encodeURIComponent(repo.name)}`}>{name}</Link>
          </h3>
          <p className="program-card-sub">
            {current ? (
              <>
                <span className="program-version">{current.tag}</span>
                <ReleaseBadge release={current} />
              </>
            ) : null}
            <StatusBadge status={repo.status} locale={locale} />
          </p>
        </div>
      </header>

      <p className="program-card-desc">{repoDescription(repo, locale) ?? t.noDescription}</p>

      {video && <ProgramVideoPlayer video={video} name={name} locale={locale} />}

      <dl className="program-facts">
        <div>
          <dt>{t.platform}</dt>
          <dd>
            <PlatformList platforms={repo.platforms} unknown={t.platformUnknown} />
          </dd>
        </div>
        <div>
          <dt>{t.lastRelease}</dt>
          <dd>{current ? <time dateTime={current.publishedAt}>{formatDate(current.publishedAt, locale)}</time> : "—"}</dd>
        </div>
        <div>
          <dt>{t.downloads}</dt>
          <dd>{current ? formatNumber(repo.totalDownloads, locale) : "—"}</dd>
        </div>
        <div>
          <dt>{t.languageStars}</dt>
          <dd>
            {repo.language ?? "—"} · ★ {formatNumber(repo.stars, locale)}
          </dd>
        </div>
      </dl>

      {current ? (
        <DownloadPicker
          assets={current.assets}
          version={current.tag}
          programName={name}
          sourceZipUrl={current.sourceZipUrl}
          sourceTarUrl={current.sourceTarUrl}
        />
      ) : (
        <p className="program-no-releases">{t.noReleases}</p>
      )}

      <div className="program-actions">
        <ProjectLinks repoName={repo.name} locale={locale} />
        {current && (
          <Link href={`/programs/${encodeURIComponent(repo.name)}#versions`}>
            {t.allVersions} <span className="programs-muted">({repo.releases.length})</span>
          </Link>
        )}
        <a href={repo.url} target="_blank" rel="noopener noreferrer">
          {t.source} <span aria-hidden="true">↗</span>
        </a>
        {!current && <Link href={`/programs/${encodeURIComponent(repo.name)}`}>{t.more}</Link>}
      </div>

      {current && (
        <details className="program-whatsnew">
          <summary>{t.whatsNew(current.tag)}</summary>
          <div className="markdown">
            {current.body ? <Markdown source={current.body} /> : <p>{t.noNotes}</p>}
            {current.bodyTruncated && (
              <p>
                <a href={current.url} target="_blank" rel="noopener noreferrer">
                  {t.fullOnGithub}
                </a>
              </p>
            )}
          </div>
        </details>
      )}
    </article>
  );
}
