"use client";
import { useMemo, useState } from "react";
import ShopProductCard from "@/components/shop-product-card";
import { shopCategories, type ShopCardData, type ShopCategorySlug } from "@/content/shop";

type SortKey = "default" | "popular" | "price-asc" | "price-desc" | "name";
type CategoryFilter = ShopCategorySlug | "all";
type Badge = NonNullable<ShopCardData["badge"]>;
type BadgeFilter = Badge | "all";

// «ё» and «е» are the same letter for anyone typing in a search box.
const normalize = (s: string) => s.toLowerCase().replaceAll("ё", "е");

const categoryTitle = new Map(shopCategories.map((c) => [c.slug, c.title]));
const badgeRank = (p: ShopCardData) => (p.badge === "Бестселлер" ? 0 : p.badge === "Новинка" ? 1 : 2);

export default function ShopCatalogClient({ products }: { products: ShopCardData[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [badge, setBadge] = useState<BadgeFilter>("all");
  const [sort, setSort] = useState<SortKey>("default");

  // What each product is searched by: name, blurb, category, highlights, volume.
  const index = useMemo(
    () =>
      products.map((p) => ({
        p,
        haystack: normalize([p.name, p.shortDescription, categoryTitle.get(p.category) ?? "", p.highlights.join(" "), p.volume].join(" ")),
      })),
    [products],
  );

  const visible = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    const list = index
      .filter(({ p, haystack }) => (category === "all" || p.category === category) && (badge === "all" || p.badge === badge) && words.every((w) => haystack.includes(w)))
      .map(({ p }) => p);
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    else if (sort === "popular") list.sort((a, b) => badgeRank(a) - badgeRank(b));
    return list;
  }, [index, query, category, badge, sort]);

  const filtered = query.trim() !== "" || category !== "all" || badge !== "all";
  const reset = () => {
    setQuery("");
    setCategory("all");
    setBadge("all");
  };
  const toggleBadge = (b: Badge) => setBadge((cur) => (cur === b ? "all" : b));

  return (
    <>
      <div className="shop-toolbar" role="search">
        <div className="shop-toolbar-row">
          <label className="shop-search">
            <span className="sr-only">Поиск по каталогу</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск: крем, аромат, объём…"
              autoComplete="off"
              enterKeyHint="search"
            />
          </label>
          <label className="shop-sort">
            <span className="sr-only">Сортировка товаров</span>
            <select className="shop-sort-select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              <option value="default">По умолчанию</option>
              <option value="popular">Сначала популярные</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="name">По названию</option>
            </select>
          </label>
        </div>

        <div className="shop-filter-chips" role="group" aria-label="Фильтр по категории">
          <button type="button" className={"shop-filter-chip" + (category === "all" ? " is-active" : "")} aria-pressed={category === "all"} onClick={() => setCategory("all")}>
            Все категории
          </button>
          {shopCategories.map((c) => (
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
          {(["Бестселлер", "Новинка"] as const).map((b) => (
            <button key={b} type="button" className={"shop-filter-chip is-badge" + (badge === b ? " is-active" : "")} aria-pressed={badge === b} onClick={() => toggleBadge(b)}>
              {b === "Бестселлер" ? "Бестселлеры" : "Новинки"}
            </button>
          ))}
        </div>

        <p className="shop-results" role="status">
          {visible.length === products.length ? `Всего товаров: ${products.length}` : `Найдено: ${visible.length} из ${products.length}`}
          {filtered && (
            <button type="button" className="shop-reset" onClick={reset}>
              Сбросить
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
          <p className="shop-empty-title">Ничего не найдено</p>
          <p>В демо-каталоге нет товаров по такому запросу. Попробуйте другое слово или сбросьте фильтры.</p>
          <button type="button" className="shop-ghost-button" onClick={reset}>
            Сбросить фильтры
          </button>
        </div>
      )}
    </>
  );
}
