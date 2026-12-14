import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/locale-link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/header";
import ShopNav from "@/components/shop-nav";
import ShopProductCard from "@/components/shop-product-card";
import { shopCategories, toCardData } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";
import { getCategoryImage, getProductsByCategory, getShopCategories, getShopCategory } from "@/content/shop-locale";
import { getLocale, pageMetadata } from "@/i18n/server";

// Called once per language: the parent [lang] segment supplies `lang`.
export function generateStaticParams() {
  return shopCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/category/[slug]">): Promise<Metadata> {
  const locale = await getLocale(params);
  const { slug } = await params;
  const category = getShopCategory(slug, locale);
  if (!category) return {};
  return pageMetadata(locale, `/shop/category/${category.slug}`, { title: category.title, description: category.description });
}

export default async function ShopCategoryPage({ params }: PageProps<"/[lang]/shop/category/[slug]">) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const category = getShopCategory(slug, locale);
  if (!category) notFound();
  const t = shopCopy[locale];
  const products = getProductsByCategory(category.slug, locale).map(toCardData);
  const image = getCategoryImage(category, locale);
  const others = getShopCategories(locale).filter((c) => c.slug !== category.slug);

  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro shop-page">
        <ShopNav active={category.slug} locale={locale} />
        <nav className="shop-breadcrumb" aria-label={t.breadcrumb}>
          <Link href="/shop">{t.shop}</Link>
          <span aria-hidden="true">/</span>
          <span>{category.title}</span>
        </nav>

        <header className="shop-category-hero" style={{ "--hue": category.hue } as React.CSSProperties}>
          <div className="shop-category-hero-copy">
            <p className="eyebrow">{t.category.eyebrow}</p>
            <h1>{category.title}</h1>
            <p className="lead">{category.description}</p>
            <p className="shop-category-hero-count">{t.category.count(products.length)}</p>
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

        <h2 className="sr-only">{t.category.productsOf(category.title)}</h2>
        <div className="shop-grid">
          {products.map((p, i) => (
            <ShopProductCard key={p.slug} product={p} eager={i < 5} />
          ))}
        </div>

        <nav className="shop-more" aria-label={t.category.others}>
          <p className="eyebrow">{t.category.moreEyebrow}</p>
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
                {t.allCatalog}
              </Link>
            </li>
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
