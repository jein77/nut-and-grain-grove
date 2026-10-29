import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";

describe("Premium pilaf seasoning documented rules", () => {
  const details = PRODUCT_DETAILS["spices-20"];
  it("offers only documented 100 g", () => { expect(details?.weights).toEqual([100]); });
  it("starts at 100 g", () => { expect(details?.defaultWeight).toBe(100); });
  it("has supplied ingredients including cumin and barberry", () => { expect(details?.composition).toBe("морковь;лук репчатый;чеснок;куркума;кориандр;тмин;кумин;барбарис;зелень петрушки;перец красный острый;зелень укропа"); });
  it("has supplied nutrition", () => { expect(details?.nutrition).toEqual({ protein: 10, fat: 2.6, carbohydrate: 25.7, kcal: 166 }); });
  it("is a spice mixture", () => { expect(details?.type).toBe("Смесь приправ, специй и трав"); });
  it("has medium grind", () => { expect(details?.grind).toBe("Средний"); });
  it("is ground", () => { expect(details?.form).toBe("Молотый"); });
  it("is for pilaf", () => { expect(details?.purpose).toBe("для плова"); });
  it("contains one unit", () => { expect(details?.units).toBe(1); });
  it("has maximum temperature 25", () => { expect(details?.maximumTemperature).toBe(25); });
  it("has maximum humidity 75", () => { expect(details?.maximumHumidity).toBe(75); });
});