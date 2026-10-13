import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header, Footer } from "@/components/header";
import Reveal from "@/components/reveal";
import ShopCategoryTile from "@/components/shop-category-tile";
import ShopNav from "@/components/shop-nav";
import ShopProductCard from "@/components/shop-product-card";
import {
  getProductsByCategory,
  shopBrand,
  shopCategories,
  shopHeroImage,
  shopProducts,
  toCardData,
} from "@/content/shop";
import { getSiteUrl } from "@/lib/site";

const description =
  "Демонстрационный интернет-магазин косметики Lumora — учебный проект для портфолио: каталог, карточки с галереей, поиск и фильтры. Вымышленный бренд, реальных продаж и оплаты нет.";

export const metadata: Metadata = {
  title: "Магазин (демо)",
  description,
  // Relative image URLs need metadataBase, which the root layout sets only once
  // SITE_URL is configured — until then there are no social previews.
  openGraph: getSiteUrl()
    ? { title: "Lumora — демо-магазин косметики", description, images: [{ url: shopHeroImage.src, width: shopHeroImage.width, height: shopHeroImage.height, alt: shopHeroImage.alt }] }
    : undefined,
};

const bestsellers = shopProducts.filter((p) => p.badge === "Бестселлер").map(toCardData);
const novelties = shopProducts.filter((p) => p.badge === "Новинка").map(toCardData);

// What a visitor can verify by clicking around: the numbers come from the data.
const facts = [
  { value: shopProducts.length, label: "товаров" },
  { value: shopCategories.length, label: "категорий" },
  { value: shopProducts.length * 3, label: "картинок товаров" },
];

export default function ShopHome() {
  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro shop-page">
        <ShopNav active="home" />

        <section className="shop-hero" aria-labelledby="shop-title">
          <div className="shop-hero-copy">
            <span className="shop-badge">Демонстрационный проект</span>
            <h1 id="shop-title" translate="no">
              {shopBrand.name}
            </h1>
            <p className="lead">{shopBrand.tagline}.</p>
            <p>{shopBrand.lede}</p>
            <div className="actions">
              <Link className="button" href="/shop/catalog">
                Смотреть каталог ↗
              </Link>
              <Link className="plain-link" href="/shop/about">
                О магазине
              </Link>
            </div>
            <ul className="shop-facts" aria-label="Состав демо-каталога">
              {facts.map((f) => (
                <li key={f.label}>
                  <strong>{f.value}</strong> {f.label}
                </li>
              ))}
            </ul>
            <div className="shop-disclaimer">{shopBrand.disclaimer}</div>
          </div>
          <div className="shop-hero-art">
            <Image
              src={shopHeroImage.src}
              alt={shopHeroImage.alt}
              width={shopHeroImage.width}
              height={shopHeroImage.height}
              sizes="(max-width: 900px) 92vw, 600px"
              preload
            />
          </div>
        </section>

        <Reveal className="shop-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">КАТЕГОРИИ</p>
              <h2>Что в каталоге</h2>
            </div>
            <Link className="plain-link" href="/shop/catalog">
              Весь каталог ↗
            </Link>
          </div>
          <div className="shop-category-grid">
            {shopCategories.map((c) => (
              <ShopCategoryTile key={c.slug} category={c} count={getProductsByCategory(c.slug).length} />
            ))}
          </div>
        </Reveal>

        <Reveal className="shop-section">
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
            {bestsellers.map((p) => (
              <ShopProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Reveal>

        <Reveal className="shop-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">НОВИНКИ</p>
              <h2>Недавно «появились» на витрине</h2>
            </div>
          </div>
          <div className="shop-grid shop-grid-4">
            {novelties.map((p) => (
              <ShopProductCard key={p.slug} product={p} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 280px" />
            ))}
          </div>
        </Reveal>

        <Reveal className="shop-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ЧТО ВНУТРИ ДЕМО</p>
              <h2>Как устроен этот магазин</h2>
            </div>
          </div>
          <div className="shop-inside">
            <article>
              <h3>Каталог из одного файла</h3>
              <p>
                30 товаров и 6 категорий описаны в <code>src/content/shop.ts</code>. Все 39 страниц раздела
                собираются из него через <code>generateStaticParams</code> — без ручной вёрстки каждой карточки.
              </p>
            </article>
            <article>
              <h3>Картинки — 3D-рендеры, сделанные кодом</h3>
              <p>
                Упаковка, стекло, жидкость и свет собраны в three.js и отрисованы скриптом{" "}
                <code>scripts/shop-art</code>. Никаких стоковых фото и нейросетей: товаров не существует, и фото
                чужой косметики выдавало бы её за продукцию Lumora.
              </p>
            </article>
            <article>
              <h3>Поиск и фильтры без перезагрузки</h3>
              <p>
                В каталоге поиск по названию и составу, фильтр по категории и бейджу и сортировка работают на
                клиенте, а второй ракурс карточки подгружается только при наведении.
              </p>
            </article>
          </div>
          <p className="shop-inside-note">
            Нужен рабочий магазин — с корзиной, оплатой и админкой?{" "}
            <Link className="plain-link" href="/contact">
              Это можно обсудить
            </Link>
            .
          </p>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
