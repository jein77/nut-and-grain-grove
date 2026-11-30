import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/white-onion-ground-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/white-onion-ground-properties.jpg.asset.json";
import weightPhoto from "@/assets/white-onion-ground-weight.jpg.asset.json";
import storagePhoto from "@/assets/clove-packaging.jpg";

describe("Лук белый молотый", () => {
  it("is added as a separate spice product", () => {
    expect(getProduct("spices-28")?.title).toBe("Лук белый молотый");
  });

  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-28"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });

  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-28"]?.nutrition).toEqual({ protein: 13.6, fat: 2.7, carbohydrate: 50.8, kcal: 280 });
  });

  it("uses the clove-style gallery and derives the preview from its first photo", () => {
    const product = getProduct("spices-28");
    if (!product) throw new Error("Missing ground white onion");
    expect(getProductPreview(product)).toBe(usagePhoto.url);
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, weightPhoto.url, storagePhoto]);
  });
});
