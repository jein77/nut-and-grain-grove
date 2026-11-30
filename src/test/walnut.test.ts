import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import photo from "@/assets/walnut-product.jpg.asset.json";

describe("Грецкий орех", () => {
  it("имеет девять подтверждённых фасовок", () => {
    expect(PRODUCT_DETAILS["nuts-2"]?.weights).toEqual([50, 100, 150, 200, 350, 500, 750, 1000, 1550]);
  });
  it("имеет питание из вложения", () => {
    expect(PRODUCT_DETAILS["nuts-2"]?.nutrition).toEqual({ protein: 16.2, fat: 60.8, carbohydrate: 11.1, kcal: 656 });
  });
  it("не наследует жарку арахиса", () => {
    expect(PRODUCT_DETAILS["nuts-2"]?.processing).toBeUndefined();
    expect(PRODUCT_DETAILS["nuts-2"]?.nutKind).toBe("Грецкий орех");
  });
  it("обновляет превью из галереи", () => {
    const product = getProduct("nuts-2");
    if (!product) throw new Error("Грецкий орех отсутствует");
    expect(getProductGallery(product)[0]).toBe(photo.url);
    expect(getProductPreview(product)).toBe(photo.url);
    expect(getProductGallery(product)).toHaveLength(4);
  });
});