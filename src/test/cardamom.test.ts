import { describe, expect, it } from "vitest";
import { getProduct } from "@/lib/site";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import card1 from "@/assets/cardamom-whole-1.png.asset.json";

describe("Кардамон целый", () => {
  it("is spices-25 with client texts, no invented composition", () => {
    expect(getProduct("spices-25")?.title).toBe("Кардамон целый");
    const d = PRODUCT_DETAILS["spices-25"];
    expect(d?.composition).toBe("");
  });

  it("offers the confirmed packagings", () => {
    expect(PRODUCT_DETAILS["spices-25"]?.weights).toEqual([
      100, 150, 200, 250, 300, 400, 500,
    ]);
  });

  it("shows the confirmed nutrition per 100 g", () => {
    expect(PRODUCT_DETAILS["spices-25"]?.nutrition).toEqual({
      protein: 11,
      fat: 6.5,
      carbohydrate: 40,
      kcal: 260,
    });
  });

  it("uses the first new slide as preview", () => {
    const p = getProduct("spices-25")!;
    expect(getProductPreview(p)).toBe(card1.url);
    expect(getProductGallery(p)[0]).toBe(card1.url);
  });
});
