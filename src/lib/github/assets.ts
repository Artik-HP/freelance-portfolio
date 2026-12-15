// Turns release file names into something a visitor can choose from: which OS
// a file is for, which CPU, and whether it is the program at all. Pure
// functions — used on the server while building the catalog and in the
// browser to pick the build recommended for the visitor's system.

import type { Arch, AssetKind, Platform, ReleaseAsset, ReleaseChannel } from "./types";

// A word boundary that treats "-", "_", "." and spaces as separators but not
// letters or digits ("win" must not match inside "winner").
const B = "(?:^|[^a-z0-9])";
const E = "(?:$|[^a-z0-9])";
const word = (body: string) => new RegExp(`${B}(?:${body})${E}`);

const PLATFORM_HINTS: [Platform, RegExp][] = [
  ["android", word("android")],
  ["windows", word("windows|win|win32|win64|winx64")],
  ["macos", word("macos|mac|osx|darwin|apple")],
  ["linux", word("linux|ubuntu|debian|fedora")],
];

const ARCH_HINTS: [Arch, RegExp][] = [
  ["universal", word("universal")],
  ["arm64", word("arm64|aarch64|arm64-v8a|armv8")],
  ["arm", word("armv7|armv7l|armeabi|armeabi-v7a|armhf|arm")],
  ["x64", word("x64|x86[_-]64|amd64|win64|x86-64")],
  ["x86", word("x86|i386|i686|ia32|win32")],
];

export function detectArch(fileName: string): Arch | null {
  const lower = fileName.toLowerCase();
  return ARCH_HINTS.find(([, re]) => re.test(lower))?.[0] ?? null;
}

function detectPlatformHint(fileName: string): Platform | null {
  const lower = fileName.toLowerCase();
  return PLATFORM_HINTS.find(([, re]) => re.test(lower))?.[0] ?? null;
}

const ARCHIVE_EXT = /\.(zip|7z|tar\.gz|tgz|tar\.xz|txz|tar\.bz2|tar\.zst|rar)$/;

function archiveExt(lower: string): string {
  return lower.match(ARCHIVE_EXT)?.[1] ?? "zip";
}

const PLATFORM_NAMES: Record<Platform, string> = {
  windows: "Windows",
  android: "Android",
  macos: "macOS",
  linux: "Linux",
};

export function platformName(platform: Platform): string {
  return PLATFORM_NAMES[platform];
}

const ARCH_NAMES: Record<Arch, string> = {
  x86: "x86 (32-бит)",
  x64: "x64",
  arm: "ARM",
  arm64: "ARM64",
  universal: "Universal",
};

export function archName(arch: Arch): string {
  return ARCH_NAMES[arch];
}

interface Classified {
  kind: AssetKind;
  platform: Platform | null;
  label: string;
  isProgram: boolean;
  note: string | null;
}

