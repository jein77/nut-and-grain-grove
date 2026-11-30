import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/oat-flakes-usage.jpg.asset.json";
import weightPhoto from "@/assets/oat-flakes-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/oat-flakes-nutrition.jpg.asset.json";

describe("Геркулес. Хлопья овсяные", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-11"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-11"]?.nutrition).toEqual({ protein: 12, fat: 6, carbohydrate: 62, kcal: 360 });
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("grains-11");
    if (!product) throw new Error("Missing oat flakes");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
    expect(searchSite("Геркулес")[0]?.hash).toBe("product-grains-11");
  });
});