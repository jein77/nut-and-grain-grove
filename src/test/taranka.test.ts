import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "../lib/product-details";

describe("Confirmed taranka details", () => {
  const details = PRODUCT_DETAILS["beer-15"];
  if (!details) throw new Error("Missing taranka details");
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 51, fat: 2.5, carbohydrate: 6, kcal: 250 });
  });
  it("leaves unconfirmed storage and usage pending", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.usage).toEqual([]);
  });
});