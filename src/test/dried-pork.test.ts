import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";

describe("Confirmed dried pork details", () => {
  const details = PRODUCT_DETAILS["beer-14"];
  if (!details) throw new Error("Missing dried pork details");
  it("adds a separate catalog item and preserves existing links", () => {
    expect(getProduct("beer-14")?.title).toBe("Свинина вяленая ломтики");
    expect(getProduct("beer-14")?.category.id).toBe("beer");
    expect(getProduct("beer-13")?.title).toBe("Окунек спинки на коже с перцем");
    expect(getProduct("beer-8")?.title).toBe("Икра судака");
    expect(getProduct("dried-1")?.title).toBe("Курага Экстра");
    expect(searchSite("Свинина").find((item) => item.title === "Свинина вяленая ломтики")?.hash).toBe("product-beer-14");
  });
  it("uses three own photos and one final storage slide", () => {
    const product = getProduct("beer-14");
    const chicken = getProduct("beer-10");
    if (!product || !chicken) throw new Error("Missing meat products");
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(product)).toBe(gallery[0]);
    expect(gallery.slice(0, 3).every((src) => !getProductGallery(chicken).includes(src))).toBe(true);
    expect(gallery[3]).toBe(getProductGallery(chicken)[3]);
  });
  it("uses the supplied composition separately from chicken", () => {
    expect(getProductComposition("beer-14")).toBe("свинина, нитритная соль");
    expect(getProductComposition("beer-10")).toBe("филе курицы, нитритная соль");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 45, fat: 15, carbohydrate: 1, kcal: 320 });
  });
  it("leaves unconfirmed storage and usage pending", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.usage).toEqual([]);
  });
});