import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/header";
import { DownloadPicker } from "@/components/programs/download-picker";
import { displayName, ProjectLinks, ReleaseBadge, RepoMark, repoDescription, StatusBadge } from "@/components/programs/program-card";
import { ProgramVideoPlayer } from "@/components/program-video";
import { projectForRepo } from "@/content/portfolio";
import { programVideo } from "@/lib/program-video";
import { PlatformList } from "@/components/programs/os-icon";
import { archName } from "@/lib/github/assets";
import { getCatalog, loadCatalog } from "@/lib/github/catalog";
import { formatBytes, formatDate, formatDateTime, formatNumber } from "@/lib/github/format";
import { catalogText } from "@/lib/github/i18n";
import { programsCopy, type ProgramsCopy } from "@/content/pages/programs";
import type { Locale } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";
import { Markdown } from "@/lib/github/markdown";
import type { CatalogRepo, Release } from "@/lib/github/types";
import "../../programs.css";

export const revalidate = 600;

// Repositories that appear after the build get their page on first visit.
export const dynamicParams = true;

// Called once per language of the root layout's generateStaticParams.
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

export async function generateMetadata({ params }: PageProps<"/[lang]/programs/[repo]">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = programsCopy(locale).repo;
  const { repo: name } = await params;
  const { repo } = await findRepo(decodeURIComponent(name));
  if (!repo) return { title: t.notFound };
  return pageMetadata(locale, `/programs/${encodeURIComponent(repo.name)}`, {
    title: t.metaTitle(displayName(repo, locale)),
    description: repoDescription(repo, locale) ?? t.metaDescription(repo.name),
  });
}

function versionAnchor(tag: string) {
  return "v-" + tag.replace(/[^A-Za-z0-9._-]+/g, "-");
}

