"use client";
import { useEffect, useId, useState } from "react";
import type { ReleaseAsset } from "@/lib/github/types";
import {
  archName,
  defaultAsset,
  detectVisitorEnv,
  otherPlatformBuilds,
  PLATFORM_ORDER,
  pickRecommended,
  platformName,
  type VisitorEnv,
} from "@/lib/github/assets";
import { formatBytes, formatNumber } from "@/lib/github/format";
import { catalogText } from "@/lib/github/i18n";
import { useLocale } from "@/components/locale-link";
import { programsCopy, type ProgramsCopy } from "@/content/pages/programs";
import type { Locale } from "@/i18n/config";
import { OsIcon } from "./os-icon";

// The "Скачать" button and the build chooser. The server renders it with a
// neutral default (no OS guess, so no hydration mismatch); after mount the
// browser's OS is detected and the matching build is highlighted. Every link
// is the file's real browser_download_url on GitHub Releases.

const OS_NAMES: Record<NonNullable<VisitorEnv["os"]>, string> = {
  windows: "Windows",
  android: "Android",
  macos: "macOS",
  linux: "Linux",
  ios: "iOS",
};

function fileMeta(asset: ReleaseAsset, locale: Locale, copy: ProgramsCopy): string {
  const parts = [formatBytes(asset.size, locale)];
  if (asset.arch) parts.push(catalogText(archName(asset.arch), locale));
  parts.push(`${formatNumber(asset.downloadCount, locale)} ${copy.count.downloads(asset.downloadCount)}`);
  return parts.join(" · ");
}

export function DownloadPicker({
  assets,
  version,
  programName,
  sourceZipUrl,
  sourceTarUrl,
}: {
  assets: ReleaseAsset[];
  version: string;
  programName: string;
  sourceZipUrl: string;
  sourceTarUrl: string;
}) {
  const locale = useLocale();
  const copy = programsCopy(locale);
  const t = copy.picker;
  const label = (asset: ReleaseAsset) => catalogText(asset.label, locale);
  const note = (asset: ReleaseAsset) => catalogText(asset.note, locale);
  const [env, setEnv] = useState<VisitorEnv | null>(null);
  const listId = useId();

  useEffect(() => {
    let alive = true;
    detectVisitorEnv().then((detected) => {
      if (alive) setEnv(detected);
    });
    return () => {
      alive = false;
    };
  }, []);

  const programs = assets.filter((a) => a.isProgram);
  const extras = assets.filter((a) => !a.isProgram && (a.kind === "aab" || a.kind === "checksum" || a.kind === "other"));
  const recommended = env ? pickRecommended(assets, env) : null;
  const primary = recommended ?? defaultAsset(assets);
  const osName = env?.os ? OS_NAMES[env.os] : null;
  const secondary = otherPlatformBuilds(assets, primary);

  const groups = [
    ...PLATFORM_ORDER.map((p) => ({ key: p, title: platformName(p), platform: p, items: programs.filter((a) => a.platform === p) })),
    { key: "any", title: t.otherBuilds, platform: null, items: programs.filter((a) => a.platform === null) },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="download-picker">
      {primary ? (
        <a
          className="button download-primary"
          href={primary.url}
          aria-label={t.downloadLabel(programName, version, label(primary), formatBytes(primary.size, locale))}
        >
          {primary.platform && <OsIcon platform={primary.platform} size={18} />}
          <span>
            {t.download}
            <small>
              {label(primary).replace(/^(Windows|Android|macOS|Linux) — /, "")} · {formatBytes(primary.size, locale)}
            </small>
          </span>
        </a>
      ) : (
        <p className="programs-muted download-none">{t.noBuilds}</p>
      )}

      {secondary.map((asset) => (
        <a
          key={asset.id}
          className="button download-primary download-secondary"
          href={asset.url}
          aria-label={t.downloadLabel(programName, version, label(asset), formatBytes(asset.size, locale))}
        >
          {asset.platform && <OsIcon platform={asset.platform} size={18} />}
          <span>
            {asset.platform ? t.downloadFor(platformName(asset.platform)) : t.download}
            <small>
              {label(asset).replace(/^(Windows|Android|macOS|Linux) — /, "")} · {formatBytes(asset.size, locale)}
            </small>
          </span>
        </a>
      ))}

      <p className="download-hint" aria-live="polite">
        {recommended && osName
          ? t.recommendFor(osName, env?.arch ? catalogText(archName(env.arch), locale) : "")
          : env && osName && programs.length > 0
            ? t.noBuildFor(osName)
            : null}
      </p>

      <details className="download-choices">
        <summary aria-controls={listId}>
          {t.allFiles(version)}
          <span className="programs-muted"> ({programs.length + extras.length + 2})</span>
        </summary>
        <div id={listId} className="download-groups">
          {groups.map((group) => (
            <section key={group.key} aria-label={group.title}>
              <h4>
                {group.platform && <OsIcon platform={group.platform} size={14} />}
                {group.title}
              </h4>
              <ul>
                {group.items.map((asset) => (
                  <li key={asset.id} className={asset === recommended ? "is-recommended" : undefined}>
                    <a href={asset.url}>
                      <span className="download-label">
                        {label(asset)}
                        {asset === recommended && <em>{t.recommended}</em>}
                      </span>
                      <span className="download-file">{asset.name}</span>
                      <span className="programs-muted">{fileMeta(asset, locale, copy)}</span>
                    </a>
                    {asset.note && <p className="download-note">{note(asset)}</p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {extras.length > 0 && (
            <section aria-label={t.extras}>
              <h4>{t.extras}</h4>
              <ul>
                {extras.map((asset) => (
                  <li key={asset.id}>
                    <a href={asset.url}>
                      <span className="download-label">{label(asset)}</span>
                      <span className="download-file">{asset.name}</span>
                      <span className="programs-muted">{fileMeta(asset, locale, copy)}</span>
                    </a>
                    {asset.note && <p className="download-note">{note(asset)}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section aria-label={t.source}>
            <h4>{t.source}</h4>
            <p className="download-note">{t.sourceNote}</p>
            <ul className="download-source">
              <li>
                <a href={sourceZipUrl}>{t.sourceZip}</a>
              </li>
              <li>
                <a href={sourceTarUrl}>{t.sourceTar}</a>
              </li>
            </ul>
          </section>
        </div>
      </details>
    </div>
  );
}
