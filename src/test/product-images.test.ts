import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import paprika from "@/assets/paprika-product.jpg";
import turmeric from "@/assets/turmeric-product.jpg";
import storageInfo from "@/assets/jar-storage.jpg.asset.json";
import storageLightInfo from "@/assets/jar-storage-light.jpg.asset.json";
import pepperPackaging from "@/assets/pepper-packaging.jpg";
import gingerPackaging from "@/assets/ginger-packaging.jpg";
import corianderPackaging from "@/assets/coriander-packaging.jpg";
import cuminPackaging from "@/assets/cumin-packaging.jpg";

describe("Product preview photography", () => {
  it("always uses the first detail photo as the catalog preview for every product", () => {
    for (const product of PRODUCTS) {
      expect(getProductPreview(product)).toBe(getProductGallery(product)[0]);
    }
    const paprikaProduct = PRODUCTS.find((p) => p.slug === "spices-1");
    const turmericProduct = PRODUCTS.find((p) => p.slug === "spices-2");
    if (!paprikaProduct || !turmericProduct) throw new Error("Missing spice products");
    expect(getProductPreview(paprikaProduct)).toBe(paprika);
    expect(getProductPreview(turmericProduct)).toBe(turmeric);
    expect(getProductPreview(paprikaProduct)).not.toBe(paprikaProduct.category.image);
  });
});

describe("Storage infographic in product cards", () => {
  // Карточки, где уже есть свой светлый слайд «Удобно хранить».
  const SLUGS_WITH_OWN_SLIDE = [
    "spices-1",
    "spices-2",
    "spices-3",
    "spices-4",
    "spices-5",
    "spices-6",
    "spices-7",
    "spices-10",
    "spices-11",
    "spices-12",
    "spices-13",
    "spices-14",
    "spices-23",
    "spices-27",
    "spices-28",
    "spices-29",
    "spices-30",
    "spices-31",
    "spices-32",
    "spices-33",
    "spices-34",
    "spices-35",
    "spices-36",
  ];

  it("keeps only one storage infographic: cards with their own light slide drop the dark copy", () => {
    for (const slug of SLUGS_WITH_OWN_SLIDE) {
      const product = PRODUCTS.find((p) => p.slug === slug);
      if (!product) throw new Error(`Missing product ${slug}`);
      const gallery = getProductGallery(product);
      expect(gallery.filter((src) => src === storageInfo.url)).toHaveLength(0);
    }
  });

  it("keeps the product's own light storage slide in the card", () => {
    const pepper = PRODUCTS.find((p) => p.slug === "spices-3");
    const ginger = PRODUCTS.find((p) => p.slug === "spices-6");
    if (!pepper || !ginger) throw new Error("Missing spice products");
    expect(getProductGallery(pepper)).toContain(pepperPackaging);
    expect(getProductGallery(ginger)).toContain(gingerPackaging);
  });

  it("adds the light storage photo to the coriander and cumin cards", () => {
    for (const [slug, ownSlide] of [
      ["spices-13", corianderPackaging],
      ["spices-14", cuminPackaging],
    ] as const) {
      const product = PRODUCTS.find((p) => p.slug === slug);
      if (!product) throw new Error(`Missing product ${slug}`);
      const gallery = getProductGallery(product);
      expect(gallery).toHaveLength(4);
      expect(gallery[gallery.length - 1]).toBe(storageLightInfo.url);
      expect(gallery).not.toContain(ownSlide);
      expect(gallery.filter((src) => src === storageInfo.url)).toHaveLength(0);
    }
  });

  it("adds the light storage photo to cards that have no storage slide of their own", () => {
    for (const product of PRODUCTS) {
      if (SLUGS_WITH_OWN_SLIDE.includes(product.slug)) continue;
      const gallery = getProductGallery(product);
      expect(gallery[gallery.length - 1]).toBe(storageLightInfo.url);
    }
  });

  it("never repeats the storage photo", () => {
    for (const product of PRODUCTS) {
      const gallery = getProductGallery(product);
      expect(gallery.filter((src) => src === storageInfo.url).length).toBeLessThanOrEqual(1);
      expect(gallery.filter((src) => src === storageLightInfo.url).length).toBeLessThanOrEqual(1);
    }
  });

  it("keeps the storage photo out of the catalog preview", () => {
    for (const product of PRODUCTS) {
      expect(getProductPreview(product)).not.toBe(storageInfo.url);
      expect(getProductPreview(product)).not.toBe(storageLightInfo.url);
    }
  });
});
