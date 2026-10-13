import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/header";
import ShopNav from "@/components/shop-nav";
import ShopProductCard from "@/components/shop-product-card";
import { getCategoryImage, getProductsByCategory, getShopCategory, shopCategories, toCardData } from "@/content/shop";

export function generateStaticParams() {
  return shopCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getShopCategory(slug);
  if (!category) return {};
  return { title: category.title, description: category.description };
}

export default async function ShopCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getShopCategory(slug);
  if (!category) notFound();
  const products = getProductsByCategory(category.slug).map(toCardData);
  const image = getCategoryImage(category);
  const others = shopCategories.filter((c) => c.slug !== category.slug);

  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro shop-page">
        <ShopNav active={category.slug} />
        <nav className="shop-breadcrumb" aria-label="Хлебные крошки">
          <Link href="/shop">Магазин</Link>
          <span aria-hidden="true">/</span>
          <span>{category.title}</span>
        </nav>

        <header className="shop-category-hero" style={{ "--hue": category.hue } as React.CSSProperties}>
          <div className="shop-category-hero-copy">
            <p className="eyebrow">КАТЕГОРИЯ</p>
            <h1>{category.title}</h1>
            <p className="lead">{category.description}</p>
            <p className="shop-category-hero-count">{products.length} товаров в категории</p>
          </div>
          <div className="shop-category-hero-art">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 900px) 92vw, 560px"
              preload
            />
          </div>
        </header>

        <h2 className="sr-only">Товары категории «{category.title}»</h2>
        <div className="shop-grid">
          {products.map((p, i) => (
            <ShopProductCard key={p.slug} product={p} eager={i < 5} />
          ))}
        </div>

        <nav className="shop-more" aria-label="Другие категории">
          <p className="eyebrow">ЕЩЁ В КАТАЛОГЕ</p>
          <ul>
            {others.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop/category/${c.slug}`} style={{ "--hue": c.hue } as React.CSSProperties}>
                  {c.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/shop/catalog" className="is-all">
                Весь каталог ↗
              </Link>
            </li>
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
