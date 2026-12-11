import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";

describe("Confirmed perch backs details", () => {
  const details = PRODUCT_DETAILS["beer-13"];
  if (!details) throw new Error("Missing perch backs details");
  it("adds a separate catalog item without changing existing links", () => {
    expect(getProduct("beer-13")?.title).toBe("Окунек спинки на коже с перцем");
    expect(getProduct("beer-13")?.category.id).toBe("beer");
    expect(getProduct("beer-12")?.title).toBe("Лещ кусочки, спинки");
    expect(getProduct("beer-8")?.title).toBe("Икра судака");
    expect(getProduct("dried-1")?.title).toBe("Курага Экстра");
    expect(searchSite("Окунек").find((item) => item.title === "Окунек спинки на коже с перцем")?.hash).toBe("product-beer-13");
  });
  it("uses three own photos and one final storage slide", () => {
    const product = getProduct("beer-13");
    const bream = getProduct("beer-12");
    if (!product || !bream) throw new Error("Missing fish products");
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(product)).toBe(gallery[0]);
    expect(gallery.slice(0, 3).every((src) => !getProductGallery(bream).includes(src))).toBe(true);
    expect(gallery[3]).toBe(getProductGallery(bream)[3]);
  });
  it("uses the confirmed fish and seasoning", () => {
    expect(getProductComposition("beer-13")).toBe("окунь, красный перец, нитритная соль");
    expect(getProductComposition("beer-12")).toBe("лещ, нитритная соль");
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