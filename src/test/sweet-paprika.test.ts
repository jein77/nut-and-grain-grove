import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/sweet-paprika-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/sweet-paprika-properties.jpg.asset.json";
import weightPhoto from "@/assets/sweet-paprika-weight.jpg.asset.json";
import storagePhoto from "@/assets/clove-packaging.jpg";

describe("Паприка сладкая", () => {
  it("is added as a separate product alongside red paprika", () => {
    expect(getProduct("spices-29")?.title).toBe("Паприка сладкая");
    expect(getProduct("spices-1")?.title).toBe("Паприка красная");
  });

  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-29"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });

  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-29"]?.nutrition).toEqual({ protein: 15, fat: 13, carbohydrate: 35, kcal: 320 });
  });

  it("uses the clove-style gallery and derives the preview from its first photo", () => {
    const product = getProduct("spices-29");
    if (!product) throw new Error("Missing sweet paprika");
    expect(getProductPreview(product)).toBe(usagePhoto.url);
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, weightPhoto.url, storagePhoto]);
  });
});
