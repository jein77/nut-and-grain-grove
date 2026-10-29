import packaging from "@/assets/packaging-easyopen.jpg";
import jar from "@/assets/jar-1000.png";
import storageInfo from "@/assets/jar-storage.jpg.asset.json";
import paprikaProduct from "@/assets/paprika-product.jpg";
import paprikaSpice from "@/assets/paprika-spice.jpg";
import paprikaPackaging from "@/assets/paprika-packaging.jpg";
import turmericProduct from "@/assets/turmeric-product.jpg";
import turmericSpice from "@/assets/turmeric-spice.jpg";
import turmericPackaging from "@/assets/turmeric-packaging.jpg";
import turmericWeight from "@/assets/turmeric-weight.jpg";
import pepperProduct from "@/assets/pepper-product.jpg";
import pepperSpice from "@/assets/pepper-spice.jpg";
import pepperPackaging from "@/assets/pepper-packaging.jpg";
import pepperWeight from "@/assets/pepper-weight.jpg";
import onionProduct from "@/assets/onion-product.jpg";
import onionPackaging from "@/assets/onion-packaging.jpg";
import onionWeight from "@/assets/onion-weight.jpg";
import seasoningProduct from "@/assets/seasoning-product.jpg";
import seasoningSpice from "@/assets/seasoning-spice.jpg";
import seasoningPackaging from "@/assets/seasoning-packaging.jpg";
import seasoningWeight from "@/assets/seasoning-weight.jpg";

import garlicProduct from "@/assets/garlic-product.jpg";
import garlicUsage from "@/assets/garlic-usage.jpg";
import garlicGranules from "@/assets/garlic-granules.jpg";
import garlicPackaging from "@/assets/garlic-packaging.jpg";
import gingerProduct from "@/assets/ginger-product.jpg";
import gingerSpice from "@/assets/ginger-spice.jpg";
import gingerGranules from "@/assets/ginger-granules.jpg";
import gingerPackaging from "@/assets/ginger-packaging.jpg";
import hmeliProduct from "@/assets/hmeli-product.jpg";
import hmeliSpice from "@/assets/hmeli-spice.jpg";
import hmeliGranules from "@/assets/hmeli-granules.jpg";
import hmeliPackaging from "@/assets/hmeli-packaging.jpg";
import cloveProduct from "@/assets/clove-product.jpg";
import cloveSpice from "@/assets/clove-spice.jpg";
import cloveWeight from "@/assets/clove-weight.jpg";
import clovePackaging from "@/assets/clove-packaging.jpg";
import mustardProduct from "@/assets/mustard-product.jpg";
import mustardSpice from "@/assets/mustard-spice.jpg";
import mustardWeight from "@/assets/mustard-weight.jpg";
import mustardPackaging from "@/assets/mustard-packaging.jpg";
import corianderProduct from "@/assets/coriander-product.jpg";
import corianderSpice from "@/assets/coriander-spice.jpg";
import corianderUsage from "@/assets/coriander-usage.jpg";
import cuminProduct from "@/assets/cumin-product.jpg";
import cuminSpice from "@/assets/cumin-spice.jpg";
import cuminUsage from "@/assets/cumin-usage.jpg";
import cuminPackaging from "@/assets/cumin-packaging.jpg";

const STORAGE_PHOTO = storageInfo.url;

// Слайд «Удобно хранить» в светлом стиле самого товара. Если он уже есть в
// галерее, тёмную версию той же инфографики не добавляем — в карточке остаётся
// одна такая фотография.
const LIGHT_STORAGE_SLIDES = new Set<string>([
  paprikaPackaging,
  turmericPackaging,
  pepperPackaging,
  onionPackaging,
  seasoningPackaging,
  garlicPackaging,
  gingerPackaging,
  hmeliPackaging,
  clovePackaging,
  mustardPackaging,
  cuminPackaging,
]);

const PRODUCT_GALLERIES: Record<string, [string, ...string[]]> = {
  "spices-14": [cuminProduct, cuminSpice, cuminUsage, cuminPackaging],
  "spices-13": [corianderProduct, corianderSpice, corianderUsage],
  "spices-12": [mustardProduct, mustardSpice, mustardWeight, mustardPackaging],
  "spices-11": [cloveProduct, cloveSpice, cloveWeight, clovePackaging],
  "spices-5": [garlicProduct, garlicUsage, garlicGranules, garlicPackaging],
  "spices-1": [paprikaProduct, paprikaSpice, paprikaPackaging],
  "spices-2": [turmericProduct, turmericSpice, turmericPackaging, turmericWeight],
  "spices-3": [pepperProduct, pepperSpice, pepperPackaging, pepperWeight],
  "spices-4": [onionProduct, onionWeight, onionPackaging],
  "spices-10": [seasoningProduct, seasoningSpice, seasoningPackaging, seasoningWeight],
  "spices-6": [gingerProduct, gingerSpice, gingerGranules, gingerPackaging],
  "spices-7": [hmeliProduct, hmeliSpice, hmeliGranules, hmeliPackaging],
};

type ProductImageSource = { slug: string; category: { image: string } };

// Товары, у которых фото «Удобно хранить» в карточке быть не должно.
const NO_STORAGE_SLUGS = new Set<string>(["spices-13"]);

export function getProductGallery(product: ProductImageSource): [string, ...string[]] {
  const base = PRODUCT_GALLERIES[product.slug] ?? [product.category.image, packaging, jar];
  if (NO_STORAGE_SLUGS.has(product.slug)) return base;
  const hasStorageSlide =
    base.includes(STORAGE_PHOTO) || base.some((src) => LIGHT_STORAGE_SLIDES.has(src));
  return hasStorageSlide ? base : ([...base, STORAGE_PHOTO] as [string, ...string[]]);
}

export function getProductPreview(product: ProductImageSource): string {
  return getProductGallery(product)[0];
}
