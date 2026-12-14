import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { Header, Footer } from "@/components/header";
import ShopCatalogClient from "@/components/shop-catalog-client";
import ShopNav from "@/components/shop-nav";
import { toCardData } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";
import { getShopProducts } from "@/content/shop-locale";
import { getLocale, pageMetadata } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/catalog">): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = shopCopy[locale].catalog;
  return pageMetadata(locale, "/shop/catalog", { title: t.metaTitle, description: t.metaDescription });
}

export default async function ShopCatalog({ params }: PageProps<"/[lang]/shop/catalog">) {
  const locale = await getLocale(params);
  const t = shopCopy[locale];
  const products = getShopProducts(locale).map(toCardData);
  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro shop-page">
        <ShopNav active="catalog" locale={locale} />
        <nav className="shop-breadcrumb" aria-label={t.breadcrumb}>
          <Link href="/shop">{t.shop}</Link>
          <span aria-hidden="true">/</span>
          <span>{t.catalog.title}</span>
        </nav>
        <p className="eyebrow">{t.catalog.eyebrow}</p>
        <h1>{t.catalog.title}</h1>
        <p className="lead shop-page-lead">{t.catalog.lead(products.length)}</p>
        {/* the cards are h3: without an h2 the outline would jump from h1 straight to h3 */}
        <h2 className="sr-only">{t.catalog.listHeading}</h2>
        <ShopCatalogClient products={products} />
      </main>
      <Footer />
    </>
  );
}
