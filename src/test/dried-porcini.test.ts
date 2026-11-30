import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/dried-porcini-new-dishes.jpg.asset.json";
import weightPhoto from "@/assets/dried-porcini-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/dried-porcini-nutrition.jpg.asset.json";

describe("Гриб белый сушеный", () => {
  it("offers the seven supplied weights", () => {
    expect(PRODUCT_DETAILS["mushrooms-1"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["mushrooms-1"]?.nutrition).toEqual({ protein: 30, fat: 6.8, carbohydrate: 27.9, kcal: 286 });
  });
  it("uses the ground porcini gallery order and first photo as preview", () => {
    const product = getProduct("mushrooms-1");
    if (!product) throw new Error("Missing dried porcini");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});