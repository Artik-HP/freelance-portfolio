import Link from "next/link";
import ShopProductVisual from "@/components/shop-product-visual";
import { getShopCategory, type ShopProduct } from "@/content/shop";

export default function ShopProductCard({ product }: { product: ShopProduct }) {
  const category = getShopCategory(product.category);
  return (
    <Link href={`/shop/product/${product.slug}`} className="shop-card">
      {product.badge && <span className="shop-card-badge">{product.badge}</span>}
      <ShopProductVisual product={product} />
      <div className="shop-card-body">
        {category && <p className="shop-card-category">{category.shortTitle}</p>}
        <h3>{product.name}</h3>
        <p className="shop-card-desc">{product.shortDescription}</p>
        <div className="shop-card-footer">
          <span className="shop-card-price">{product.price} ₴</span>
          <span className="shop-card-volume">{product.volume}</span>
        </div>
      </div>
    </Link>
  );
}
