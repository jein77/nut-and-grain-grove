import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import photo from "@/assets/shiitake-product.jpg.asset.json";

describe("Шиитаке гриб молотый", () => {
  it("имеет подтверждённые фасовки", () => {
    expect(PRODUCT_DETAILS["mushrooms-10"]?.weights).toEqual([50, 80, 100, 150, 200, 350, 500]);
  });
  it("имеет пищевую ценность из вложения", () => {
    expect(PRODUCT_DETAILS["mushrooms-10"]?.nutrition).toEqual({ protein: 2.2, fat: 0.3, carbohydrate: 5.2, kcal: 25.7 });
  });
  it("не наследует неподтверждённые советы", () => {
    expect(PRODUCT_DETAILS["mushrooms-10"]?.usage).toEqual([]);
  });
  it("использует первое фото для превью", () => {
    const product = getProduct("mushrooms-10");
    if (!product) throw new Error("Шиитаке отсутствует");
    expect(getProductGallery(product)[0]).toBe(photo.url);
    expect(getProductPreview(product)).toBe(photo.url);
    expect(getProductGallery(product)).toHaveLength(4);
  });
  it("находится отдельно", () => {
    expect(searchSite("Шиитаке гриб молотый")[0]?.hash).toBe("product-mushrooms-10");
  });
});