import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import paprika from "@/assets/paprika-product.jpg";
import turmeric from "@/assets/turmeric-product.jpg";
import storageInfo from "@/assets/jar-storage.jpg.asset.json";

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

describe("Storage infographic in every product card", () => {
  it("shows the client's storage photo as the last photo of every product", () => {
    for (const product of PRODUCTS) {
      const gallery = getProductGallery(product);
      expect(gallery[gallery.length - 1]).toBe(storageInfo.url);
    }
  });
  it("does not duplicate the storage photo", () => {
    for (const product of PRODUCTS) {
      const gallery = getProductGallery(product);
      expect(gallery.filter((src) => src === storageInfo.url)).toHaveLength(1);
    }
  });
  it("keeps the storage photo out of the catalog preview", () => {
    for (const product of PRODUCTS) {
      expect(getProductPreview(product)).not.toBe(storageInfo.url);
    }
  });
});
