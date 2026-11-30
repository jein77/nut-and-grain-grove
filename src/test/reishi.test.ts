import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import productPhoto from "@/assets/reishi-product.jpg.asset.json";
import weightPhoto from "@/assets/reishi-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/reishi-nutrition.jpg.asset.json";

describe("Рейши гриб молотый", () => {
  it("offers the supplied weights", () => {
    expect(PRODUCT_DETAILS["mushrooms-2"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500]);
  });
  it("has the supplied nutrition", () => {
    expect(PRODUCT_DETAILS["mushrooms-2"]?.nutrition).toEqual({ protein: 2.7, fat: 0.25, carbohydrate: 3, kcal: 28 });
  });
  it("has its own catalog and search entry", () => {
    expect(getProduct("mushrooms-2")?.title).toBe("Рейши гриб молотый");
    expect(searchSite("Рейши гриб молотый")[0]?.hash).toBe("product-mushrooms-2");
  });
  it("uses its own gallery with first photo as preview", () => {
    const product = getProduct("mushrooms-2");
    if (!product) throw new Error("Missing lions mane");
    expect(getProductGallery(product).slice(0, 3)).toEqual([productPhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(productPhoto.url);
  });
});