import { describe, expect, it } from "vitest";
import strawberryProduct from "@/assets/freeze-dried-strawberry-product.png.asset.json";
import strawberryWeight from "@/assets/freeze-dried-strawberry-weight.png.asset.json";
import strawberryNutrition from "@/assets/freeze-dried-strawberry-nutrition.png.asset.json";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import { getProduct, searchSite } from "@/lib/site";

describe("Freeze-dried strawberry confirmed data", () => {
  const details = PRODUCT_DETAILS["bakery-6"];
  if (!details) throw new Error("Missing freeze-dried strawberry details");

  it("moves strawberry to freeze-dried berries while preserving its published URL and search anchor", () => {
    expect(getProduct("bakery-6")?.title).toBe("Клубника сублимированная");
    expect(getProduct("bakery-6")?.category.title).toBe("Сублимированные ягоды");
    expect(getProduct("berries-1")?.title).toBe("Клубника");
    expect(getProduct("bakery-5")?.title).toBe("Вишня сублимированная");
    expect(getProduct("berries-6")?.title).toBe("Дыня сублимированная");
    expect(searchSite("Клубника сублимированная").find((item) => item.title === "Клубника сублимированная")?.hash).toBe("product-bakery-6");
  });

  it("uses the supplied composition", () => {
    expect(getProductComposition("bakery-6")).toBe("клубника сублимированная кусочки");
  });

  it("offers exactly the five supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });

  it("uses the exact supplied nutrition and does not invent storage limits", () => {
    expect(details.nutrition).toEqual({ protein: 8, fat: 3, carbohydrate: 50, kcal: 283 });
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.maximumTemperature).toBeUndefined();
    expect(details.maximumHumidity).toBeUndefined();
  });

  it("uses product-specific photos with a synchronized preview and one storage slide", () => {
    const product = getProduct("bakery-6");
    const cherry = getProduct("bakery-5");
    if (!product || !cherry) throw new Error("Missing products");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(strawberryProduct.url);
    expect(gallery.slice(0, 3)).toEqual([strawberryProduct.url, strawberryWeight.url, strawberryNutrition.url]);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(gallery.slice(0, 3).every((image) => !getProductGallery(cherry).includes(image))).toBe(true);
  });
});
