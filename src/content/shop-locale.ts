// The Lumora demo catalogue in the visitor's language. shop.ts holds the data
// (Russian texts, prices, hues); this module lays the Ukrainian or English texts
// over it and builds the picture descriptions. Pages and components import from
// here; shop.ts itself stays import-free for scripts/shop-art.

import { intlLocales, type Locale } from "@/i18n/config";
import {
  SHOP_ART,
  getRelatedProducts as relatedSlugs,
  shopBrand,
  shopCategories,
  shopProducts,
  type ShopCategory,
  type ShopCategorySlug,
  type ShopImage,
  type ShopProduct,
} from "@/content/shop";
import { shopBrandText, shopCategoryText, shopCopy } from "@/content/shop-i18n";
import { productTextEn, productTextUk, type ShopProductText } from "@/content/shop-catalog-i18n";

export function getShopBrand(locale: Locale) {
  return { ...shopBrand, ...shopBrandText[locale] };
}

export function getShopCategories(locale: Locale): ShopCategory[] {
  const text = shopCategoryText[locale];
  return text ? shopCategories.map((c) => ({ ...c, ...text[c.slug] })) : shopCategories;
}

export function getShopCategory(slug: string, locale: Locale): ShopCategory | undefined {
  return getShopCategories(locale).find((c) => c.slug === slug);
}

const PRODUCT_TEXT: Partial<Record<Locale, Record<string, ShopProductText>>> = { uk: productTextUk, en: productTextEn };

// Volumes are mostly "50 мл"; the few word-volumes are spelled out.
const VOLUME_WORDS: Partial<Record<Locale, [RegExp, string][]>> = {
  uk: [[/оттенков/, "відтінків"], [/палочки/, "палички"], [/предмета/, "предмети"]],
  en: [[/оттенков/, "shades"], [/палочки/, "sticks"], [/предмета/, "items"], [/мл/, "ml"], [/(\d) г$/, "$1 g"]],
};

function localizeVolume(volume: string, locale: Locale): string {
  return (VOLUME_WORDS[locale] ?? []).reduce((v, [from, to]) => v.replace(from, to), volume);
}

function localizeProduct(p: ShopProduct, locale: Locale): ShopProduct {
  if (locale === "ru") return p;
  return { ...p, ...PRODUCT_TEXT[locale]?.[p.slug], volume: localizeVolume(p.volume, locale) };
}

export function getShopProducts(locale: Locale): ShopProduct[] {
  return shopProducts.map((p) => localizeProduct(p, locale));
}

export function getShopProduct(slug: string, locale: Locale): ShopProduct | undefined {
  const product = shopProducts.find((p) => p.slug === slug);
  return product && localizeProduct(product, locale);
}

export function getProductsByCategory(category: ShopCategorySlug, locale: Locale): ShopProduct[] {
  return getShopProducts(locale).filter((p) => p.category === category);
}

/** "Похожие товары" (see shop.ts) in the given language. */
export function getRelatedProducts(product: ShopProduct, locale: Locale, limit = 4): ShopProduct[] {
  return relatedSlugs(product, limit).map((p) => localizeProduct(p, locale));
}

/** Prices are illustrative hryvnias in every language; only the digit grouping changes. */
export function formatPrice(price: number, locale: Locale): string {
  return `${price.toLocaleString(intlLocales[locale])} ₴`;
}

// ---------------------------------------------------------------- pictures

export function getShopHeroImage(locale: Locale): ShopImage {
  return { src: `${SHOP_ART}/hero.webp`, width: 1250, height: 1000, ...shopCopy[locale].images.hero };
}

/** `category` comes already in the wanted language (getShopCategories). */
export function getCategoryImage(category: ShopCategory, locale: Locale): ShopImage {
  return {
    src: `${SHOP_ART}/categories/${category.slug}.webp`,
    width: 1200,
    height: 900,
    alt: shopCopy[locale].images.categoryAlt(category.title),
    label: category.shortTitle,
  };
}

// The three shots of every product (see scripts/shop-art/main.js, VIEWS).
// A gift set's third shot is taken from above rather than beside a carton.
export function getProductImages(product: Pick<ShopProduct, "slug" | "name" | "category">, locale: Locale): ShopImage[] {
  const t = shopCopy[locale].images;
  const views = [t.views.general, t.views.closeUp, product.category === "gifts" ? t.views.top : t.views.box];
  return views.map(([label, alt], i) => ({
    src: `${SHOP_ART}/products/${product.slug}-${i + 1}.webp`,
    width: 1000,
    height: 1250,
    alt: t.productAlt(product.name, alt),
    label,
  }));
}
