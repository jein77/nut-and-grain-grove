import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/broth-noodles-usage.jpg.asset.json";
import weightPhoto from "@/assets/broth-noodles-weight.jpg.asset.json";
import nutritionPhoto from "@/assets/broth-noodles-nutrition.jpg.asset.json";

describe("Лапша для бульона", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-9"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-9"]?.nutrition).toEqual({ protein: 11.3, fat: 2.1, carbohydrate: 68, kcal: 345 });
  });
  it("uses the basmati gallery order and first photo as preview", () => {
    const product = getProduct("grains-9");
    if (!product) throw new Error("Missing broth noodles");
    expect(product.title).toBe("Лапша для бульона");
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto.url, weightPhoto.url, nutritionPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
    expect(searchSite("Лапша для бульона")[0]?.hash).toBe("product-grains-9");
  });
});