function ReleaseEntry({ release, open, locale, copy }: { release: Release; open: boolean; locale: Locale; copy: ProgramsCopy }) {
  const t = copy.repo;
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
          <time dateTime={release.publishedAt}>{formatDate(release.publishedAt, locale)}</time>
          <span>
            {formatNumber(release.downloadCount, locale)} {copy.count.downloads(release.downloadCount)}
          </span>
          <a href={release.url} target="_blank" rel="noopener noreferrer">
            {t.onGithub} <span aria-hidden="true">↗</span>
          </a>
        </p>
      </header>

      <details className="release-notes" open={open}>
        <summary>{t.changes}</summary>
        <div className="markdown">
          {release.body ? <Markdown source={release.body} /> : <p>{copy.card.noNotes}</p>}
          {release.bodyTruncated && (
            <p>
              <a href={release.url} target="_blank" rel="noopener noreferrer">
                {copy.card.fullOnGithub}
              </a>
            </p>
          )}
        </div>
      </details>

      <div className="release-files">
        <h4>{t.files}</h4>
        {files.length === 0 && <p className="programs-muted">{t.noFiles}</p>}
        {files.length > 0 && (
          <ul>
            {files.map((asset) => (
              <li key={asset.id} className={asset.isProgram ? undefined : "is-service"}>
                <div>
                  <span className="download-label">{catalogText(asset.label, locale)}</span>
                  <span className="download-file">{asset.name}</span>
                  {asset.note && <span className="download-note">{catalogText(asset.note, locale)}</span>}
                </div>
                <span className="programs-muted">
                  {formatBytes(asset.size, locale)}
                  {asset.arch ? ` · ${catalogText(archName(asset.arch), locale)}` : ""} · {formatNumber(asset.downloadCount, locale)}{" "}
                  {copy.count.downloads(asset.downloadCount)}
                </span>
                <a
                  className="release-file-download"
                  href={asset.url}
                  aria-label={t.downloadFile(asset.name, formatBytes(asset.size, locale))}
                >
                  {t.download}
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="release-source">
          {t.sourceLine} <a href={release.sourceZipUrl}>.zip</a> ·{" "}
          <a href={release.sourceTarUrl}>.tar.gz</a>
        </p>
      </div>
    </article>
  );
}

function Unavailable({ copy }: { copy: ProgramsCopy }) {
  const t = copy.repo;
  return (
    <>
      <Header />
      <main data-page="programs" className="portfolio-page programs-page">
        <div className="programs-body programs-unavailable" role="status">
          <h1>{t.unavailableTitle}</h1>
          <p>{t.unavailableText}</p>
          <Link className="button" href="/programs">
            {t.backToCatalog}
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default async function ProgramPage({ params }: PageProps<"/[lang]/programs/[repo]">) {
  const locale = await getLocale(params);
  const copy = programsCopy(locale);
  const t = copy.repo;
  const c = copy.card;
  const { repo: name } = await params;
  const { repo, fetchedAt, unavailable } = await findRepo(decodeURIComponent(name));
  if (unavailable) return <Unavailable copy={copy} />;
  if (!repo) notFound();

  const current = repo.current;
  const title = displayName(repo, locale);
  const video = programVideo(projectForRepo(repo.name, locale)?.slug, locale);
  return (
    <>
      <Header />
      <main data-page="programs" className="portfolio-page programs-page">
        <div className="portfolio-page-intro program-intro">
          <nav aria-label={t.breadcrumbs} className="programs-breadcrumbs">
            <Link href="/programs">{copy.page.title}</Link> <span aria-hidden="true">/</span> {title}
          </nav>
          <div className="program-intro-head">
            <RepoMark repo={repo} size={64} />
            <div>
              <h1>{title}</h1>
              <p className="program-card-sub">
                {current && <span className="program-version">{current.tag}</span>}
                <StatusBadge status={repo.status} locale={locale} />
              </p>
            </div>
          </div>
          <p>{repoDescription(repo, locale) ?? c.noDescription}</p>
        </div>

        <div className="programs-body program-detail">
          <section className="program-overview" aria-label={t.overview}>
            <dl className="program-facts">
              <div>
                <dt>{c.platform}</dt>
                <dd>
                  <PlatformList platforms={repo.platforms} unknown={c.platformUnknown} />
                </dd>
              </div>
              <div>
                <dt>{c.lastRelease}</dt>
                <dd>{current ? formatDate(current.publishedAt, locale) : "—"}</dd>
              </div>
              <div>
                <dt>{t.totalReleases}</dt>
                <dd>{repo.releases.length}</dd>
              </div>
              <div>
                <dt>{c.downloads}</dt>
                <dd>{formatNumber(repo.totalDownloads, locale)}</dd>
              </div>
              <div>
                <dt>{t.language}</dt>
                <dd>{repo.language ?? "—"}</dd>
              </div>
              <div>
                <dt>{t.stars}</dt>
                <dd>★ {formatNumber(repo.stars, locale)}</dd>
              </div>
              <div>
                <dt>{t.updated}</dt>
                <dd>{formatDate(repo.updatedAt, locale)}</dd>
              </div>
              {repo.license && (
                <div>
                  <dt>{t.license}</dt>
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
                <p className="program-no-releases">{c.noReleases}</p>
              )}
              <p className="program-actions">
                <ProjectLinks repoName={repo.name} locale={locale} />
                <a href={repo.url} target="_blank" rel="noopener noreferrer">
                  {t.sourceOnGithub} <span aria-hidden="true">↗</span>
                </a>
                {repo.homepage && (
                  <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
                    {t.homepage} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </p>
            </div>
          </section>

          {video && <ProgramVideoPlayer video={video} name={title} locale={locale} />}

          <section id="versions" className="program-versions" aria-labelledby="versions-heading">
            <h2 id="versions-heading">{t.history}</h2>
            {repo.releases.length === 0 ? (
              <p className="programs-muted">{t.noReleasesYet}</p>
            ) : (
              repo.releases.map((release, i) => <ReleaseEntry key={release.id} release={release} open={i === 0} locale={locale} copy={copy} />)
            )}
          </section>

          {fetchedAt && (
            <p className="programs-sync">
              {copy.page.synced} <time dateTime={fetchedAt}>{formatDateTime(fetchedAt, locale)}</time>
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
