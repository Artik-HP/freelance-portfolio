// Normalised shape of the catalog. Built on the server from GitHub's REST
// responses (src/lib/github/catalog.ts); only public data ever lands here.

export type Platform = "windows" | "android" | "macos" | "linux";
export type Arch = "x86" | "x64" | "arm" | "arm64" | "universal";

/**
 * What a release file is. "aab" is a bundle for Google Play, not something a
 * phone installs; "checksum" and "meta" are service files (SHA256SUMS,
 * electron-builder's latest.yml and .blockmap) and are never offered as the
 * program itself.
 */
export type AssetKind =
  | "installer"
  | "msi"
  | "msix"
  | "portable"
  | "exe"
  | "apk"
  | "aab"
  | "dmg"
  | "pkg"
  | "deb"
  | "rpm"
  | "appimage"
  | "archive"
  | "checksum"
  | "meta"
  | "icon"
  | "other";

export interface ReleaseAsset {
  id: number;
  name: string;
  size: number;
  downloadCount: number;
  /** Direct browser_download_url of the file on GitHub Releases. */
  url: string;
  updatedAt: string;
  kind: AssetKind;
  platform: Platform | null;
  arch: Arch | null;
  /** Human label in Russian, e.g. "Windows — установщик". */
  label: string;
  /** True for a file that is the program itself (an installer, APK, portable build…). */
  isProgram: boolean;
  /** Extra remark shown next to the file, e.g. why an AAB can't be installed. */
  note: string | null;
}

export type ReleaseChannel = "stable" | "beta" | "alpha" | "rc" | "prerelease";

export interface Release {
  id: number;
  tag: string;
  name: string;
  publishedAt: string;
  channel: ReleaseChannel;
  /** The newest stable release of the repository. */
  isLatest: boolean;
  url: string;
  /** Changelog in Markdown, cut to a sane length. Rendered without HTML. */
  body: string;
  bodyTruncated: boolean;
  assets: ReleaseAsset[];
  /** GitHub's automatic source archives: never presented as the program. */
  sourceZipUrl: string;
  sourceTarUrl: string;
  downloadCount: number;
}

export type ProjectStatus =
  | "stable"
  | "beta"
  | "alpha"
  | "rc"
  | "prerelease"
  | "no-releases"
  | "archived";

export interface CatalogRepo {
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  license: string | null;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  archived: boolean;
  defaultBranch: string;
  releases: Release[];
  /** The release shown on the card: newest stable, else newest pre-release. */
  current: Release | null;
  platforms: Platform[];
  totalDownloads: number;
  status: ProjectStatus;
  iconUrl: string | null;
}

export interface CatalogStats {
  repositories: number;
  withReleases: number;
  releases: number;
  downloads: number;
  stars: number;
}

export interface Catalog {
  owner: string;
  /** ISO time of the last successful read from GitHub. */
  fetchedAt: string;
  repos: CatalogRepo[];
  stats: CatalogStats;
}
