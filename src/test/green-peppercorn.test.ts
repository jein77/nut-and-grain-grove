import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/green-pepper-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/green-pepper-properties.jpg.asset.json";
import weightPhoto from "@/assets/green-pepper-weight.jpg.asset.json";
import storagePhoto from "@/assets/pepper-packaging.jpg";

describe("Перец зеленый горошек", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-32"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-32"]?.nutrition).toEqual({ protein: 12, fat: 2, carbohydrate: 75, kcal: 376 });
  });
  it("has a separate product and searchable catalog anchor", () => {
    expect(getProduct("spices-32")?.title).toBe("Перец зеленый горошек");
    expect(searchSite("Перец зеленый горошек")).toContainEqual({ title: "Перец зеленый горошек", hint: "Специи", to: "/produkciya", hash: "product-spices-32" });
  });
  it("uses the four-pepper gallery order and first image as preview", () => {
    const product = getProduct("spices-32");
    if (!product) throw new Error("Missing green peppercorn");
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, storagePhoto, weightPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});