import Link from "next/link";
import { projectForRepo } from "@/content/portfolio";
import type { CatalogRepo, ProjectStatus, Release } from "@/lib/github/types";
import { CHANNEL_LABELS } from "@/lib/github/assets";
import { formatDate, formatNumber } from "@/lib/github/format";
import { Markdown } from "@/lib/github/markdown";
import { DownloadPicker } from "./download-picker";
import { PlatformList } from "./os-icon";

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  stable: "Стабильная версия",
  beta: "Бета-версия",
  alpha: "Альфа-версия",
  rc: "Release Candidate",
  prerelease: "Предварительная версия",
  "no-releases": "Релизы пока отсутствуют",
  archived: "Архивный проект",
};

/** Latest / Stable / Beta / Alpha / RC badge of a release. */
export function ReleaseBadge({ release }: { release: Release }) {
  const label = release.isLatest ? "Latest" : CHANNEL_LABELS[release.channel];
  const tone = release.isLatest ? "latest" : release.channel;
  return <span className={`release-badge release-badge--${tone}`}>{label}</span>;
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <span className={`status-badge status-badge--${status}`}>{STATUS_LABELS[status]}</span>;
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
export function displayName(repo: Pick<CatalogRepo, "name">): string {
  return projectForRepo(repo.name)?.name ?? repo.name.replace(/[_]+/g, " ");
}

/** The site's own description first (written for visitors), then GitHub's. */
export function repoDescription(repo: Pick<CatalogRepo, "name" | "description">): string | null {
  return projectForRepo(repo.name)?.description ?? repo.description;
}

export function ProgramCard({ repo }: { repo: CatalogRepo }) {
  const current = repo.current;
  const name = displayName(repo);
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
            <StatusBadge status={repo.status} />
          </p>
        </div>
      </header>

      <p className="program-card-desc">{repoDescription(repo) ?? "Описание в репозитории пока не добавлено."}</p>

      <dl className="program-facts">
        <div>
          <dt>Платформа</dt>
          <dd>
            <PlatformList platforms={repo.platforms} />
          </dd>
        </div>
        <div>
          <dt>Последний релиз</dt>
          <dd>{current ? <time dateTime={current.publishedAt}>{formatDate(current.publishedAt)}</time> : "—"}</dd>
        </div>
        <div>
          <dt>Скачивания</dt>
          <dd>{current ? formatNumber(repo.totalDownloads) : "—"}</dd>
        </div>
        <div>
          <dt>Язык · звёзды</dt>
          <dd>
            {repo.language ?? "—"} · ★ {formatNumber(repo.stars)}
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
        <p className="program-no-releases">Релизы пока отсутствуют</p>
      )}

      <div className="program-actions">
        {current && (
          <Link href={`/programs/${encodeURIComponent(repo.name)}#versions`}>
            Все версии <span className="programs-muted">({repo.releases.length})</span>
          </Link>
        )}
        <a href={repo.url} target="_blank" rel="noopener noreferrer">
          Исходный код <span aria-hidden="true">↗</span>
        </a>
        {!current && <Link href={`/programs/${encodeURIComponent(repo.name)}`}>Подробнее</Link>}
      </div>

      {current && (
        <details className="program-whatsnew">
          <summary>Что нового в {current.tag}?</summary>
          <div className="markdown">
            {current.body ? <Markdown source={current.body} /> : <p>Описание изменений к этому релизу не добавлено.</p>}
            {current.bodyTruncated && (
              <p>
                <a href={current.url} target="_blank" rel="noopener noreferrer">
                  Полный текст на GitHub ↗
                </a>
              </p>
            )}
          </div>
        </details>
      )}
    </article>
  );
}
