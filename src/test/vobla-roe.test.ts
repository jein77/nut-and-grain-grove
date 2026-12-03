import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";

describe("Vobla roe confirmed data", () => {
  const details = PRODUCT_DETAILS["beer-4"];
  if (!details) throw new Error("Vobla roe details missing");
  it("replaces the dried fish without changing its stable ID", () => {
    expect(getProduct("beer-4")?.title).toBe("Икра воблы");
    expect(searchSite("Икра воблы").find((result) => result.title === "Икра воблы")?.hash).toBe("product-beer-4");
  });
  it("uses the confirmed composition", () => {
    expect(getProductComposition("beer-4")).toBe("икра воблы, нитритная соль");
  });
  it("offers exactly the five supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the nutrition from the uploaded table", () => {
    expect(details.nutrition).toEqual({ protein: 46, fat: 3, carbohydrate: 15, kcal: 271 });
  });
  it("uses the confirmed standard maximum temperature", () => {
    expect(details.maximumTemperature).toBe(25);
    expect(details.storage).toContain("не выше 25°C");
  });
  it("uses the confirmed standard maximum humidity", () => {
    expect(details.maximumHumidity).toBe(75);
    expect(details.storage).toContain("не более 75%");
  });
});