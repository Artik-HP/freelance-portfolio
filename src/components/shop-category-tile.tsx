import Image from "next/image";
import Link from "next/link";
import { getCategoryImage, type ShopCategory } from "@/content/shop";

export default function ShopCategoryTile({
  category,
  count,
  sizes = "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px",
}: {
  category: ShopCategory;
  count: number;
  sizes?: string;
}) {
  const image = getCategoryImage(category);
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
        <span className="shop-category-count">{count} товаров ↗</span>
      </div>
    </Link>
  );
}
