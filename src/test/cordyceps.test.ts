import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import productPhoto from "@/assets/cordyceps-product.jpg.asset.json";
import weightPhoto from "@/assets/cordyceps-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/cordyceps-nutrition.jpg.asset.json";

describe("Ежовик+Кордицепс", () => {
  it("offers the supplied weights", () => {
    expect(PRODUCT_DETAILS["mushrooms-7"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500]);
  });
  it("has the supplied nutrition", () => {
    expect(PRODUCT_DETAILS["mushrooms-7"]?.nutrition).toEqual({ protein: 3.5, fat: 0.3, carbohydrate: 4.5, kcal: 33 });
  });
  it("has its own catalog and search entry", () => {
    expect(getProduct("mushrooms-7")?.title).toBe("Ежовик+Кордицепс");
    expect(searchSite("Кордицепс")[0]?.hash).toBe("product-mushrooms-7");
  });
  it("uses its own gallery with first photo as preview", () => {
    const product = getProduct("mushrooms-7");
    if (!product) throw new Error("Missing lions mane");
    expect(getProductGallery(product).slice(0, 3)).toEqual([productPhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(productPhoto.url);
  });
});