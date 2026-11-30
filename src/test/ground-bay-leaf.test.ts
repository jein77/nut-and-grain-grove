import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/bay-leaf-ground-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/bay-leaf-ground-properties.jpg.asset.json";
import weightPhoto from "@/assets/bay-leaf-ground-weight.jpg.asset.json";
import storagePhoto from "@/assets/clove-packaging.jpg";

describe("Лавровый лист молотый", () => {
  it("is added as a separate spice product", () => {
    expect(getProduct("spices-27")?.title).toBe("Лавровый лист молотый");
  });

  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-27"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });

  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-27"]?.nutrition).toEqual({ protein: 7.6, fat: 8.3, carbohydrate: 48.6, kcal: 313 });
  });

  it("uses the clove-style gallery and derives the preview from its first photo", () => {
    const product = getProduct("spices-27");
    if (!product) throw new Error("Missing ground bay leaf");
    expect(getProductPreview(product)).toBe(usagePhoto.url);
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, weightPhoto.url, storagePhoto]);
  });
});
