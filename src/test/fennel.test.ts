import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/fennel-usage.jpg.asset.json";
import weightPhoto from "@/assets/fennel-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/fennel-nutrition.jpg.asset.json";

describe("Фенхель сушеный", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-36"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-36"]?.nutrition).toEqual({ protein: 10, fat: 3, carbohydrate: 66, kcal: 311 });
  });
  it("uses the roasted-peanut gallery order and first image as preview", () => {
    const product = getProduct("spices-36");
    if (!product) throw new Error("Missing fennel");
    expect(product.title).toBe("Фенхель сушеный");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});
