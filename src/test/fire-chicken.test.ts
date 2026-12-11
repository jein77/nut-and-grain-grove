import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";

describe("Confirmed fire chicken details", () => {
  const details = PRODUCT_DETAILS["beer-11"];
  if (!details) throw new Error("Missing fire chicken details");
  it("adds a separate catalog item and preserves existing product links", () => {
    expect(getProduct("beer-11")?.title).toBe("Курица - огненные крылышки");
    expect(getProduct("beer-11")?.category.id).toBe("beer");
    expect(getProduct("beer-10")?.title).toBe("Курица вяленая ломтики");
    expect(getProduct("beer-9")?.title).toBe("Индейка вяленая");
    expect(getProduct("beer-8")?.title).toBe("Икра судака");
    expect(searchSite("огненные крылышки").find((item) => item.title === "Курица - огненные крылышки")?.hash).toBe("product-beer-11");
  });
  it("uses its own three photos and one final storage slide", () => {
    const product = getProduct("beer-11");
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
    expect(getProductComposition("beer-11")).toBe("филе курицы, специи, нитритная соль");
    expect(getProductComposition("beer-10")).toBe("филе курицы, нитритная соль");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 48, fat: 4, carbohydrate: 3, kcal: 240 });
  });
  it("leaves unconfirmed storage and usage pending", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.usage).toEqual([]);
  });
});