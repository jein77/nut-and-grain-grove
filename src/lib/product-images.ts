import packaging from "@/assets/packaging-easyopen.jpg";
import jar from "@/assets/jar-1000.png";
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

const PRODUCT_GALLERIES: Record<string, [string, ...string[]]> = {
  "spices-1": [paprikaProduct, paprikaSpice, paprikaPackaging],
  "spices-2": [turmericProduct, turmericSpice, turmericPackaging, turmericWeight],
  "spices-3": [pepperProduct, pepperSpice, pepperPackaging, pepperWeight],
};

type ProductImageSource = { slug: string; category: { image: string } };

export function getProductGallery(product: ProductImageSource): [string, ...string[]] {
  return PRODUCT_GALLERIES[product.slug] ?? [product.category.image, packaging, jar];
}

export function getProductPreview(product: ProductImageSource): string {
  return getProductGallery(product)[0];
}