import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct, searchSite } from "@/lib/site";

describe("Чечевица оранжевая", () => {
  it("offers the six supplied weights", () => {
    expect(PRODUCT_DETAILS["salt-1"]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PRODUCT_DETAILS["salt-1"]?.nutrition).toEqual({ protein: 24, fat: 1, carbohydrate: 51, kcal: 310 });
  });
  it("is no longer available after removal of the salt category", () => {
    expect(getProduct("salt-1")).toBeUndefined();
    expect(searchSite("Чечевица оранжевая")).toEqual([]);
  });
});
