import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/header";
import { DownloadPicker } from "@/components/programs/download-picker";
import { displayName, ReleaseBadge, RepoMark, repoDescription, StatusBadge } from "@/components/programs/program-card";
import { PlatformList } from "@/components/programs/os-icon";
import { archName } from "@/lib/github/assets";
import { getCatalog, loadCatalog } from "@/lib/github/catalog";
import { formatBytes, formatDate, formatDateTime, formatNumber, plural } from "@/lib/github/format";
import { Markdown } from "@/lib/github/markdown";
import type { CatalogRepo, Release } from "@/lib/github/types";
import "../../programs.css";

export const revalidate = 600;

// Repositories that appear after the build get their page on first visit.
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const catalog = await getCatalog();
    return catalog.repos.map((repo) => ({ repo: repo.name }));
  } catch {
    // GitHub unreachable at build time: pages are then generated on demand.
    return [];
  }
}

async function findRepo(
  name: string,
): Promise<{ repo: CatalogRepo | null; fetchedAt: string | null; unavailable: boolean }> {
  const { catalog } = await loadCatalog();
  if (!catalog) return { repo: null, fetchedAt: null, unavailable: true };
  const repo = catalog.repos.find((r) => r.name.toLowerCase() === name.toLowerCase()) ?? null;
  return { repo, fetchedAt: catalog.fetchedAt, unavailable: false };
}

export async function generateMetadata({ params }: PageProps<"/programs/[repo]">): Promise<Metadata> {
  const { repo: name } = await params;
  const { repo } = await findRepo(decodeURIComponent(name));
  if (!repo) return { title: "Программа не найдена" };
  return {
    title: `${displayName(repo)} — версии и загрузки`,
    description: repoDescription(repo) ?? `История релизов и файлы для скачивания проекта ${repo.name}.`,
  };
}

function versionAnchor(tag: string) {
  return "v-" + tag.replace(/[^A-Za-z0-9._-]+/g, "-");
}

