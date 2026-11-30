import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/couscous-usage.jpg.asset.json";
import weightPhoto from "@/assets/couscous-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/couscous-nutrition.jpg.asset.json";

describe("Кускус", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-7"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-7"]?.nutrition).toEqual({ protein: 11, fat: 0.5, carbohydrate: 74, kcal: 350 });
  });
  it("updates the existing product gallery and preview", () => {
    const product = getProduct("grains-7");
    if (!product) throw new Error("Missing couscous");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
    expect(searchSite("Кускус")[0]?.hash).toBe("product-grains-7");
  });
});