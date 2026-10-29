import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";

describe("Cinnamon sticks documented rules", () => {
  const details = PRODUCT_DETAILS["spices-8"];
  it("offers only documented 100 g", () => { expect(details?.weights).toEqual([100]); });
  it("starts at 100 g", () => { expect(details?.defaultWeight).toBe(100); });
  it("contains cinnamon only", () => { expect(details?.composition).toBe("Корица"); });
  it("has supplied nutrition", () => { expect(details?.nutrition).toEqual({ protein: 4, fat: 1.25, carbohydrate: 27.5, kcal: 137 }); });
  it("is mono spice", () => { expect(details?.type).toBe("Моно приправы, специи и травы"); });
  it("is whole", () => { expect(details?.form).toBe("Цельный"); });
  it("contains one unit", () => { expect(details?.units).toBe(1); });
  it("has maximum temperature 25", () => { expect(details?.maximumTemperature).toBe(25); });
  it("has maximum humidity 75", () => { expect(details?.maximumHumidity).toBe(75); });
});