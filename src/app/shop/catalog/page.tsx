import Link from "next/link";
import { Header, Footer } from "@/components/header";
import ShopCatalogClient from "@/components/shop-catalog-client";
import ShopNav from "@/components/shop-nav";
import { shopProducts, toCardData } from "@/content/shop";

export const metadata = {
  title: "Каталог",
  description: "Все товары демо-магазина Lumora на одной странице: поиск, фильтр по категории и бейджу, сортировка.",
};

const products = shopProducts.map(toCardData);

export default function ShopCatalog() {
  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro shop-page">
        <ShopNav active="catalog" />
        <nav className="shop-breadcrumb" aria-label="Хлебные крошки">
          <Link href="/shop">Магазин</Link>
          <span aria-hidden="true">/</span>
          <span>Каталог</span>
        </nav>
        <p className="eyebrow">ВЕСЬ АССОРТИМЕНТ</p>
        <h1>Каталог</h1>
        <p className="lead shop-page-lead">
          {shopProducts.length} товаров вымышленного бренда: ищите по названию или составу, фильтруйте по категории и сортируйте как в настоящем магазине.
        </p>
        {/* the cards are h3: without an h2 the outline would jump from h1 straight to h3 */}
        <h2 className="sr-only">Поиск и список товаров</h2>
        <ShopCatalogClient products={products} />
      </main>
      <Footer />
    </>
  );
}
