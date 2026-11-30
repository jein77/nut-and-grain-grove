import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/orzo-usage.jpg.asset.json";
import weightPhoto from "@/assets/orzo-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/orzo-nutrition.jpg.asset.json";

describe("Орзо", () => {
  it("offers all six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-3"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-3"]?.nutrition).toEqual({ protein: 14.5, fat: 1.6, carbohydrate: 69.5, kcal: 356 });
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("grains-3");
    if (!product) throw new Error("Missing orzo");
    expect(product.title).toBe("Орзо");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});