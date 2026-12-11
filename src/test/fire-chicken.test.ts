import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";

describe("Confirmed fire chicken details", () => {
  const details = PRODUCT_DETAILS["beer-11"];
  if (!details) throw new Error("Missing fire chicken details");
  it("uses the supplied composition separately from plain chicken", () => {
    expect(getProductComposition("beer-11")).toBe("филе курицы, специи, нитритная соль");
    expect(getProductComposition("beer-10")).toBe("филе курицы, нитритная соль");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 48, fat: 4, carbohydrate: 3, kcal: 240 });
  });
  it("leaves unconfirmed storage and usage pending", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.usage).toEqual([]);
  });
});