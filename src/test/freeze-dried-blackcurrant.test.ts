import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import { getProduct, searchSite } from "@/lib/site";

describe("Freeze-dried blackcurrant confirmed data", () => {
  const details = PRODUCT_DETAILS["berries-10"];
  if (!details) throw new Error("Missing blackcurrant details");

  it("adds blackcurrant to freeze-dried berries preserving neighboring products", () => {
    expect(getProduct("berries-10")?.title).toBe("Черная смородина сублимированная");
    expect(getProduct("berries-10")?.category.title).toBe("Сублимированные ягоды");
    expect(searchSite("Черная смородина сублимированная")[0]?.hash).toBe("product-berries-10");
    expect(getProduct("berries-9")?.title).toBe("Яблоко сублимированное");
    expect(getProduct("bakery-6")?.title).toBe("Клубника сублимированная");
    expect(getProduct("bakery-5")?.title).toBe("Вишня сублимированная");
  });

  it("uses the supplied composition", () => {
    expect(getProductComposition("berries-10")).toBe("Черная смородина сублимированная кусочки");
  });

  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });

  it("uses nutrition from the supplied table", () => {
    expect(details.nutrition).toEqual({ protein: 0.8, fat: 0, carbohydrate: 81.2, kcal: 324 });
  });

  it("does not invent unconfirmed storage limits", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.maximumTemperature).toBeUndefined();
    expect(details.maximumHumidity).toBeUndefined();
  });

  it("provides three distinct product photos and one storage slide with matching preview", () => {
    const product = getProduct("berries-10");
    const apple = getProduct("berries-9");
    if (!product || !apple) throw new Error("Missing products");
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(product)).toBe(gallery[0]);
    expect(gallery.slice(0, 3).every((image) => !getProductGallery(apple).includes(image))).toBe(true);
  });
});