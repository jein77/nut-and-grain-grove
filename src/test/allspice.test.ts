import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import usagePhoto from "@/assets/allspice-usage.jpg.asset.json";
import propertiesPhoto from "@/assets/allspice-properties.jpg.asset.json";
import weightPhoto from "@/assets/allspice-weight.jpg.asset.json";
import storagePhoto from "@/assets/pepper-packaging.jpg";

describe("Перец душистый горошек", () => {
  it("has all seven requested weights", () => {
    expect(PRODUCT_DETAILS["spices-31"]?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["spices-31"]?.nutrition).toEqual({ protein: 10, fat: 3.5, carbohydrate: 39, kcal: 228 });
  });
  it("has a separate product and searchable catalog anchor", () => {
    expect(getProduct("spices-31")?.title).toBe("Перец душистый горошек");
    expect(searchSite("Перец душистый горошек")).toContainEqual({ title: "Перец душистый горошек", hint: "Специи", to: "/produkciya", hash: "product-spices-31" });
  });
  it("uses the four-pepper gallery order and first image as preview", () => {
    const product = getProduct("spices-31");
    if (!product) throw new Error("Missing allspice");
    expect(getProductGallery(product)).toEqual([usagePhoto.url, propertiesPhoto.url, storagePhoto, weightPhoto.url]);
    expect(getProductPreview(product)).toBe(usagePhoto.url);
  });
});