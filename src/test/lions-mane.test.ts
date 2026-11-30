import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import productPhoto from "@/assets/lions-mane-product.jpg.asset.json";
import weightPhoto from "@/assets/lions-mane-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/lions-mane-nutrition.jpg.asset.json";

describe("Ежовик Гребенчатый молотый", () => {
  it("offers the supplied weights", () => {
    expect(PRODUCT_DETAILS["mushrooms-6"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500]);
  });
  it("has the supplied nutrition", () => {
    expect(PRODUCT_DETAILS["mushrooms-6"]?.nutrition).toEqual({ protein: 2.8, fat: 0.1, carbohydrate: 1.9, kcal: 20 });
  });
  it("has its own catalog and search entry", () => {
    expect(getProduct("mushrooms-6")?.title).toBe("Ежовик Гребенчатый молотый");
    expect(searchSite("Ежовик")[0]?.hash).toBe("product-mushrooms-6");
  });
  it("uses its own gallery with first photo as preview", () => {
    const product = getProduct("mushrooms-6");
    if (!product) throw new Error("Missing lions mane");
    expect(getProductGallery(product).slice(0, 3)).toEqual([productPhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(productPhoto.url);
  });
});