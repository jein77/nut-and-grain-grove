import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import almond from "@/assets/almond-product.jpg.asset.json";
import cashew from "@/assets/cashew-product.jpg.asset.json";

for (const [slug, composition, nutrition, photo] of [
  ["nuts-3", "орех миндаль", { protein: 21, fat: 52, carbohydrate: 20, kcal: 610 }, almond.url],
  ["nuts-4", "орех кешью", { protein: 18, fat: 44, carbohydrate: 30, kcal: 572 }, cashew.url],
] as const) {
  describe(slug, () => {
    it("имеет точный состав клиента", () => {
      expect(getProductComposition(slug)).toBe(composition);
    });
    it("имеет девять фасовок клиента", () => {
      expect(PRODUCT_DETAILS[slug]?.weights).toEqual([50, 100, 150, 200, 350, 500, 750, 1000, 1550]);
    });
    it("имеет пищевую ценность из вложения", () => {
      expect(PRODUCT_DETAILS[slug]?.nutrition).toEqual(nutrition);
    });
    it("имеет жареную обработку", () => {
      expect(PRODUCT_DETAILS[slug]?.processing).toBe("Жареные");
    });
    it("синхронизирует превью с первым из четырёх слайдов", () => {
      const product = getProduct(slug);
      if (!product) throw new Error(`Missing ${slug}`);
      expect(getProductPreview(product)).toBe(photo);
      expect(getProductGallery(product)[0]).toBe(photo);
      expect(getProductGallery(product)).toHaveLength(4);
    });
  });
}