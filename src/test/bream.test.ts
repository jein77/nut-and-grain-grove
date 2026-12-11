import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";

describe("Confirmed bream details", () => {
  const details = PRODUCT_DETAILS["beer-12"];
  if (!details) throw new Error("Missing bream details");
  it("adds a separate catalog item and preserves existing product links", () => {
    expect(getProduct("beer-12")?.title).toBe("Лещ кусочки, спинки");
    expect(getProduct("beer-12")?.category.id).toBe("beer");
    expect(getProduct("beer-10")?.title).toBe("Курица вяленая ломтики");
    expect(getProduct("beer-9")?.title).toBe("Индейка вяленая");
    expect(getProduct("beer-8")?.title).toBe("Икра судака");
    expect(searchSite("Лещ кусочки").find((item) => item.title === "Лещ кусочки, спинки")?.hash).toBe("product-beer-12");
  });
  it("uses its own three photos and one final storage slide", () => {
    const product = getProduct("beer-12");
    const chicken = getProduct("beer-10");
    if (!product || !chicken) throw new Error("Missing products");
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(product)).toBe(gallery[0]);
    expect(gallery[0]).not.toBe(product.category.image);
    expect(gallery.slice(0, 3).every((src) => !getProductGallery(chicken).includes(src))).toBe(true);
    expect(gallery[3]).toBe(getProductGallery(chicken)[3]);
  });
  it("uses the supplied composition separately from plain chicken", () => {
    expect(getProductComposition("beer-12")).toBe("лещ, нитритная соль");
    expect(getProductComposition("beer-10")).toBe("филе курицы, нитритная соль");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 40, fat: 5, carbohydrate: 0, kcal: 180 });
  });
  it("leaves unconfirmed storage and usage pending", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.usage).toEqual([]);
  });
});