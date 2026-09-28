import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/header";
import ShopProductVisual from "@/components/shop-product-visual";
import ShopProductCard from "@/components/shop-product-card";
import { getRelatedProducts, getShopCategory, getShopProduct, shopProducts } from "@/content/shop";

export function generateStaticParams() {
  return shopProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getShopProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.shortDescription };
}

export default async function ShopProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getShopProduct(slug);
  if (!product) notFound();
  const category = getShopCategory(product.category);
  const related = getRelatedProducts(product);

  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro">
        <nav className="shop-breadcrumb" aria-label="Хлебные крошки">
          <Link href="/shop">Магазин</Link>
          <span aria-hidden="true">/</span>
          {category && (
            <>
              <Link href={`/shop/category/${category.slug}`}>{category.title}</Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span>{product.name}</span>
        </nav>
        <div className="shop-product-layout">
          <div className="shop-product-visual-lg">
            {product.badge && <span className="shop-card-badge">{product.badge}</span>}
            <ShopProductVisual product={product} />
          </div>
          <div className="shop-product-info">
            {category && <p className="eyebrow">{category.title.toUpperCase()}</p>}
            <h1>{product.name}</h1>
            <div className="shop-product-price-row">
              <span className="shop-product-price">{product.price} ₴</span>
              <span className="shop-product-volume">{product.volume}</span>
            </div>
            <p>{product.description}</p>
            <ul className="shop-product-highlights">
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="shop-disclaimer">
              Демо-товар: цена и объём условные, оформление заказа не реализовано.
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <>
            <h2 className="shop-related-heading">Похожие товары</h2>
            <div className="shop-grid">
              {related.map((p) => (
                <ShopProductCard key={p.slug} product={p} />
              ))}
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
