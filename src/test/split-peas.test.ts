import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/split-peas-usage.jpg.asset.json";
import weightPhoto from "@/assets/split-peas-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/split-peas-nutrition.jpg.asset.json";

describe("Горох колотый", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-10"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-10"]?.nutrition).toEqual({ protein: 11, fat: 8.2, carbohydrate: 67, kcal: 370 });
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("grains-10");
    if (!product) throw new Error("Missing split peas");
    expect(product.title).toBe("Горох колотый");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
    expect(searchSite("Горох колотый")[0]?.hash).toBe("product-grains-10");
  });
});