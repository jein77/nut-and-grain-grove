import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";

describe("Pollock roe confirmed data", () => {
  const details = PRODUCT_DETAILS["beer-3"];
  if (!details) throw new Error("Pollock roe details missing");
  it("replaces crackers without moving the other products", () => {
    expect(getProduct("beer-3")?.title).toBe("Икра минтая");
    expect(getProduct("beer-4")?.title).toBe("Икра воблы");
    expect(searchSite("Икра минтая").find((result) => result.title === "Икра минтая")?.hash).toBe("product-beer-3");
  });
  it("contains the supplied ingredients", () => {
    expect(getProductComposition("beer-3")).toBe("икра минтая, нитритная соль");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition per 100 grams", () => {
    expect(details.nutrition).toEqual({ protein: 56, fat: 4, carbohydrate: 15, kcal: 320 });
  });
  it("stores it under the same confirmed limits as vobla roe", () => {
    expect(details.storage).toBe("При температуре не выше 25°C и относительной влажности воздуха не более 75%");
    expect(details.maximumTemperature).toBe(25);
    expect(details.maximumHumidity).toBe(75);
  });
});