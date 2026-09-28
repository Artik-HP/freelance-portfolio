import Link from "next/link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/header";
import ShopProductCard from "@/components/shop-product-card";
import { getProductsByCategory, getShopCategory, shopCategories } from "@/content/shop";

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
  const products = getProductsByCategory(category.slug);

  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro">
        <nav className="shop-breadcrumb" aria-label="Хлебные крошки">
          <Link href="/shop">Магазин</Link>
          <span aria-hidden="true">/</span>
          <span>{category.title}</span>
        </nav>
        <p className="eyebrow">КАТЕГОРИЯ</p>
        <h1>{category.title}</h1>
        <p className="lead">{category.description}</p>
        <div className="shop-grid">
          {products.map((p) => (
            <ShopProductCard key={p.slug} product={p} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
