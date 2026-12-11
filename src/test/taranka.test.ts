import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";

describe("Confirmed taranka details", () => {
  const details = PRODUCT_DETAILS["beer-15"];
  if (!details) throw new Error("Missing taranka details");
  it("adds a separate catalog item and preserves existing links", () => {
    expect(getProduct("beer-15")?.title).toBe("Таранка кусочки с перцем");
    expect(getProduct("beer-15")?.category.id).toBe("beer");
    expect(getProduct("beer-14")?.title).toBe("Свинина вяленая ломтики");
    expect(getProduct("beer-8")?.title).toBe("Икра судака");
    expect(searchSite("Таранка").find((item) => item.title === "Таранка кусочки с перцем")?.hash).toBe("product-beer-15");
  });
  it("uses the confirmed composition without changing pork", () => {
    expect(getProductComposition("beer-15")).toBe("таранка, красный перец, нитритная соль");
    expect(getProductComposition("beer-14")).toBe("свинина, нитритная соль");
  });
  it("uses three own photos and one final storage slide", () => {
    const product = getProduct("beer-15");
    const pork = getProduct("beer-14");
    if (!product || !pork) throw new Error("Missing products");
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(product)).toBe(gallery[0]);
    expect(gallery.slice(0, 3).every((src) => !getProductGallery(pork).includes(src))).toBe(true);
    expect(gallery[3]).toBe(getProductGallery(pork)[3]);
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 51, fat: 2.5, carbohydrate: 6, kcal: 250 });
  });
  it("leaves unconfirmed storage and usage pending", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.usage).toEqual([]);
  });
});