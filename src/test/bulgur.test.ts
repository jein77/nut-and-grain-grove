import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/bulgur-usage.jpg.asset.json";
import weightPhoto from "@/assets/bulgur-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/bulgur-nutrition.jpg.asset.json";

describe("Булгур", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-1"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-1"]?.nutrition).toEqual({ protein: 14, fat: 1, carbohydrate: 72, kcal: 360 });
  });
  it("uses the basmati gallery order and its first photo as the catalog preview", () => {
    const product = getProduct("grains-1");
    if (!product) throw new Error("Missing bulgur");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});