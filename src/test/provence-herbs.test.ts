import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";

describe("Provence herbs documented rules", () => {
  const details = PRODUCT_DETAILS["spices-22"];
  it("offers only documented 100 g", () => { expect(details?.weights).toEqual([100]); });
  it("starts at 100 g", () => { expect(details?.defaultWeight).toBe(100); });
  it("has supplied ingredients", () => { expect(details?.composition).toBe("базилик, розмарин, майоран, орегано, тимьян, мята"); });
  it("has supplied nutrition", () => { expect(details?.nutrition).toEqual({ protein: 4.4, fat: 4.7, carbohydrate: 8.7, kcal: 95 }); });
  it("is a mixture", () => { expect(details?.type).toBe("Смесь приправ, специй и трав"); });
  it("has medium grind", () => { expect(details?.grind).toBe("Средний"); });
  it("is ground", () => { expect(details?.form).toBe("Молотый"); });
  it("has supplied purpose", () => { expect(details?.purpose).toBe("для мясных блюд, для курицы, для риса, макарон и пиццы"); });
  it("contains one unit", () => { expect(details?.units).toBe(1); });
  it("has maximum temperature 25", () => { expect(details?.maximumTemperature).toBe(25); });
  it("has maximum humidity 75", () => { expect(details?.maximumHumidity).toBe(75); });
});