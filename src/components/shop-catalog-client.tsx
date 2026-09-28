"use client";
import { useMemo, useState } from "react";
import ShopProductCard from "@/components/shop-product-card";
import { shopCategories, type ShopCategorySlug, type ShopProduct } from "@/content/shop";

type SortKey = "default" | "price-asc" | "price-desc" | "name";
type CategoryFilter = ShopCategorySlug | "all";

export default function ShopCatalogClient({ products }: { products: ShopProduct[] }) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [sort, setSort] = useState<SortKey>("default");

  const visible = useMemo(() => {
    const list = category === "all" ? products : products.filter((p) => p.category === category);
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    return sorted;
  }, [products, category, sort]);

  return (
    <>
      <div className="shop-filter-bar">
        <div className="shop-filter-chips" role="group" aria-label="Фильтр по категории">
          <button
            type="button"
            className={"shop-filter-chip" + (category === "all" ? " is-active" : "")}
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
          >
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
        </div>
        <select
          className="shop-sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          aria-label="Сортировка товаров"
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="name">По названию</option>
        </select>
      </div>
      <div className="shop-grid">
        {visible.map((p) => (
          <ShopProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
