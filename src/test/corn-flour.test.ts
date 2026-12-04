import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import { getProduct, searchSite } from "@/lib/site";

describe("Corn flour confirmed data", () => {
  const details = PRODUCT_DETAILS["bakery-7"];
  if (!details) throw new Error("Missing corn flour details");

  it("adds corn flour to bakery without reusing deleted or moved URLs", () => {
    expect(getProduct("bakery-7")?.title).toBe("Мука кукурузная без глютена");
    expect(getProduct("bakery-7")?.category.title).toBe("Кондитерам");
    expect(searchSite("Мука кукурузная без глютена")[0]?.hash).toBe("product-bakery-7");
    expect(getProduct("bakery-4")).toBeUndefined();
    expect(getProduct("bakery-5")?.title).toBe("Вишня сублимированная");
    expect(getProduct("bakery-6")?.title).toBe("Клубника сублимированная");
  });
  it("uses the supplied composition", () => {
    expect(getProductComposition("bakery-7")).toBe("кукурузная мука");
  });
  it("offers exactly the supplied six weights", () => {
    expect(details.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("uses nutrition from the supplied table", () => {
    expect(details.nutrition).toEqual({ protein: 8, fat: 1, carbohydrate: 75, kcal: 324 });
  });
  it("does not invent unconfirmed storage limits", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.maximumTemperature).toBeUndefined();
    expect(details.maximumHumidity).toBeUndefined();
  });
  it("provides three product photos and one storage slide with matching preview", () => {
    const product = getProduct("bakery-7");
    if (!product) throw new Error("Missing corn flour");
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(product)).toBe(gallery[0]);
  });
});