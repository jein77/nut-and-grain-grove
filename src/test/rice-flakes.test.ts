import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/rice-flakes-usage.jpg.asset.json";
import weightPhoto from "@/assets/rice-flakes-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/rice-flakes-nutrition.jpg.asset.json";

describe("Рисовые хлопья", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-8"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-8"]?.nutrition).toEqual({ protein: 7, fat: 1, carbohydrate: 74, kcal: 340 });
  });
  it("replaces the existing pasta product and preserves its search anchor", () => {
    expect(getProduct("grains-8")?.title).toBe("Рисовые хлопья");
    expect(searchSite("Рисовые хлопья")[0]?.hash).toBe("product-grains-8");
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("grains-8");
    if (!product) throw new Error("Missing rice flakes");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});