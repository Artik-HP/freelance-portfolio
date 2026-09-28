import Link from "next/link";
import { Header, Footer } from "@/components/header";
import ShopCatalogClient from "@/components/shop-catalog-client";
import { shopProducts } from "@/content/shop";

export const metadata = {
  title: "Каталог",
  description: "Все товары демо-магазина Lumora на одной странице: фильтр по категории и сортировка.",
};

export default function ShopCatalog() {
  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro">
        <nav className="shop-breadcrumb" aria-label="Хлебные крошки">
          <Link href="/shop">Магазин</Link>
          <span aria-hidden="true">/</span>
          <span>Каталог</span>
        </nav>
        <p className="eyebrow">ВЕСЬ АССОРТИМЕНТ</p>
        <h1>Каталог — {shopProducts.length} товаров</h1>
        <ShopCatalogClient products={shopProducts} />
      </main>
      <Footer />
    </>
  );
}
