// Builds the programs catalog from the GitHub API and caches it.
//
// Sync model (see docs/github-catalog.md):
//  - getCatalog() is wrapped in Next's unstable_cache: the result is kept in
//    the data cache (it survives redeploys) and re-read from GitHub at most
//    every `revalidateSeconds`, in the background, while visitors get the
//    cached copy at once.
//  - If GitHub is down or the rate limit is near, the re-read throws and the
//    previous successful copy stays in place; the page shows its `fetchedAt`.
//  - The webhook route invalidates GITHUB_CATALOG_TAG for an immediate refresh.

import { unstable_cache } from "next/cache";
import { githubCatalogConfig } from "@/content/github-catalog";
import { classifyAsset, detectChannel, PLATFORM_ORDER } from "./assets";
import { ensureBudget, getAll } from "./client";
import type { Catalog, CatalogRepo, CatalogStats, Platform, ProjectStatus, Release, ReleaseAsset } from "./types";

export const GITHUB_CATALOG_TAG = "github-catalog";

/** Longest changelog kept per release; GitHub allows 125 000 characters. */
const BODY_LIMIT = 12_000;
const CONCURRENCY = 4;

// Only the fields the catalog reads — the rest of GitHub's answer is dropped.
interface ApiRepo {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  license: { spdx_id: string | null; name: string } | null;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  archived: boolean;
  disabled?: boolean;
  fork: boolean;
  private: boolean;
  visibility?: string;
  default_branch: string;
}

interface ApiAsset {
  id: number;
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  updated_at: string;
  state?: string;
}

