import { describe, expect, it } from "vitest";
import { PRODUCTS, SEARCH_INDEX, searchSite } from "@/lib/site";

describe("Site search catalog navigation", () => {
  it("targets the matching product in the catalog rather than the top of the page", () => {
    const result = searchSite("Тмин семена").find((item) => item.title === "Тмин семена");
    expect(result?.to).toBe("/produkciya");
    expect(result?.hash).toBe("product-spices-14");
  });

  it("uses a distinct, matching catalog target for every product", () => {
    for (const product of PRODUCTS) {
      const result = SEARCH_INDEX.find(
        (item) => item.title === product.title && item.hash === `product-${product.slug}`,
      );
      expect(result?.to).toBe("/produkciya");
    }
  });
});