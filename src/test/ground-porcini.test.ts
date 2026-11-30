import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/ground-porcini-usage.jpg.asset.json";
import weightPhoto from "@/assets/ground-porcini-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/ground-porcini-nutrition.jpg.asset.json";

describe("Гриб белый молотый", () => {
  it("offers the nine supplied weights", () => {
    expect(PRODUCT_DETAILS["mushrooms-5"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500, 750, 1000]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["mushrooms-5"]?.nutrition).toEqual({ protein: 30.3, fat: 14.3, carbohydrate: 9, kcal: 286 });
  });
  it("adds a separate product with its own search anchor", () => {
    expect(getProduct("mushrooms-5")?.title).toBe("Гриб белый молотый");
    expect(getProduct("mushrooms-1")?.title).toBe("Белые грибы сушёные");
    expect(searchSite("Гриб белый молотый")[0]?.hash).toBe("product-mushrooms-5");
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("mushrooms-5");
    if (!product) throw new Error("Missing ground porcini");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});