function ReleaseEntry({ release, open }: { release: Release; open: boolean }) {
  const files = release.assets.filter((a) => a.kind !== "icon");
  return (
    <article className="release-entry" id={versionAnchor(release.tag)} aria-labelledby={`${versionAnchor(release.tag)}-h`}>
      <header>
        <h3 id={`${versionAnchor(release.tag)}-h`}>
          {release.tag}
          {release.name !== release.tag && <span className="release-title">{release.name}</span>}
        </h3>
        <p className="release-meta">
          <ReleaseBadge release={release} />
          <time dateTime={release.publishedAt}>{formatDate(release.publishedAt)}</time>
          <span>
            {formatNumber(release.downloadCount)}{" "}
            {plural(release.downloadCount, ["скачивание", "скачивания", "скачиваний"])}
          </span>
          <a href={release.url} target="_blank" rel="noopener noreferrer">
            На GitHub <span aria-hidden="true">↗</span>
          </a>
        </p>
      </header>

      <details className="release-notes" open={open}>
        <summary>Список изменений</summary>
        <div className="markdown">
          {release.body ? <Markdown source={release.body} /> : <p>Описание изменений к этому релизу не добавлено.</p>}
          {release.bodyTruncated && (
            <p>
              <a href={release.url} target="_blank" rel="noopener noreferrer">
                Полный текст на GitHub ↗
              </a>
            </p>
          )}
        </div>
      </details>

      <div className="release-files">
        <h4>Файлы</h4>
        {files.length === 0 && <p className="programs-muted">К этому релизу не приложены готовые сборки.</p>}
        {files.length > 0 && (
          <ul>
            {files.map((asset) => (
              <li key={asset.id} className={asset.isProgram ? undefined : "is-service"}>
                <div>
                  <span className="download-label">{asset.label}</span>
                  <span className="download-file">{asset.name}</span>
                  {asset.note && <span className="download-note">{asset.note}</span>}
                </div>
                <span className="programs-muted">
                  {formatBytes(asset.size)}
                  {asset.arch ? ` · ${archName(asset.arch)}` : ""} · {formatNumber(asset.downloadCount)}{" "}
                  {plural(asset.downloadCount, ["скачивание", "скачивания", "скачиваний"])}
                </span>
                <a className="release-file-download" href={asset.url} aria-label={`Скачать ${asset.name} (${formatBytes(asset.size)})`}>
                  Скачать
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="release-source">
          Исходный код (создан GitHub автоматически, не программа): <a href={release.sourceZipUrl}>.zip</a> ·{" "}
          <a href={release.sourceTarUrl}>.tar.gz</a>
        </p>
      </div>
    </article>
  );
}

function Unavailable() {
  return (
    <>
      <Header />
      <main data-page="programs" className="portfolio-page programs-page">
        <div className="programs-body programs-unavailable" role="status">
          <h1>Данные временно недоступны</h1>
          <p>Не удалось получить сведения о проекте от GitHub. Попробуйте открыть страницу немного позже.</p>
          <Link className="button" href="/programs">
            К каталогу программ
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default async function ProgramPage({ params }: PageProps<"/programs/[repo]">) {
  const { repo: name } = await params;
  const { repo, fetchedAt, unavailable } = await findRepo(decodeURIComponent(name));
  if (unavailable) return <Unavailable />;
  if (!repo) notFound();

  const current = repo.current;
  const title = displayName(repo);
  return (
    <>
      <Header />
      <main data-page="programs" className="portfolio-page programs-page">
        <div className="portfolio-page-intro program-intro">
          <nav aria-label="Навигация по разделу" className="programs-breadcrumbs">
            <Link href="/programs">Программы и проекты</Link> <span aria-hidden="true">/</span> {title}
          </nav>
          <div className="program-intro-head">
            <RepoMark repo={repo} size={64} />
            <div>
              <h1>{title}</h1>
              <p className="program-card-sub">
                {current && <span className="program-version">{current.tag}</span>}
                <StatusBadge status={repo.status} />
              </p>
            </div>
          </div>
          <p>{repoDescription(repo) ?? "Описание в репозитории пока не добавлено."}</p>
        </div>

        <div className="programs-body program-detail">
          <section className="program-overview" aria-label="Сведения о проекте">
            <dl className="program-facts">
              <div>
                <dt>Платформа</dt>
                <dd>
                  <PlatformList platforms={repo.platforms} />
                </dd>
              </div>
              <div>
                <dt>Последний релиз</dt>
                <dd>{current ? formatDate(current.publishedAt) : "—"}</dd>
              </div>
              <div>
                <dt>Всего релизов</dt>
                <dd>{repo.releases.length}</dd>
              </div>
              <div>
                <dt>Скачивания</dt>
                <dd>{formatNumber(repo.totalDownloads)}</dd>
              </div>
              <div>
                <dt>Язык</dt>
                <dd>{repo.language ?? "—"}</dd>
              </div>
              <div>
                <dt>Звёзды</dt>
                <dd>★ {formatNumber(repo.stars)}</dd>
              </div>
              <div>
                <dt>Обновлён</dt>
                <dd>{formatDate(repo.updatedAt)}</dd>
              </div>
              {repo.license && (
                <div>
                  <dt>Лицензия</dt>
                  <dd>{repo.license}</dd>
                </div>
              )}
            </dl>
            <div className="program-overview-actions">
              {current ? (
                <DownloadPicker
                  assets={current.assets}
                  version={current.tag}
                  programName={title}
                  sourceZipUrl={current.sourceZipUrl}
                  sourceTarUrl={current.sourceTarUrl}
                />
              ) : (
                <p className="program-no-releases">Релизы пока отсутствуют</p>
              )}
              <p className="program-actions">
                <a href={repo.url} target="_blank" rel="noopener noreferrer">
                  Исходный код на GitHub <span aria-hidden="true">↗</span>
                </a>
                {repo.homepage && (
                  <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
                    Сайт проекта <span aria-hidden="true">↗</span>
                  </a>
                )}
              </p>
            </div>
          </section>

          <section id="versions" className="program-versions" aria-labelledby="versions-heading">
            <h2 id="versions-heading">История версий</h2>
            {repo.releases.length === 0 ? (
              <p className="programs-muted">
                В репозитории пока нет опубликованных релизов. Когда релиз появится на GitHub, он будет показан здесь
                автоматически.
              </p>
            ) : (
              repo.releases.map((release, i) => <ReleaseEntry key={release.id} release={release} open={i === 0} />)
            )}
          </section>

          {fetchedAt && (
            <p className="programs-sync">
              Данные GitHub синхронизированы <time dateTime={fetchedAt}>{formatDateTime(fetchedAt)}</time>
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
