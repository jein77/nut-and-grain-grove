import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, CORIANDER_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/coriander-ground-usage.jpg";
import propertiesPhoto from "@/assets/coriander-ground-properties.jpg";
import storagePhoto from "@/assets/coriander-ground-storage.jpg";

describe("Кориандр молотый", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-26"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-26"]?.nutrition).toEqual({ protein: 12.4, fat: 17.8, carbohydrate: 13.1, kcal: 262 });
  });
  it("is separate from whole coriander", () => {
    expect(getProduct("spices-26")?.title).toBe("Кориандр молотый");
    expect(PRODUCT_DETAILS["spices-13"]).toBe(CORIANDER_DETAILS);
    expect(CORIANDER_DETAILS.weights).toEqual([80, 100, 150, 200, 350, 500]);
  });
  it("uses the three matching posters and derives the preview from the first", () => {
    const product = getProduct("spices-26");
    if (!product) throw new Error("Missing ground coriander");
    expect(getProductPreview(product)).toBe(usagePhoto);
    expect(getProductGallery(product).slice(0, 3)).toEqual([usagePhoto, propertiesPhoto, storagePhoto]);
    expect(getProductGallery(product)).toHaveLength(4);
  });
});