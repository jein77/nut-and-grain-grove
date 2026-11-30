import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/white-pepper-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/white-pepper-properties.jpg.asset.json";
import weightPhoto from "@/assets/white-pepper-weight.jpg.asset.json";
import storagePhoto from "@/assets/pepper-packaging.jpg";

describe("Перец белый горошек", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-30"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });

  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-30"]?.nutrition).toEqual({ protein: 10, fat: 2, carbohydrate: 42, kcal: 283 });
  });

  it("has a separate product and searchable catalog anchor", () => {
    expect(getProduct("spices-30")?.title).toBe("Перец белый горошек");
    expect(searchSite("Перец белый горошек")).toContainEqual({ title: "Перец белый горошек", hint: "Специи", to: "/produkciya", hash: "product-spices-30" });
  });

  it("uses the four-pepper gallery order and first image as preview", () => {
    const product = getProduct("spices-30");
    if (!product) throw new Error("Missing white peppercorn");
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, storagePhoto, weightPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});