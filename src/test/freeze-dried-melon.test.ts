import { describe, expect, it } from "vitest";
import melonProduct from "@/assets/freeze-dried-melon-product.png.asset.json";
import melonWeight from "@/assets/freeze-dried-melon-weight.png.asset.json";
import melonNutrition from "@/assets/freeze-dried-melon-nutrition.png.asset.json";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import { getProduct, searchSite } from "@/lib/site";

describe("Freeze-dried melon confirmed data", () => {
  const details = PRODUCT_DETAILS["berries-6"];
  if (!details) throw new Error("Missing freeze-dried melon details");

  it("adds melon to freeze-dried berries with a unique stable identity", () => {
    expect(getProduct("berries-6")?.title).toBe("Дыня сублимированная");
    expect(getProduct("berries-6")?.category.title).toBe("Сублимированные ягоды");
    expect(getProduct("bakery-5")?.title).toBe("Вишня сублимированная");
    expect(searchSite("Дыня сублимированная").find((item) => item.title === "Дыня сублимированная")?.hash).toBe("product-berries-6");
  });

  it("uses the supplied composition", () => {
    expect(getProductComposition("berries-6")).toBe("дыня сублимированная кусочки");
  });

  it("offers exactly the five supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });

  it("uses the supplied nutrition per 100 grams", () => {
    expect(details.nutrition).toEqual({ protein: 2.65, fat: 2.1, carbohydrate: 91, kcal: 370 });
  });

  it("does not invent unconfirmed storage limits", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.maximumTemperature).toBeUndefined();
    expect(details.maximumHumidity).toBeUndefined();
  });

  it("uses product-specific photos with a synchronized preview and one storage slide", () => {
    const product = getProduct("berries-6");
    const cherry = getProduct("bakery-5");
    if (!product || !cherry) throw new Error("Missing products");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(melonProduct.url);
    expect(gallery.slice(0, 3)).toEqual([melonProduct.url, melonWeight.url, melonNutrition.url]);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(gallery.slice(0, 3).every((image) => !getProductGallery(cherry).includes(image))).toBe(true);
  });
});
