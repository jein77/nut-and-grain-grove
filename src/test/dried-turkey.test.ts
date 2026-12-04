import { describe, expect, it } from "vitest";
import driedTurkeyPreview from "@/assets/dried-turkey-navaga-preview.jpg.asset.json";
import driedTurkeyWeight from "@/assets/dried-turkey-weight.png.asset.json";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";

describe("Dried turkey confirmed data", () => {
  const details = PRODUCT_DETAILS["beer-9"];
  if (!details) throw new Error("Missing dried turkey details");

  it("adds the confirmed turkey name without replacing existing roe", () => {
    expect(getProduct("beer-9")?.title).toBe("Индейка вяленая");
    expect(getProduct("beer-8")?.title).toBe("Икра судака");
    expect(getProduct("beer-7")?.title).toBe("Икра сельди");
    expect(getProduct("beer-6")?.title).toBe("Икра окуня");
    expect(getProduct("beer-5")?.title).toBe("Икра наваги");
    expect(searchSite("Индейка вяленая").find((item) => item.title === "Индейка вяленая")?.hash).toBe("product-beer-9");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 48, fat: 4, carbohydrate: 3, kcal: 240 });
  });
  it("uses the confirmed composition", () => {
    expect(getProductComposition("beer-9")).toBe("индейка, нитритная соль");
  });
  it("uses the standard confirmed storage conditions", () => {
    expect(details.storage).toBe("При температуре не выше 25°C и относительной влажности воздуха не более 75%");
  });
  it("uses product-specific photos with a synchronized preview and one storage slide", () => {
    const product = getProduct("beer-9");
    const roe = getProduct("beer-5");
    if (!product || !roe) throw new Error("Missing products");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(driedTurkeyPreview.url);
    expect(gallery[0]).toBe(driedTurkeyPreview.url);
    expect(gallery[1]).toBe(driedTurkeyWeight.url);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(gallery[0]).not.toBe(product.category.image);
    expect(gallery.slice(0, 3).every((image) => !getProductGallery(roe).includes(image))).toBe(true);
  });
});