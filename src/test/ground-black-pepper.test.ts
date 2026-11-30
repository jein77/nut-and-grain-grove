import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/black-pepper-ground-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/black-pepper-ground-properties.jpg.asset.json";
import weightPhoto from "@/assets/black-pepper-ground-weight.jpg.asset.json";
import storagePhoto from "@/assets/pepper-packaging.jpg";

describe("Перец черный молотый", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-34"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-34"]?.nutrition).toEqual({ protein: 14.7, fat: 3, carbohydrate: 41.6, kcal: 252 });
  });
  it("uses the four-pepper gallery order and first image as preview", () => {
    const product = getProduct("spices-34");
    if (!product) throw new Error("Missing ground black pepper");
    expect(product.title).toBe("Перец черный молотый");
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, storagePhoto, weightPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});