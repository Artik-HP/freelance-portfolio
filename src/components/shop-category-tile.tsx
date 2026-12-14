import Image from "next/image";
import Link from "@/components/locale-link";
import type { ShopCategory } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";
import { getCategoryImage } from "@/content/shop-locale";
import type { Locale } from "@/i18n/config";

export default function ShopCategoryTile({
  category,
  count,
  locale,
  sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px",
}: {
  category: ShopCategory;
  count: number;
  locale: Locale;
  sizes?: string;
}) {
  const image = getCategoryImage(category, locale);
  return (
    <Link
      href={`/shop/category/${category.slug}`}
      className="shop-category-tile"
      style={{ "--hue": category.hue } as React.CSSProperties}
    >
      <div className="shop-category-media">
        {/* alt="": the heading below names the category */}
        <Image src={image.src} alt="" fill sizes={sizes} className="shop-category-img" />
      </div>
      <div className="shop-category-info">
        <h3>{category.title}</h3>
        <p>{category.description}</p>
        <span className="shop-category-count">{shopCopy[locale].count(count)} ↗</span>
      </div>
    </Link>
  );
}
