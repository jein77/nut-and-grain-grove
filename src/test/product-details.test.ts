import { describe, expect, it } from "vitest";
import { PAPRIKA_DETAILS, TURMERIC_DETAILS, PEPPER_DETAILS, PRODUCT_DETAILS } from "@/lib/product-details";

describe("Paprika document specifications", () => {
  it("offers the six supplied weights", () => {
    expect(PAPRIKA_DETAILS.weights).toEqual([100, 150, 200, 250, 400, 500]);
  });
  it("contains one unit", () => { expect(PAPRIKA_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PAPRIKA_DETAILS.nutrition).toEqual({ protein: 14, fat: 13, carbohydrate: 24, kcal: 269 });
  });
  it("has a minimum storage temperature of 5 degrees", () => { expect(PAPRIKA_DETAILS.minimumTemperature).toBe(5); });
  it("has a maximum storage temperature of 25 degrees", () => { expect(PAPRIKA_DETAILS.maximumTemperature).toBe(25); });
  it("has a maximum humidity of 75 percent", () => { expect(PAPRIKA_DETAILS.maximumHumidity).toBe(75); });
});

describe("Turmeric document specifications", () => {
  it("offers only the confirmed weights up to 600 grams", () => {
    expect(TURMERIC_DETAILS.weights).toEqual([100, 150, 200, 250, 400, 450, 600]);
  });
  it("contains turmeric without the paprika additives", () => { expect(TURMERIC_DETAILS.composition).toBe("куркума"); });
  it("contains one unit", () => { expect(TURMERIC_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => {
    expect(TURMERIC_DETAILS.nutrition).toEqual({ protein: 7.8, fat: 9.9, carbohydrate: 43.8, kcal: 295 });
  });
  it("has a maximum storage temperature of 25 degrees", () => { expect(TURMERIC_DETAILS.maximumTemperature).toBe(25); });
  it("has a maximum humidity of 75 percent", () => { expect(TURMERIC_DETAILS.maximumHumidity).toBe(75); });
  it("keeps turmeric and paprika data separate", () => {
    expect(PRODUCT_DETAILS["spices-2"]).toBe(TURMERIC_DETAILS);
    expect(PRODUCT_DETAILS["spices-1"]).toBe(PAPRIKA_DETAILS);
  });
});