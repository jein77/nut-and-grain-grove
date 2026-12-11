import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";

describe("Confirmed dried chicken slices", () => {
  const details = PRODUCT_DETAILS["beer-10"];
  if (!details) throw new Error("Missing chicken details");

  it("adds chicken separately and preserves existing turkey and roe links", () => {
    expect(getProduct("beer-10")?.title).toBe("Курица вяленая ломтики");
    expect(getProduct("beer-10")?.category.id).toBe("beer");
    expect(getProduct("beer-9")?.title).toBe("Индейка вяленая");
    expect(getProduct("beer-8")?.title).toBe("Икра судака");
    expect(searchSite("Курица вяленая ломтики").find((item) => item.title === "Курица вяленая ломтики")?.hash).toBe("product-beer-10");
  });
  it("uses the confirmed chicken composition", () => {
    expect(getProductComposition("beer-10")).toBe("филе курицы, нитритная соль");
  });
  it("offers exactly the five supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition table", () => {
    expect(details.nutrition).toEqual({ protein: 48, fat: 4, carbohydrate: 3, kcal: 240 });
  });
  it("does not borrow turkey storage conditions or usage", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.usage).toEqual([]);
  });
  it("keeps synchronized product-specific photos and one final storage slide", () => {
    const chicken = getProduct("beer-10");
    const turkey = getProduct("beer-9");
    if (!chicken || !turkey) throw new Error("Missing products");
    const gallery = getProductGallery(chicken);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(chicken)).toBe(gallery[0]);
    expect(gallery[0]).not.toBe(chicken.category.image);
    expect(gallery.slice(0, 3).every((src) => !getProductGallery(turkey).includes(src))).toBe(true);
    expect(gallery[3]).toBe(getProductGallery(turkey)[3]);
  });
});