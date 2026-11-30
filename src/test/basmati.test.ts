import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/basmati-usage.jpg.asset.json";
import weightPhoto from "@/assets/basmati-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/basmati-nutrition.jpg.asset.json";

describe("Басмати рис", () => {
  it("has all requested requested weights", () => {
    expect(PRODUCT_DETAILS["grains-5"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-5"]?.nutrition).toEqual({ protein: 7, fat: 0.5, carbohydrate: 79, kcal: 350 });
  });
  it("uses the roasted-peanut gallery order and first image as preview", () => {
    const product = getProduct("grains-5");
    if (!product) throw new Error("Missing basmati");
    expect(product.title).toBe("Басмати рис");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});
