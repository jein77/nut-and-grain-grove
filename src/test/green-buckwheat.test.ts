import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/green-buckwheat-usage.jpg.asset.json";
import weightPhoto from "@/assets/green-buckwheat-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/green-buckwheat-nutrition.jpg.asset.json";

describe("Гречка зеленая", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-12"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-12"]?.nutrition).toEqual({ protein: 13, fat: 3, carbohydrate: 68, kcal: 350 });
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("grains-12");
    if (!product) throw new Error("Missing green buckwheat");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
    expect(searchSite("Гречка зеленая")[0]?.hash).toBe("product-grains-12");
  });
  it("preserves the existing buckwheat product separately", () => {
    expect(getProduct("grains-6")?.title).toBe("Гречка");
    expect(getProduct("grains-12")?.slug).toBe("grains-12");
  });
});