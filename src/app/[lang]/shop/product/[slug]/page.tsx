import type { Metadata } from "next";
import Link from "@/components/locale-link";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/header";
import ShopCopyLink from "@/components/shop-copy-link";
import ShopGallery from "@/components/shop-gallery";
import ShopNav from "@/components/shop-nav";
import ShopProductCard from "@/components/shop-product-card";
import { shopProducts, toCardData } from "@/content/shop";
import { shopCopy } from "@/content/shop-i18n";
import { formatPrice, getProductImages, getRelatedProducts, getShopCategory, getShopProduct } from "@/content/shop-locale";
import { getLocale, pageMetadata } from "@/i18n/server";
import { getSiteUrl } from "@/lib/site";

// Called once per language: the parent [lang] segment supplies `lang`.
export function generateStaticParams() {
  return shopProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/product/[slug]">): Promise<Metadata> {
  const locale = await getLocale(params);
  const { slug } = await params;
  const product = getShopProduct(slug, locale);
  if (!product) return {};
  const [hero] = getProductImages(product, locale);
  const base = pageMetadata(locale, `/shop/product/${product.slug}`, { title: product.name, description: product.shortDescription });
  return {
    ...base,
    // Only once SITE_URL is set (see the root layout's metadataBase).
    openGraph: getSiteUrl()
      ? {
          ...base.openGraph,
          title: shopCopy[locale].product.ogTitle(product.name),
          description: product.shortDescription,
          images: [{ url: hero.src, width: hero.width, height: hero.height, alt: hero.alt }],
        }
      : base.openGraph,
  };
}

export default async function ShopProductPage({ params }: PageProps<"/[lang]/shop/product/[slug]">) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const product = getShopProduct(slug, locale);
  if (!product) notFound();
  const t = shopCopy[locale];
  const category = getShopCategory(product.category, locale);
  const images = getProductImages(product, locale);
  const related = getRelatedProducts(product, locale).map(toCardData);

  return (
    <>
      <Header />
      <main data-page="shop" className="section page-intro shop-page">
        <ShopNav active={product.category} locale={locale} />
        <nav className="shop-breadcrumb" aria-label={t.breadcrumb}>
          <Link href="/shop">{t.shop}</Link>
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
            {category && <p className="eyebrow">{category.title.toLocaleUpperCase(locale)}</p>}
            <h1>{product.name}</h1>
            <div className="shop-product-price-row">
              <span className="shop-product-price">{formatPrice(product.price, locale)}</span>
              <span className="shop-product-volume">{product.volume}</span>
              {product.badge && <span className="shop-card-badge is-inline">{t.badges[product.badge]}</span>}
            </div>
            <p className="lead shop-product-lead">{product.shortDescription}</p>
            <p>{product.description}</p>
            <ul className="shop-product-highlights">
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <div className="shop-product-actions">
              <Link className="button" href="/order">
                {t.product.discuss}
              </Link>
              <ShopCopyLink />
            </div>

            <div className="shop-accordion">
              <details open>
                <summary>{t.product.usage}</summary>
                <p>{product.usage}</p>
              </details>
              <details>
                <summary>{t.product.whatTitle}</summary>
                <p>{t.product.what}</p>
              </details>
            </div>

            <div className="shop-disclaimer">{t.product.disclaimer}</div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="shop-related" aria-labelledby="related-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.product.relatedEyebrow}</p>
                <h2 id="related-title">{t.product.relatedTitle}</h2>
              </div>
              <Link className="plain-link" href="/shop/catalog">
                {t.allCatalog}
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
