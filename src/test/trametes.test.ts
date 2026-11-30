import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { PRODUCTS, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import photo from "@/assets/trametes-product.jpg.asset.json";

describe("Траметес гриб молотый", () => {
  it("имеет подтверждённые фасовки", () => {
    expect(PRODUCT_DETAILS["mushrooms-9"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500]);
  });
  it("имеет пищевую ценность из вложения", () => {
    expect(PRODUCT_DETAILS["mushrooms-9"]?.nutrition).toEqual({ protein: 2.9, fat: 0.2, carbohydrate: 3.5, kcal: 40 });
  });
  it("не наследует неподтверждённое применение", () => {
    expect(PRODUCT_DETAILS["mushrooms-9"]?.usage).toEqual([]);
  });
  it("использует первое фото галереи для превью", () => {
    const product = PRODUCTS.find((p) => p.slug === "mushrooms-9");
    if (!product) throw new Error("Траметес отсутствует в каталоге");
    expect(getProductGallery(product)[0]).toBe(photo.url);
    expect(getProductPreview(product)).toBe(photo.url);
    expect(getProductGallery(product)).toHaveLength(4);
  });
  it("находится как отдельный товар", () => {
    expect(searchSite("Траметес гриб молотый").find((p) => p.title === "Траметес гриб молотый")?.hash).toBe("product-mushrooms-9");
  });
});