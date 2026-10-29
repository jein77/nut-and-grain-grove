import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import fivePeppers from "@/assets/five-peppers-product.jpg";
import carrot from "@/assets/carrot-product.jpg";
import storage from "@/assets/jar-storage-light.jpg.asset.json";

describe("Five peppers supplied rules", () => {
  const details = PRODUCT_DETAILS["spices-16"];
  it("has the confirmed seven weights", () => { expect(details?.weights).toEqual([100, 150, 200, 250, 400, 500, 600]); });
  it("has five ingredients", () => { expect(details?.composition).toBe("перец белый, перец черный, перец зеленый, перец душистый, перец розовый"); });
  it("has supplied nutrition", () => { expect(details?.nutrition).toEqual({ protein: 10, fat: 4, carbohydrate: 39, kcal: 232 }); });
  it("is a mixture", () => { expect(details?.type).toBe("Смесь приправ, специй и трав"); });
  it("has coarse grind", () => { expect(details?.grind).toBe("Крупный"); });
  it("has supplied purpose", () => { expect(details?.purpose).toBe("для блюд на гриле, для курицы, для мясных блюд"); });
  it("is whole", () => { expect(details?.form).toBe("Цельный"); });
  it("starts at 100 g", () => { expect(details?.defaultWeight).toBe(100); });
});
describe("Dried carrot supplied rules", () => {
  const details = PRODUCT_DETAILS["spices-17"];
  it("offers only documented 500 g", () => { expect(details?.weights).toEqual([500]); });
  it("has the supplied composition including the additive", () => { expect(details?.composition).toBe("морковь; агент антислеживающий;"); });
  it("has supplied nutrition", () => { expect(details?.nutrition).toEqual({ protein: 8.1, fat: 1.5, carbohydrate: 56, kcal: 270 }); });
  it("is crushed", () => { expect(details?.form).toBe("Измельченный"); });
  it("starts at 500 g", () => { expect(details?.defaultWeight).toBe(500); });
  it("has minimum temperature 5", () => { expect(details?.minimumTemperature).toBe(5); });
});
for (const [slug, title, preview] of [["spices-16", "5 перцев", fivePeppers], ["spices-17", "Морковь сушеная", carrot]] as const) {
  describe(title, () => {
    it("contains one unit", () => { expect(PRODUCT_DETAILS[slug]?.units).toBe(1); });
    it("has maximum temperature 25", () => { expect(PRODUCT_DETAILS[slug]?.maximumTemperature).toBe(25); });
    it("has maximum humidity 75", () => { expect(PRODUCT_DETAILS[slug]?.maximumHumidity).toBe(75); });
    it("has matching preview and exactly one storage photo", () => {
      const product = getProduct(slug);
      if (!product) throw new Error("Missing product");
      expect(product.title).toBe(title);
      expect(getProductPreview(product)).toBe(preview);
      expect(getProductGallery(product)).toHaveLength(4);
      expect(getProductGallery(product).filter(src => src === storage.url)).toHaveLength(1);
    });
  });
}