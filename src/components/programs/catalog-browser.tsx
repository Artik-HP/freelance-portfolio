"use client";
import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import type { Platform, ProjectStatus } from "@/lib/github/types";
import { platformName, PLATFORM_ORDER } from "@/lib/github/assets";
import { plural } from "@/lib/github/format";

// Search, filters and sorting over the catalog. The cards themselves are
// rendered on the server (changelogs included) and handed in as `cards`; this
// component only decides which of them to show and in what order.

export interface CatalogItem {
  name: string;
  /** Lower-cased name + description for the search box. */
  haystack: string;
  language: string | null;
  platforms: Platform[];
  hasReleases: boolean;
  status: ProjectStatus;
  updatedAt: string;
  stars: number;
  downloads: number;
  lastReleaseAt: string | null;
}

type SortKey = "updated" | "stars" | "downloads" | "release";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "updated", label: "По дате обновления" },
  { key: "release", label: "По дате последнего релиза" },
  { key: "downloads", label: "По количеству скачиваний" },
  { key: "stars", label: "По популярности (звёзды)" },
];

const STATUS_FILTER: { key: ProjectStatus; label: string }[] = [
  { key: "stable", label: "Стабильная версия" },
  { key: "rc", label: "Release Candidate" },
  { key: "beta", label: "Бета" },
  { key: "alpha", label: "Альфа" },
  { key: "prerelease", label: "Предварительная" },
  { key: "no-releases", label: "Без релизов" },
  { key: "archived", label: "Архивные" },
];

const compare: Record<SortKey, (a: CatalogItem, b: CatalogItem) => number> = {
  updated: (a, b) => b.updatedAt.localeCompare(a.updatedAt),
  stars: (a, b) => b.stars - a.stars || b.updatedAt.localeCompare(a.updatedAt),
  downloads: (a, b) => b.downloads - a.downloads || b.updatedAt.localeCompare(a.updatedAt),
  // Projects without releases go last, newest activity first among them.
  release: (a, b) =>
    (b.lastReleaseAt ?? "").localeCompare(a.lastReleaseAt ?? "") || b.updatedAt.localeCompare(a.updatedAt),
};

export function CatalogBrowser({ items, cards }: { items: CatalogItem[]; cards: Record<string, ReactNode> }) {
  const [query, setQuery] = useState("");
  const [os, setOs] = useState<Platform | "">("");
  const [language, setLanguage] = useState("");
  const [releases, setReleases] = useState<"" | "with" | "without">("");
  const [status, setStatus] = useState<ProjectStatus | "">("");
  const [sort, setSort] = useState<SortKey>("updated");
  const deferredQuery = useDeferredValue(query);

  const languages = useMemo(
    () => [...new Set(items.map((i) => i.language).filter((l): l is string => !!l))].sort((a, b) => a.localeCompare(b)),
    [items],
  );
  const platforms = useMemo(() => PLATFORM_ORDER.filter((p) => items.some((i) => i.platforms.includes(p))), [items]);
  const statuses = useMemo(() => STATUS_FILTER.filter((s) => items.some((i) => i.status === s.key)), [items]);

  const visible = useMemo(() => {
    const words = deferredQuery.toLowerCase().split(/\s+/).filter(Boolean);
    return items
      .filter(
        (item) =>
          words.every((w) => item.haystack.includes(w)) &&
          (!os || item.platforms.includes(os)) &&
          (!language || item.language === language) &&
          (!releases || (releases === "with") === item.hasReleases) &&
          (!status || item.status === status),
      )
      .sort(compare[sort]);
  }, [items, deferredQuery, os, language, releases, status, sort]);

  const filtered = query || os || language || releases || status;
  const reset = () => {
    setQuery("");
    setOs("");
    setLanguage("");
    setReleases("");
    setStatus("");
  };

  return (
    <div className="catalog-browser">
      <form className="catalog-filters" role="search" aria-label="Поиск и фильтры программ" onSubmit={(e) => e.preventDefault()}>
        <label className="catalog-search">
          <span>Поиск</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Название или описание"
            autoComplete="off"
          />
        </label>
        <label>
          <span>Система</span>
          <select value={os} onChange={(e) => setOs(e.target.value as Platform | "")}>
            <option value="">Любая</option>
            {platforms.map((p) => (
              <option key={p} value={p}>
                {platformName(p)}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Язык</span>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="">Любой</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Релизы</span>
          <select value={releases} onChange={(e) => setReleases(e.target.value as "" | "with" | "without")}>
            <option value="">Все проекты</option>
            <option value="with">Есть релизы</option>
            <option value="without">Без релизов</option>
          </select>
        </label>
        <label>
          <span>Статус</span>
          <select value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus | "")}>
            <option value="">Любой</option>
            {statuses.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Сортировка</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </form>

      <div className="catalog-summary">
        <p aria-live="polite">
          Показано {visible.length} {plural(visible.length, ["проект", "проекта", "проектов"])} из {items.length}
        </p>
        {filtered && (
          <button type="button" className="catalog-reset" onClick={reset}>
            Сбросить фильтры
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="programs-grid">{visible.map((item) => <div key={item.name}>{cards[item.name]}</div>)}</div>
      ) : (
        <div className="catalog-empty">
          <p>По этим условиям ничего не найдено.</p>
          <button type="button" className="button button-ghost" onClick={reset}>
            Показать все проекты
          </button>
        </div>
      )}
    </div>
  );
}
