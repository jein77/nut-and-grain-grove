import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/cayenne-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/cayenne-properties.jpg.asset.json";
import weightPhoto from "@/assets/cayenne-weight.jpg.asset.json";
import storagePhoto from "@/assets/pepper-packaging.jpg";

describe("Перец Кайенский", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-33"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-33"]?.nutrition).toEqual({ protein: 12, fat: 17, carbohydrate: 29, kcal: 320 });
  });
  it("uses the four-pepper gallery order and first image as preview", () => {
    const product = getProduct("spices-33");
    if (!product) throw new Error("Missing cayenne");
    expect(product.title).toBe("Перец Кайенский");
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, storagePhoto, weightPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});