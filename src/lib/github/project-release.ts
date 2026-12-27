// Latest-release data for the curated project cards (/projects and the home
// page). Comes from the same cached GitHub catalog as /programs, so a new
// release updates both without editing src/content/portfolio.ts.

import { projectForRepo } from "@/content/portfolio";
import type { Locale } from "@/i18n/config";
import { CHANNEL_LABELS } from "./assets";
import { catalogText } from "./i18n";
import type { Catalog, ReleaseAsset, ReleaseChannel } from "./types";

export interface ProjectDownload {
  /** "Скачать Setup 5.5.4" — short, as the cards always worded it. */
  label: string;
  /** Full description for screen readers and the title tooltip. */
  description: string;
  href: string;
  size: number;
}

export interface ProjectRelease {
  repo: string;
  tag: string;
  version: string;
  name: string;
  publishedAt: string;
  channel: ReleaseChannel;
  channelLabel: string;
  isLatest: boolean;
  body: string;
  bodyTruncated: boolean;
  url: string;
  downloads: ProjectDownload[];
  totalReleases: number;
}

const SHORT: Partial<Record<ReleaseAsset["kind"], string>> = {
  installer: "Setup",
  portable: "Portable",
  msi: "MSI",
  msix: "MSIX",
  exe: "EXE",
  apk: "APK",
  dmg: "DMG",
  pkg: "PKG",
  deb: "DEB",
  rpm: "RPM",
  appimage: "AppImage",
};

function shortName(asset: ReleaseAsset): string {
  if (asset.kind === "archive") {
    const ext = asset.name.toLowerCase().match(/\.(zip|7z|tar\.gz|tgz|tar\.xz|rar)$/)?.[1] ?? "zip";
    return ext.toUpperCase();
  }
  return SHORT[asset.kind] ?? "file";
}

// Installers first, then portable builds and archives, so the first button is
// the one most visitors want (the home page shows only the first).
const ORDER: ReleaseAsset["kind"][] = ["installer", "msi", "msix", "exe", "apk", "dmg", "pkg", "appimage", "deb", "rpm", "portable", "archive"];

/** Latest release of every repository, keyed by the lower-cased repository name of the project. */
const DOWNLOAD: Record<Locale, string> = { ru: "Скачать", uk: "Завантажити", en: "Download" };

export function projectReleases(catalog: Catalog | null, locale: Locale = "ru"): Map<string, ProjectRelease> {
  const map = new Map<string, ProjectRelease>();
  for (const repo of catalog?.repos ?? []) {
    const r = repo.current;
    if (!r) continue;
    const version = r.tag.replace(/^v(?=\d)/i, "");
    const downloads = r.assets
      .filter((a) => a.isProgram)
      .sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind))
      .map((a) => ({
        label: `${DOWNLOAD[locale]} ${shortName(a)} ${version}`,
        description: `${catalogText(a.label, locale)}, ${a.name}`,
        href: a.url,
        size: a.size,
      }));
    map.set((projectForRepo(repo.name)?.repo ?? repo.name).toLowerCase(), {
      repo: repo.name,
      tag: r.tag,
      version,
      name: r.name,
      publishedAt: r.publishedAt,
      channel: r.channel,
      channelLabel: r.isLatest ? "Latest" : CHANNEL_LABELS[r.channel],
      isLatest: r.isLatest,
      body: r.body,
      bodyTruncated: r.bodyTruncated,
      url: r.url,
      downloads,
      totalReleases: repo.releases.length,
    });
  }
  return map;
}
