import Link from "next/link";
import { shopCategories, type ShopCategorySlug } from "@/content/shop";

// The shop's own navigation, under the site header: wordmark, catalogue,
// categories. `active` says which entry the current page belongs to.
export type ShopNavActive = "home" | "catalog" | "about" | ShopCategorySlug;

export default function ShopNav({ active }: { active: ShopNavActive }) {
  const current = (key: ShopNavActive) => (active === key ? "page" : undefined);
  return (
    <nav className="shop-nav" aria-label="Навигация магазина">
      {/* translate="no": a browser translator would turn the brand into a word. */}
      <Link href="/shop" className="shop-nav-logo" translate="no" aria-current={current("home")}>
        Lumora
      </Link>
      <ul>
        <li>
          <Link href="/shop/catalog" aria-current={current("catalog")}>
            Каталог
          </Link>
        </li>
        {shopCategories.map((c) => (
          <li key={c.slug}>
            <Link href={`/shop/category/${c.slug}`} aria-current={current(c.slug)}>
              {c.shortTitle}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/shop/about" aria-current={current("about")}>
            О магазине
          </Link>
        </li>
      </ul>
    </nav>
  );
}
