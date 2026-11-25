import { describe, expect, it } from "vitest";
import { getProduct } from "@/lib/site";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import zira1 from "@/assets/zira-ground-1.png.asset.json";

describe("Зира молотая", () => {
  it("is spices-24 with client texts and no invented weights or composition", () => {
    expect(getProduct("spices-24")?.title).toBe("Зира молотая");
    const d = PRODUCT_DETAILS["spices-24"];
    expect(d?.weights).toEqual([100, 150, 200, 250, 300, 400, 500]);
    expect(d?.nutrition).toEqual({ protein: 7.9, fat: 2.4, carbohydrate: 39.7, kcal: 186 });
    expect(d?.composition).toBe("");
  });
  it("uses the first new slide as preview", () => {
    const p = getProduct("spices-24")!;
    expect(getProductPreview(p)).toBe(zira1.url);
    expect(getProductGallery(p)[0]).toBe(zira1.url);
  });
});