interface ApiRelease {
  id: number;
  tag_name: string;
  name: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  created_at: string;
  html_url: string;
  body: string | null;
  assets: ApiAsset[];
}

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const i = index++;
      out[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

const countsAsDownload = (a: ReleaseAsset) => a.isProgram || a.kind === "aab";

function normalizeRelease(owner: string, repo: string, r: ApiRelease): Release {
  // Assets still uploading have state "starter"; only finished files are offered.
  const assets = r.assets.filter((a) => !a.state || a.state === "uploaded").map(classifyAsset);
  const body = (r.body ?? "").trim();
  const tagPath = encodeURIComponent(r.tag_name);
  return {
    id: r.id,
    tag: r.tag_name,
    name: (r.name ?? "").trim() || r.tag_name,
    publishedAt: r.published_at ?? r.created_at,
    channel: detectChannel(r.tag_name, r.name ?? "", r.prerelease),
    isLatest: false,
    url: r.html_url,
    body: body.length > BODY_LIMIT ? body.slice(0, BODY_LIMIT) : body,
    bodyTruncated: body.length > BODY_LIMIT,
    assets,
    sourceZipUrl: `https://github.com/${owner}/${repo}/archive/refs/tags/${tagPath}.zip`,
    sourceTarUrl: `https://github.com/${owner}/${repo}/archive/refs/tags/${tagPath}.tar.gz`,
    downloadCount: assets.filter(countsAsDownload).reduce((sum, a) => sum + a.downloadCount, 0),
  };
}

const TOPIC_PLATFORMS: Record<string, Platform> = {
  windows: "windows",
  android: "android",
  macos: "macos",
  mac: "macos",
  linux: "linux",
};

function statusOf(archived: boolean, current: Release | null): ProjectStatus {
  if (archived) return "archived";
  if (!current) return "no-releases";
  return current.channel;
}

export function normalizeRepo(owner: string, repo: ApiRepo, apiReleases: ApiRelease[]): CatalogRepo {
  const releases = apiReleases
    // Drafts are visible only to tokens with push access; never show them.
    .filter((r) => !r.draft && (r.published_at ?? r.created_at))
    .map((r) => normalizeRelease(owner, repo.name, r))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const latestStable = releases.find((r) => r.channel === "stable") ?? null;
  if (latestStable) latestStable.isLatest = true;
  const current = latestStable ?? releases[0] ?? null;

  const platforms = new Set<Platform>();
  for (const asset of current?.assets ?? []) {
    if (asset.isProgram && asset.platform) platforms.add(asset.platform);
  }
  for (const topic of repo.topics ?? []) {
    const p = TOPIC_PLATFORMS[topic.toLowerCase()];
    if (p) platforms.add(p);
  }

  const icon = releases.flatMap((r) => r.assets).find((a) => a.kind === "icon") ?? null;

  return {
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description?.trim() || null,
    url: repo.html_url,
    homepage: repo.homepage && /^https?:\/\//i.test(repo.homepage) ? repo.homepage : null,
    language: repo.language,
    topics: repo.topics ?? [],
    stars: repo.stargazers_count,
    license: repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION" ? repo.license.spdx_id : null,
    createdAt: repo.created_at,
    updatedAt: repo.pushed_at > repo.updated_at ? repo.pushed_at : repo.updated_at,
    pushedAt: repo.pushed_at,
    archived: repo.archived,
    defaultBranch: repo.default_branch,
    releases,
    current,
    platforms: PLATFORM_ORDER.filter((p) => platforms.has(p)),
    totalDownloads: releases.reduce((sum, r) => sum + r.downloadCount, 0),
    status: statusOf(repo.archived, current),
    iconUrl: icon?.url ?? null,
  };
}

export function computeStats(repos: CatalogRepo[]): CatalogStats {
  return {
    repositories: repos.length,
    withReleases: repos.filter((r) => r.releases.length > 0).length,
    releases: repos.reduce((sum, r) => sum + r.releases.length, 0),
    downloads: repos.reduce((sum, r) => sum + r.totalDownloads, 0),
    stars: repos.reduce((sum, r) => sum + r.stars, 0),
  };
}

/** One full read of the account from GitHub. Throws on any failure. */
export async function fetchCatalogFromGitHub(): Promise<Catalog> {
  const { owner, includeForks, hiddenRepos } = githubCatalogConfig;
  const hidden = new Set(hiddenRepos.map((n) => n.toLowerCase()));
  const user = encodeURIComponent(owner);

  // /users/{user}/repos lists public repositories only, whatever the token can see.
  const apiRepos = await getAll<ApiRepo>(`/users/${user}/repos?type=owner&sort=pushed&per_page=100`);
  const repos = apiRepos.filter(
    (r) =>
      !r.private &&
      (r.visibility ?? "public") === "public" &&
      !r.disabled &&
      (includeForks || !r.fork) &&
      !hidden.has(r.name.toLowerCase()),
  );

  // One request per repository for its releases; stop now rather than half-way.
  ensureBudget(repos.length);

  const normalized = await mapLimit(repos, CONCURRENCY, async (repo) => {
    const releases = await getAll<ApiRelease>(
      `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo.name)}/releases?per_page=100`,
    );
    return normalizeRepo(owner, repo, releases);
  });

  normalized.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return {
    owner,
    fetchedAt: new Date().toISOString(),
    repos: normalized,
    stats: computeStats(normalized),
  };
}

export const getCatalog = unstable_cache(
  fetchCatalogFromGitHub,
  // The API origin is part of the key so a test stand-in never shares entries
  // with the real account.
  ["github-catalog-v1", githubCatalogConfig.owner, process.env.GITHUB_API_BASE ?? ""],
  { revalidate: githubCatalogConfig.revalidateSeconds, tags: [GITHUB_CATALOG_TAG] },
);

export type CatalogResult = { catalog: Catalog; error: null } | { catalog: null; error: string };

/**
 * The catalog for a page. When there is no copy at all and GitHub fails:
 *  - during `next build` and in development the page renders an honest
 *    "temporarily unavailable" state instead of failing;
 *  - on a running production server the error is re-thrown, so Next keeps
 *    serving the last successfully generated page (ISR never replaces a good
 *    page with an error).
 */
export async function loadCatalog(): Promise<CatalogResult> {
  try {
    return { catalog: await getCatalog(), error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[github-catalog] sync failed:", message);
    const building = process.env.NEXT_PHASE === "phase-production-build";
    if (process.env.NODE_ENV === "production" && !building) throw error;
    return { catalog: null, error: message };
  }
}
