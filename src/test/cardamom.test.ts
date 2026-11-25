import { describe, expect, it } from "vitest";
import { getProduct } from "@/lib/site";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import card1 from "@/assets/cardamom-whole-1.png.asset.json";

describe("Кардамон целый", () => {
  it("is spices-25 with client texts and no invented weights or composition", () => {
    expect(getProduct("spices-25")?.title).toBe("Кардамон целый");
    const d = PRODUCT_DETAILS["spices-25"];
    expect(d?.weights).toEqual([]);
    expect(d?.composition).toBe("");
    expect(d?.nutrition).toBeUndefined();
  });
  it("uses the first new slide as preview", () => {
    const p = getProduct("spices-25")!;
    expect(getProductPreview(p)).toBe(card1.url);
    expect(getProductGallery(p)[0]).toBe(card1.url);
  });
});
