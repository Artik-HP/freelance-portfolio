import Link from "@/components/locale-link";
import type { ShopCategorySlug } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";
import { getShopCategories } from "@/content/shop-locale";
import type { Locale } from "@/i18n/config";

// The shop's own navigation, under the site header: wordmark, catalogue,
// categories. `active` says which entry the current page belongs to.
export type ShopNavActive = "home" | "catalog" | "about" | ShopCategorySlug;

export default function ShopNav({ active, locale }: { active: ShopNavActive; locale: Locale }) {
  const current = (key: ShopNavActive) => (active === key ? "page" : undefined);
  const t = shopCopy[locale].nav;
  return (
    <nav className="shop-nav" aria-label={t.label}>
      {/* translate="no": a browser translator would turn the brand into a word. */}
      <Link href="/shop" className="shop-nav-logo" translate="no" aria-current={current("home")}>
        Lumora
      </Link>
      <ul>
        <li>
          <Link href="/shop/catalog" aria-current={current("catalog")}>
            {t.catalog}
          </Link>
        </li>
        {getShopCategories(locale).map((c) => (
          <li key={c.slug}>
            <Link href={`/shop/category/${c.slug}`} aria-current={current(c.slug)}>
              {c.shortTitle}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/shop/about" aria-current={current("about")}>
            {t.about}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
