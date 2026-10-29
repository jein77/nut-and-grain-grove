import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "../lib/product-details";

describe("Roasted peanut document specifications", () => {
  const d = PRODUCT_DETAILS["nuts-1"];
  if (!d) throw new Error("Roasted peanut details are missing");
  it("offers only the documented 200 g, excluding 1000, 2000 and 3000 g", () => expect(d.weights).toEqual([200]));
  it("selects 200 g by default", () => expect(d.defaultWeight).toBe(200));
  it("contains peanuts", () => expect(d.composition).toBe("арахис"));
  it("has the documented nutrition per 100 g", () => expect(d.nutrition).toEqual({ protein: 28, fat: 48, carbohydrate: 11, kcal: 585 }));
  it("is classified as nuts", () => expect(d.type).toBe("Орехи"));
  it("has peanut taste", () => expect(d.taste).toBe("Арахис"));
  it("has peanut nut kind", () => expect(d.nutKind).toBe("Арахис"));
  it("is roasted", () => expect(d.processing).toBe("Жареные"));
  it("contains one unit", () => expect(d.units).toBe(1));
  it("has a 25 degree storage maximum", () => expect(d.maximumTemperature).toBe(25));
  it("has a 75 percent humidity maximum", () => expect(d.maximumHumidity).toBe(75));
});