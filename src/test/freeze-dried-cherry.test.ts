import { describe, expect, it } from "vitest";
import cherryProduct from "@/assets/freeze-dried-cherry-product.png.asset.json";
import cherryWeight from "@/assets/freeze-dried-cherry-weight.png.asset.json";
import cherryNutrition from "@/assets/freeze-dried-cherry-nutrition.png.asset.json";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import { getProduct, searchSite } from "@/lib/site";

describe("Freeze-dried cherry confirmed data", () => {
  const details = PRODUCT_DETAILS["bakery-5"];
  if (!details) throw new Error("Missing freeze-dried cherry details");

  it("moves cherry to freeze-dried berries while preserving its published URL and search anchor", () => {
    expect(getProduct("bakery-5")?.title).toBe("Вишня сублимированная");
    expect(getProduct("bakery-5")?.category.title).toBe("Сублимированные ягоды");
    expect(getProduct("bakery-3")?.title).toBe("Кунжутная смесь");
    expect(getProduct("bakery-4")).toBeUndefined();
    expect(searchSite("Вишня сублимированная").find((item) => item.title === "Вишня сублимированная")?.hash).toBe("product-bakery-5");
  });

  it("uses the supplied composition", () => {
    expect(getProductComposition("bakery-5")).toBe("плоды вишни сублимированные кусочки");
  });

  it("offers exactly the five supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });

  it("uses the supplied nutrition per 100 grams", () => {
    expect(details.nutrition).toEqual({ protein: 5.1, fat: 1.2, carbohydrate: 63.5, kcal: 285.5 });
  });

  it("does not invent unconfirmed storage limits", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.maximumTemperature).toBeUndefined();
    expect(details.maximumHumidity).toBeUndefined();
  });

  it("uses product-specific photos with a synchronized preview and one storage slide", () => {
    const product = getProduct("bakery-5");
    const navaga = getProduct("beer-5");
    if (!product || !navaga) throw new Error("Missing products");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(cherryProduct.url);
    expect(gallery.slice(0, 3)).toEqual([cherryProduct.url, cherryWeight.url, cherryNutrition.url]);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(gallery.slice(0, 3).every((image) => !getProductGallery(navaga).includes(image))).toBe(true);
  });
});
