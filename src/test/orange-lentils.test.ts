import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/orange-lentils-usage.jpg.asset.json";
import weightPhoto from "@/assets/orange-lentils-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/orange-lentils-nutrition.jpg.asset.json";

describe("Чечевица оранжевая", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["salt-1"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["salt-1"]?.nutrition).toEqual({ protein: 24, fat: 1, carbohydrate: 51, kcal: 310 });
  });
  it("replaces food salt at its existing slug and search anchor", () => {
    expect(getProduct("salt-1")?.title).toBe("Чечевица оранжевая");
    expect(searchSite("Чечевица оранжевая")[0]?.hash).toBe("product-salt-1");
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("salt-1");
    if (!product) throw new Error("Missing orange lentils");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});