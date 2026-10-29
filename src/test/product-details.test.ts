import { describe, expect, it } from "vitest";
import { PAPRIKA_DETAILS } from "@/lib/product-details";

describe("Paprika document specifications", () => {
  it("offers all ten supplied weights", () => {
    expect(PAPRIKA_DETAILS.weights).toEqual([100, 150, 200, 250, 400, 500, 600, 1000, 2000, 3000]);
  });
  it("contains one unit", () => { expect(PAPRIKA_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PAPRIKA_DETAILS.nutrition).toEqual({ protein: 14, fat: 13, carbohydrate: 24, kcal: 269 });
  });
  it("has a minimum storage temperature of 5 degrees", () => { expect(PAPRIKA_DETAILS.minimumTemperature).toBe(5); });
  it("has a maximum storage temperature of 25 degrees", () => { expect(PAPRIKA_DETAILS.maximumTemperature).toBe(25); });
  it("has a maximum humidity of 75 percent", () => { expect(PAPRIKA_DETAILS.maximumHumidity).toBe(75); });
});