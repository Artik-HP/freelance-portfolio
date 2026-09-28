import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import ShopCategoryTile from "@/components/shop-category-tile";
import ShopProductCard from "@/components/shop-product-card";
import { getProductsByCategory, shopBrand, shopCategories, shopProducts } from "@/content/shop";

export const metadata = {
  title: "Магазин (демо)",
  description:
    "Демонстрационный интернет-магазин косметики Lumora — учебный проект для портфолио: каталог, карточки и страницы товаров. Вымышленный бренд, реальных продаж и оплаты нет.",
};

const featured = shopProducts.filter((p) => p.badge === "Бестселлер");

export default function ShopHome() {
  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro dot-grid">
        <Reveal className="stack">
          <div className="shop-intro">
            <span className="shop-badge">Демонстрационный проект</span>
            <h1>{shopBrand.name}</h1>
            <p className="lead">{shopBrand.tagline}.</p>
            <p>{shopBrand.story}</p>
            <div className="shop-disclaimer">{shopBrand.disclaimer}</div>
            <div className="actions">
              <Link className="button" href="/shop/catalog">
                Смотреть каталог ↗
              </Link>
              <Link className="plain-link" href="/shop/about">
                О магазине
              </Link>
            </div>
          </div>

          <div>
            <div className="section-heading">
              <div>
                <p className="eyebrow">КАТЕГОРИИ</p>
                <h2>Что в каталоге</h2>
              </div>
            </div>
            <div className="shop-category-grid">
              {shopCategories.map((c) => (
                <ShopCategoryTile key={c.slug} category={c} count={getProductsByCategory(c.slug).length} />
              ))}
            </div>
          </div>

          <div>
            <div className="section-heading">
              <div>
                <p className="eyebrow">БЕСТСЕЛЛЕРЫ</p>
                <h2>Популярное в демо-каталоге</h2>
              </div>
              <Link className="plain-link" href="/shop/catalog">
                Все {shopProducts.length} товаров ↗
              </Link>
            </div>
            <div className="shop-grid">
              {featured.map((p) => (
                <ShopProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
