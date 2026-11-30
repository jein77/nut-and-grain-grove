import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";

describe("Киноа", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["grains-2"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });

  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["grains-2"]?.nutrition).toEqual({ protein: 13, fat: 6, carbohydrate: 61, kcal: 360 });
  });
});