import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/chanterelles-usage.jpg.asset.json";
import weightPhoto from "@/assets/chanterelles-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/chanterelles-nutrition.jpg.asset.json";

describe("Лисички грибы сушеные", () => {
  it("replaces champignons on their existing slug", () => {
    expect(getProduct("mushrooms-3")?.title).toBe("Лисички грибы сушеные");
  });
  it("offers the seven supplied weights", () => {
    expect(PRODUCT_DETAILS["mushrooms-3"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["mushrooms-3"]?.nutrition).toEqual({ protein: 22.3, fat: 7.6, carbohydrate: 24, kcal: 261 });
  });
  it("uses the ground porcini gallery order and first photo as preview", () => {
    const product = getProduct("mushrooms-3");
    if (!product) throw new Error("Missing dried porcini");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});