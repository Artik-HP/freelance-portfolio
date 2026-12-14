"use client";
import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import type { Platform, ProjectStatus } from "@/lib/github/types";
import { platformName, PLATFORM_ORDER } from "@/lib/github/assets";
import { useLocale } from "@/components/locale-link";
import { programsCopy } from "@/content/pages/programs";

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

// Labels: src/content/pages/programs.ts, in the page's language.
const SORTS: SortKey[] = ["updated", "release", "downloads", "stars"];
const STATUS_FILTER: ProjectStatus[] = ["stable", "rc", "beta", "alpha", "prerelease", "no-releases", "archived"];

const compare: Record<SortKey, (a: CatalogItem, b: CatalogItem) => number> = {
  updated: (a, b) => b.updatedAt.localeCompare(a.updatedAt),
  stars: (a, b) => b.stars - a.stars || b.updatedAt.localeCompare(a.updatedAt),
  downloads: (a, b) => b.downloads - a.downloads || b.updatedAt.localeCompare(a.updatedAt),
  // Projects without releases go last, newest activity first among them.
  release: (a, b) =>
    (b.lastReleaseAt ?? "").localeCompare(a.lastReleaseAt ?? "") || b.updatedAt.localeCompare(a.updatedAt),
};

export function CatalogBrowser({ items, cards }: { items: CatalogItem[]; cards: Record<string, ReactNode> }) {
  const locale = useLocale();
  const copy = programsCopy(locale);
  const t = copy.browser;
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
  const statuses = useMemo(() => STATUS_FILTER.filter((key) => items.some((i) => i.status === key)), [items]);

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
      <form className="catalog-filters" role="search" aria-label={t.form} onSubmit={(e) => e.preventDefault()}>
        <label className="catalog-search">
          <span>{t.search}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            autoComplete="off"
          />
        </label>
        <label>
          <span>{t.system}</span>
          <select value={os} onChange={(e) => setOs(e.target.value as Platform | "")}>
            <option value="">{t.anySystem}</option>
            {platforms.map((p) => (
              <option key={p} value={p}>
                {platformName(p)}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{t.language}</span>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="">{t.anyLanguage}</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{t.releases}</span>
          <select value={releases} onChange={(e) => setReleases(e.target.value as "" | "with" | "without")}>
            <option value="">{t.allProjects}</option>
            <option value="with">{t.withReleases}</option>
            <option value="without">{t.withoutReleases}</option>
          </select>
        </label>
        <label>
          <span>{t.status}</span>
          <select value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus | "")}>
            <option value="">{t.anyStatus}</option>
            {statuses.map((key) => (
              <option key={key} value={key}>
                {t.statuses[key]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{t.sort}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            {SORTS.map((key) => (
              <option key={key} value={key}>
                {t.sorts[key]}
              </option>
            ))}
          </select>
        </label>
      </form>

      <div className="catalog-summary">
        <p aria-live="polite">
          {t.shown(visible.length, copy.count.projects(visible.length), items.length)}
        </p>
        {filtered && (
          <button type="button" className="catalog-reset" onClick={reset}>
            {t.reset}
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="programs-grid">{visible.map((item) => <div key={item.name}>{cards[item.name]}</div>)}</div>
      ) : (
        <div className="catalog-empty">
          <p>{t.nothing}</p>
          <button type="button" className="button button-ghost" onClick={reset}>
            {t.showAll}
          </button>
        </div>
      )}
    </div>
  );
}
