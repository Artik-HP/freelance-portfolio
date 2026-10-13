import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/header";
import ShopCopyLink from "@/components/shop-copy-link";
import ShopGallery from "@/components/shop-gallery";
import ShopNav from "@/components/shop-nav";
import ShopProductCard from "@/components/shop-product-card";
import {
  formatPrice,
  getProductImages,
  getRelatedProducts,
  getShopCategory,
  getShopProduct,
  shopProducts,
  toCardData,
} from "@/content/shop";
import { getSiteUrl } from "@/lib/site";

export function generateStaticParams() {
  return shopProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getShopProduct(slug);
  if (!product) return {};
  const [hero] = getProductImages(product);
  return {
    title: product.name,
    description: product.shortDescription,
    // Only once SITE_URL is set (see the root layout's metadataBase).
    openGraph: getSiteUrl()
      ? { title: `${product.name} — Lumora (демо)`, description: product.shortDescription, images: [{ url: hero.src, width: hero.width, height: hero.height, alt: hero.alt }] }
      : undefined,
  };
}

export default async function ShopProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getShopProduct(slug);
  if (!product) notFound();
  const category = getShopCategory(product.category);
  const images = getProductImages(product);
  const related = getRelatedProducts(product).map(toCardData);

  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro shop-page">
        <ShopNav active={product.category} />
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

        <div className="shop-product-layout" style={{ "--hue": product.hue } as React.CSSProperties}>
          <ShopGallery images={images} hue={product.hue} />

          <div className="shop-product-info">
            {category && <p className="eyebrow">{category.title.toUpperCase()}</p>}
            <h1>{product.name}</h1>
            <div className="shop-product-price-row">
              <span className="shop-product-price">{formatPrice(product.price)}</span>
              <span className="shop-product-volume">{product.volume}</span>
              {product.badge && <span className="shop-card-badge is-inline">{product.badge}</span>}
            </div>
            <p className="lead shop-product-lead">{product.shortDescription}</p>
            <p>{product.description}</p>
            <ul className="shop-product-highlights">
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <div className="shop-product-actions">
              <Link className="button" href="/contact">
                Нужен такой магазин? Обсудить ↗
              </Link>
              <ShopCopyLink />
            </div>

            <div className="shop-accordion">
              <details open>
                <summary>Как применять</summary>
                <p>{product.usage}</p>
              </details>
              <details>
                <summary>Что это за товар</summary>
                <p>
                  Страница демонстрационного магазина вымышленного бренда: название, цена, объём, описание и способ
                  применения придуманы для витрины, а картинки — 3D-иллюстрации, созданные кодом. Физического товара
                  не существует.
                </p>
              </details>
            </div>

            <div className="shop-disclaimer">Демо-товар: цена и объём условные, корзины и оформления заказа нет.</div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="shop-related" aria-labelledby="related-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">ПОДБОРКА</p>
                <h2 id="related-title">Похожие товары</h2>
              </div>
              <Link className="plain-link" href="/shop/catalog">
                Весь каталог ↗
              </Link>
            </div>
            <div className="shop-grid shop-grid-4">
              {related.map((p) => (
                <ShopProductCard key={p.slug} product={p} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px" />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
