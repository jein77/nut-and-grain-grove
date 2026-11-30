import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/dried-tomato-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/dried-tomato-properties.jpg.asset.json";
import weightPhoto from "@/assets/dried-tomato-weight.jpg.asset.json";
import storagePhoto from "@/assets/pepper-packaging.jpg";

describe("Томаты сушеные", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-35"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-35"]?.nutrition).toEqual({ protein: 12, fat: 2, carbohydrate: 41, kcal: 230 });
  });
  it("uses the four-pepper gallery order and first image as preview", () => {
    const product = getProduct("spices-35");
    if (!product) throw new Error("Missing ground black pepper");
    expect(product.title).toBe("Томаты сушеные");
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, storagePhoto, weightPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});