/** Decides what a release file is from its name alone. */
export function classifyFileName(fileName: string): Classified {
  const lower = fileName.toLowerCase();
  const hint = detectPlatformHint(lower);
  const program = (kind: AssetKind, platform: Platform | null, label: string, note: string | null = null): Classified =>
    ({ kind, platform, label, isProgram: true, note });
  const service = (kind: AssetKind, label: string, note: string | null = null): Classified =>
    ({ kind, platform: null, label, isProgram: false, note });

  // Service files first: they often share a name with the program
  // ("App-Setup-1.0.exe.blockmap", "App-1.0.exe.sha256").
  if (/\.(blockmap)$/.test(lower) || /^latest(-[a-z0-9]+)?\.ya?ml$/.test(lower) || lower === "releases" || /\.nupkg$/.test(lower)) {
    return service("meta", "Служебный файл автообновления");
  }
  if (/(^|[^a-z])(sha(1|256|512)?sums?|checksums?|md5sums?)([^a-z]|$)/.test(lower) || /\.(sha1|sha256|sha512|md5)$/.test(lower)) {
    return service("checksum", "Контрольные суммы", "Для проверки, что файл скачался без повреждений.");
  }
  if (/\.(sig|asc|minisig)$/.test(lower)) {
    return service("checksum", "Цифровая подпись");
  }
  if (/^(icon|logo|app-icon|app_icon)([-_.][a-z0-9]+)*\.(png|svg|webp|jpe?g)$/.test(lower)) {
    return service("icon", "Иконка программы");
  }

  if (lower.endsWith(".msi")) return program("msi", "windows", "Windows — установщик MSI");
  if (/\.(msix|msixbundle|appx|appxbundle)$/.test(lower)) return program("msix", "windows", "Windows — пакет MSIX");
  if (lower.endsWith(".exe")) {
    if (/portable/.test(lower)) return program("portable", "windows", "Windows — портативная версия");
    if (/(setup|install|installer)/.test(lower)) return program("installer", "windows", "Windows — установщик");
    return program("exe", "windows", "Windows — программа (.exe)");
  }
  if (lower.endsWith(".apk")) {
    const debug = /(^|[^a-z])debug([^a-z]|$)/.test(lower);
    return program("apk", "android", "Android — APK", debug ? "Отладочная (debug) сборка." : null);
  }
  if (lower.endsWith(".aab")) {
    return {
      kind: "aab",
      platform: "android",
      label: "Android App Bundle (AAB)",
      isProgram: false,
      note: "Пакет для публикации в Google Play — на телефон напрямую не устанавливается. Для установки нужен APK.",
    };
  }
  if (lower.endsWith(".dmg")) return program("dmg", "macos", "macOS — образ диска (.dmg)");
  if (lower.endsWith(".pkg")) return program("pkg", "macos", "macOS — установщик (.pkg)");
  if (lower.endsWith(".deb")) return program("deb", "linux", "Linux — пакет .deb (Debian, Ubuntu)");
  if (lower.endsWith(".rpm")) return program("rpm", "linux", "Linux — пакет .rpm (Fedora, openSUSE)");
  if (lower.endsWith(".appimage")) return program("appimage", "linux", "Linux — AppImage");
  if (ARCHIVE_EXT.test(lower)) {
    const ext = archiveExt(lower);
    if (hint === "macos" && /\.app\.(zip|tar\.gz)$/.test(lower)) {
      return program("archive", "macos", `macOS — приложение в архиве (.${ext})`);
    }
    return hint
      ? program("archive", hint, `${PLATFORM_NAMES[hint]} — ${hint === "windows" ? "портативная версия" : "архив"} (.${ext})`)
      : program("archive", null, `Архив (.${ext})`);
  }
  return service("other", "Файл");
}

export function classifyAsset(asset: {
  id: number;
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  updated_at: string;
}): ReleaseAsset {
  const c = classifyFileName(asset.name);
  return {
    id: asset.id,
    name: asset.name,
    size: asset.size,
    downloadCount: asset.download_count,
    url: asset.browser_download_url,
    updatedAt: asset.updated_at,
    kind: c.kind,
    platform: c.platform,
    arch: c.isProgram || c.kind === "aab" ? detectArch(asset.name) : null,
    label: c.label,
    isProgram: c.isProgram,
    note: c.note,
  };
}

/**
 * Release channel from the tag and title. GitHub's own "pre-release" tick is
 * respected, but a release called "2.0 beta" is a beta even when the tick was
 * forgotten.
 */
export function detectChannel(tag: string, name: string, prerelease: boolean): ReleaseChannel {
  const text = `${tag} ${name}`.toLowerCase();
  if (/(^|[^a-z])(alpha|альфа)([^a-z]|$)/.test(text) || /\d(a)\d*$/.test(tag.toLowerCase())) return "alpha";
  if (/(^|[^a-z])(beta|бета)([^a-z]|$)/.test(text) || /\d(b)\d*$/.test(tag.toLowerCase())) return "beta";
  if (/(^|[^a-z])rc(\d+|[^a-z]|$)/.test(text) || /release candidate/.test(text)) return "rc";
  return prerelease ? "prerelease" : "stable";
}

export const CHANNEL_LABELS: Record<ReleaseChannel, string> = {
  stable: "Stable",
  beta: "Beta",
  alpha: "Alpha",
  rc: "RC",
  prerelease: "Pre-release",
};

/** Order in which platforms are listed in download choosers. */
export const PLATFORM_ORDER: Platform[] = ["windows", "android", "macos", "linux"];

export interface VisitorEnv {
  os: Platform | "ios" | null;
  arch: Arch | null;
}

