import { describe, expect, it } from "vitest";
import { getProduct } from "@/lib/site";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import zira1 from "@/assets/zira-ground-1.png.asset.json";

describe("Зира молотая", () => {
  it("is spices-24 with client texts and no invented weights or composition", () => {
    expect(getProduct("spices-24")?.title).toBe("Зира молотая");
    const d = PRODUCT_DETAILS["spices-24"];
    expect(d?.weights).toEqual([]);
    expect(d?.composition).toBe("");
    expect(d?.nutrition).toBeUndefined();
  });
  it("uses the first new slide as preview", () => {
    const p = getProduct("spices-24")!;
    expect(getProductPreview(p)).toBe(zira1.url);
    expect(getProductGallery(p)[0]).toBe(zira1.url);
  });
});
