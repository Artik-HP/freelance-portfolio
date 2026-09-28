import Link from "next/link";
import type { ShopCategory } from "@/content/shop";

export default function ShopCategoryTile({
  category,
  count,
}: {
  category: ShopCategory;
  count: number;
}) {
  return (
    <Link href={`/shop/category/${category.slug}`} className="shop-category-tile">
      <h3>{category.title}</h3>
      <p>{category.description}</p>
      <span className="shop-category-count">{count} товаров ↗</span>
    </Link>
  );
}