/** Reads the visitor's OS (and CPU when the browser tells) — browser only. */
export async function detectVisitorEnv(): Promise<VisitorEnv> {
  type UAData = {
    platform?: string;
    getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string; bitness?: string }>;
  };
  const nav = navigator as Navigator & { userAgentData?: UAData };
  const ua = navigator.userAgent.toLowerCase();
  const platform = (nav.userAgentData?.platform ?? navigator.platform ?? "").toLowerCase();

  let os: VisitorEnv["os"] = null;
  // Android reports "Linux" too, and iPadOS pretends to be a Mac — order matters.
  if (/android/.test(ua) || platform === "android") os = "android";
  else if (/iphone|ipad|ipod/.test(ua) || (/macintosh/.test(ua) && navigator.maxTouchPoints > 1)) os = "ios";
  else if (/win/.test(platform) || /windows/.test(ua)) os = "windows";
  else if (/mac/.test(platform) || /mac os x/.test(ua)) os = "macos";
  else if (/linux|x11|cros/.test(platform) || /linux/.test(ua)) os = "linux";

  let arch: Arch | null = null;
  try {
    const hints = await nav.userAgentData?.getHighEntropyValues?.(["architecture", "bitness"]);
    if (hints?.architecture === "arm") arch = hints.bitness === "32" ? "arm" : "arm64";
    else if (hints?.architecture === "x86") arch = hints.bitness === "32" ? "x86" : "x64";
  } catch {
    // Not offered by this browser: the OS alone is enough to recommend a build.
  }
  if (!arch && /aarch64|arm64/.test(ua)) arch = "arm64";
  if (!arch && /win64|x64|x86_64|amd64|wow64/.test(ua)) arch = "x64";
  return { os, arch };
}

/**
 * The file to suggest when nothing is known about the visitor (before the
 * browser has been asked, or for a phone running iOS): the first program file
 * in platform order, preferring an installer over a portable build.
 */
/**
 * The best build for each platform other than the main button's, in
 * PLATFORM_ORDER: a Windows program that also ships an APK gets a second
 * "Скачать для Android" button.
 */
export function otherPlatformBuilds(assets: ReleaseAsset[], primary: ReleaseAsset | null): ReleaseAsset[] {
  return PLATFORM_ORDER.filter((p) => p !== primary?.platform)
    .map((p) => pickRecommended(assets, { os: p, arch: null }))
    .filter((a): a is ReleaseAsset => a !== null);
}

export function defaultAsset(assets: ReleaseAsset[]): ReleaseAsset | null {
  for (const platform of PLATFORM_ORDER) {
    const pick = pickRecommended(assets, { os: platform, arch: null });
    if (pick) return pick;
  }
  return assets.find((a) => a.isProgram) ?? null;
}

const KIND_PREFERENCE: AssetKind[] = [
  "installer",
  "msi",
  "msix",
  "exe",
  "apk",
  "dmg",
  "pkg",
  "appimage",
  "deb",
  "rpm",
  "portable",
  "archive",
];

/**
 * The build to highlight for a visitor on `env.os`. Returns null when the
 * release has nothing for that system — the chooser then shows every build
 * without a highlight instead of pushing a file that won't run.
 */
export function pickRecommended(assets: ReleaseAsset[], env: VisitorEnv): ReleaseAsset | null {
  const candidates = assets.filter((a) => a.isProgram && a.platform !== null && a.platform === env.os);
  if (candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];

  // A build for another CPU (ARM64 on an x64 PC) is dropped when something
  // else fits; a file without an arch in its name counts as universal.
  const fitting = env.arch
    ? candidates.filter((c) => c.arch === null || c.arch === env.arch || c.arch === "universal")
    : candidates;
  const pool = fitting.length > 0 ? fitting : candidates;
  // Installers first (shortcuts, uninstall, updates), then portable builds and
  // archives. An exact arch match wins over an unnamed one of the same kind.
  const rank = (a: ReleaseAsset) =>
    KIND_PREFERENCE.indexOf(a.kind) * 2 + (env.arch && a.arch === env.arch ? 0 : 1);
  return [...pool].sort((a, b) => rank(a) - rank(b))[0];
}
