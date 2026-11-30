import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/ptitim-usage.jpg.asset.json";
import weightPhoto from "@/assets/ptitim-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/ptitim-nutrition.jpg.asset.json";

describe("Птитим", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-4"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-4"]?.nutrition).toEqual({ protein: 10.3, fat: 1, carbohydrate: 74, kcal: 345.3 });
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("grains-4");
    if (!product) throw new Error("Missing ptitim");
    expect(product.title).toBe("Птитим");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});