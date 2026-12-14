"use client";
import { useEffect, useId, useState } from "react";
import type { ReleaseAsset } from "@/lib/github/types";
import {
  archName,
  defaultAsset,
  detectVisitorEnv,
  PLATFORM_ORDER,
  pickRecommended,
  platformName,
  type VisitorEnv,
} from "@/lib/github/assets";
import { formatBytes, formatNumber, plural } from "@/lib/github/format";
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

function fileMeta(asset: ReleaseAsset): string {
  const parts = [formatBytes(asset.size)];
  if (asset.arch) parts.push(archName(asset.arch));
  parts.push(`${formatNumber(asset.downloadCount)} ${plural(asset.downloadCount, ["скачивание", "скачивания", "скачиваний"])}`);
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

  const groups = [
    ...PLATFORM_ORDER.map((p) => ({ key: p, title: platformName(p), platform: p, items: programs.filter((a) => a.platform === p) })),
    { key: "any", title: "Другие сборки", platform: null, items: programs.filter((a) => a.platform === null) },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="download-picker">
      {primary ? (
        <a
          className="button download-primary"
          href={primary.url}
          aria-label={`Скачать ${programName} ${version}: ${primary.label}, ${formatBytes(primary.size)}`}
        >
          {primary.platform && <OsIcon platform={primary.platform} size={18} />}
          <span>
            Скачать
            <small>
              {primary.label.replace(/^(Windows|Android|macOS|Linux) — /, "")} · {formatBytes(primary.size)}
            </small>
          </span>
        </a>
      ) : (
        <p className="programs-muted download-none">В этом релизе нет готовых сборок — только исходный код.</p>
      )}

      <p className="download-hint" aria-live="polite">
        {recommended && osName
          ? `Рекомендуем для ${osName}${env?.arch ? ` (${archName(env.arch)})` : ""}.`
          : env && osName && programs.length > 0
            ? `Сборки для ${osName} нет — выберите подходящую ниже.`
            : null}
      </p>

      <details className="download-choices">
        <summary aria-controls={listId}>
          Все файлы версии {version}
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
                        {asset.label}
                        {asset === recommended && <em> — рекомендуем</em>}
                      </span>
                      <span className="download-file">{asset.name}</span>
                      <span className="programs-muted">{fileMeta(asset)}</span>
                    </a>
                    {asset.note && <p className="download-note">{asset.note}</p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {extras.length > 0 && (
            <section aria-label="Дополнительные файлы">
              <h4>Дополнительные файлы</h4>
              <ul>
                {extras.map((asset) => (
                  <li key={asset.id}>
                    <a href={asset.url}>
                      <span className="download-label">{asset.label}</span>
                      <span className="download-file">{asset.name}</span>
                      <span className="programs-muted">{fileMeta(asset)}</span>
                    </a>
                    {asset.note && <p className="download-note">{asset.note}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section aria-label="Исходный код">
            <h4>Исходный код</h4>
            <p className="download-note">Архивы, которые GitHub создаёт автоматически. Это код проекта, а не готовая программа.</p>
            <ul className="download-source">
              <li>
                <a href={sourceZipUrl}>Исходный код (.zip)</a>
              </li>
              <li>
                <a href={sourceTarUrl}>Исходный код (.tar.gz)</a>
              </li>
            </ul>
          </section>
        </div>
      </details>
    </div>
  );
}
