import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/dried-tomato-usage-v2.jpg.asset.json";
import weightPhoto from "@/assets/dried-tomato-weight-v2.jpg.asset.json";
import nutritionPhoto from "@/assets/dried-tomato-nutrition-v2.jpg.asset.json";

describe("Томаты сушеные", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-35"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-35"]?.nutrition).toEqual({ protein: 12, fat: 2, carbohydrate: 41, kcal: 230 });
  });
  it("uses the fennel-style gallery order and first image as preview", () => {
    const product = getProduct("spices-35");
    if (!product) throw new Error("Missing fennel");
    expect(product.title).toBe("Томаты сушеные");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});
