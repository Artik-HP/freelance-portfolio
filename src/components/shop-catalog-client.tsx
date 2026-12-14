"use client";
import { useMemo, useState } from "react";
import { useLocale } from "@/components/locale-link";
import ShopProductCard from "@/components/shop-product-card";
import { badgeRank, type ShopBadge, type ShopCardData, type ShopCategorySlug } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";
import { getShopCategories } from "@/content/shop-locale";
import { intlLocales } from "@/i18n/config";

type SortKey = "default" | "popular" | "price-asc" | "price-desc" | "name";
type CategoryFilter = ShopCategorySlug | "all";
type BadgeFilter = ShopBadge | "all";
const SORTS: SortKey[] = ["default", "popular", "price-asc", "price-desc", "name"];
const BADGES: ShopBadge[] = ["bestseller", "new"];

// «ё» and «е» are the same letter for anyone typing in a search box; so are
// the Ukrainian apostrophe’s two spellings.
const normalize = (s: string) => s.toLowerCase().replaceAll("ё", "е").replaceAll("’", "'");

export default function ShopCatalogClient({ products }: { products: ShopCardData[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [badge, setBadge] = useState<BadgeFilter>("all");
  const [sort, setSort] = useState<SortKey>("default");
  const locale = useLocale();
  const t = shopCopy[locale].catalog;
  const badgeLabels = shopCopy[locale].badgeFilters;
  const categories = useMemo(() => getShopCategories(locale), [locale]);

  // What each product is searched by: name, blurb, category, highlights, volume.
  const index = useMemo(() => {
    const categoryTitle = new Map(categories.map((c) => [c.slug, c.title]));
    return products.map((p) => ({
      p,
      haystack: normalize([p.name, p.shortDescription, categoryTitle.get(p.category) ?? "", p.highlights.join(" "), p.volume].join(" ")),
    }));
  }, [products, categories]);

  const visible = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    const list = index
      .filter(({ p, haystack }) => (category === "all" || p.category === category) && (badge === "all" || p.badge === badge) && words.every((w) => haystack.includes(w)))
      .map(({ p }) => p);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, intlLocales[locale]));
    else if (sort === "popular") list.sort((a, b) => badgeRank(a) - badgeRank(b));
    return list;
  }, [index, query, category, badge, sort, locale]);

  const filtered = query.trim() !== "" || category !== "all" || badge !== "all";
  const reset = () => {
    setQuery("");
    setCategory("all");
    setBadge("all");
  };
  const toggleBadge = (b: ShopBadge) => setBadge((cur) => (cur === b ? "all" : b));

  return (
    <>
      <div className="shop-toolbar" role="search">
        <div className="shop-toolbar-row">
          <label className="shop-search">
            <span className="sr-only">{t.searchLabel}</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              autoComplete="off"
              enterKeyHint="search"
            />
          </label>
          <label className="shop-sort">
            <span className="sr-only">{t.sortLabel}</span>
            <select className="shop-sort-select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              {SORTS.map((key) => (
                <option key={key} value={key}>
                  {t.sorts[key]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="shop-filter-chips" role="group" aria-label={t.categoryFilter}>
          <button type="button" className={"shop-filter-chip" + (category === "all" ? " is-active" : "")} aria-pressed={category === "all"} onClick={() => setCategory("all")}>
            {t.allCategories}
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={"shop-filter-chip" + (category === c.slug ? " is-active" : "")}
              aria-pressed={category === c.slug}
              onClick={() => setCategory(c.slug)}
            >
              {c.shortTitle}
            </button>
          ))}
          <span className="shop-filter-divider" aria-hidden="true" />
          {BADGES.map((b) => (
            <button key={b} type="button" className={"shop-filter-chip is-badge" + (badge === b ? " is-active" : "")} aria-pressed={badge === b} onClick={() => toggleBadge(b)}>
              {badgeLabels[b]}
            </button>
          ))}
        </div>

        <p className="shop-results" role="status">
          {visible.length === products.length ? t.total(products.length) : t.found(visible.length, products.length)}
          {filtered && (
            <button type="button" className="shop-reset" onClick={reset}>
              {t.reset}
            </button>
          )}
        </p>
      </div>

      {visible.length > 0 ? (
        <div className="shop-grid">
          {visible.map((p, i) => (
            <ShopProductCard key={p.slug} product={p} eager={i < 5} />
          ))}
        </div>
      ) : (
        <div className="shop-empty">
          <p className="shop-empty-title">{t.emptyTitle}</p>
          <p>{t.emptyText}</p>
          <button type="button" className="shop-ghost-button" onClick={reset}>
            {t.resetFilters}
          </button>
        </div>
      )}
    </>
  );
}
