import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";

describe("Chicken seasoning documented specifications", () => {
  const details = PRODUCT_DETAILS["spices-18"];
  it("offers only the documented 100 g weight", () => { expect(details?.weights).toEqual([100]); });
  it("starts at 100 g", () => { expect(details?.defaultWeight).toBe(100); });
  it("has all ten supplied ingredients", () => { expect(details?.composition).toBe("лук репчатый;паприка красная;чеснок;морковь;кориандр;куркума;майоран;зелень петрушки;перец красный острый;имбирь"); });
  it("has supplied nutrition", () => { expect(details?.nutrition).toEqual({ protein: 7.3, fat: 1.6, carbohydrate: 21.1, kcal: 128 }); });
  it("is a spice mixture", () => { expect(details?.type).toBe("Смесь приправ, специй и трав"); });
  it("has fine grind", () => { expect(details?.grind).toBe("Мелкий"); });
  it("is ground", () => { expect(details?.form).toBe("Молотый"); });
  it("is for poultry", () => { expect(details?.purpose).toBe("для птицы"); });
  it("contains one unit", () => { expect(details?.units).toBe(1); });
  it("has maximum temperature 25 C", () => { expect(details?.maximumTemperature).toBe(25); });
  it("has maximum humidity 75 percent", () => { expect(details?.maximumHumidity).toBe(75); });
});