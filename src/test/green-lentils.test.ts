import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/green-lentils-usage.jpg.asset.json";
import weightPhoto from "@/assets/green-lentils-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/green-lentils-nutrition.jpg.asset.json";

describe("Чечевица зеленая", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-6"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-6"]?.nutrition).toEqual({ protein: 20, fat: 1, carbohydrate: 55, kcal: 330 });
  });
  it("replaces buckwheat at its existing slug without changing green buckwheat", () => {
    expect(getProduct("grains-6")?.title).toBe("Чечевица зеленая");
    expect(getProduct("grains-12")?.title).toBe("Гречка зеленая");
    expect(searchSite("Чечевица зеленая")[0]?.hash).toBe("product-grains-6");
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("grains-6");
    if (!product) throw new Error("Missing green lentils");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});