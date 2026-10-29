import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "../lib/product-details";
import { getProduct } from "../lib/site";

describe("Salted roasted peanut document", () => {
  const d = PRODUCT_DETAILS["beer-1"];
  if (!d) throw new Error("Salted peanut details missing");
  it("uses the requested product name", () => expect(getProduct("beer-1")?.title).toBe("Арахис жареный соленый"));
  it("offers only documented 200 g excluding 1000, 2000, 3000", () => expect(d.weights).toEqual([200]));
  it("defaults to 200 g", () => expect(d.defaultWeight).toBe(200));
  it("contains peanuts and salt", () => expect(d.composition).toBe("Арахис, соль"));
  it("has documented nutrition", () => expect(d.nutrition).toEqual({ protein: 28, fat: 48, carbohydrate: 11, kcal: 585 }));
  it("is nuts", () => expect(d.type).toBe("Орехи"));
  it("has peanut taste", () => expect(d.taste).toBe("Арахис"));
  it("has peanut kind", () => expect(d.nutKind).toBe("Арахис"));
  it("is roasted", () => expect(d.processing).toBe("Жареные"));
  it("has one unit", () => expect(d.units).toBe(1));
  it("stores at no more than 25 degrees", () => expect(d.maximumTemperature).toBe(25));
  it("stores at no more than 75 percent humidity", () => expect(d.maximumHumidity).toBe(75));
});