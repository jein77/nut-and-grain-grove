import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import productPhoto from "@/assets/maitake-product.jpg.asset.json";
import weightPhoto from "@/assets/maitake-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/maitake-nutrition.jpg.asset.json";

describe("Мейтаке гриб молотый", () => {
  it("offers the supplied weights", () => {
    expect(PRODUCT_DETAILS["mushrooms-4"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500]);
  });
  it("has the supplied nutrition", () => {
    expect(PRODUCT_DETAILS["mushrooms-4"]?.nutrition).toEqual({ protein: 3.1, fat: 0.1, carbohydrate: 3, kcal: 25 });
  });
  it("has its own catalog and search entry", () => {
    expect(getProduct("mushrooms-4")?.title).toBe("Мейтаке гриб молотый");
    expect(searchSite("Мейтаке гриб молотый")[0]?.hash).toBe("product-mushrooms-4");
  });
  it("uses its own gallery with first photo as preview", () => {
    const product = getProduct("mushrooms-4");
    if (!product) throw new Error("Missing lions mane");
    expect(getProductGallery(product).slice(0, 3)).toEqual([productPhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(productPhoto.url);
  });
});