import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";

describe("Fish seasoning documented rules", () => {
  const details = PRODUCT_DETAILS["spices-19"];
  it("offers only documented 100 g", () => { expect(details?.weights).toEqual([100]); });
  it("starts at 100 g", () => { expect(details?.defaultWeight).toBe(100); });
  it("has all supplied ingredients", () => { expect(details?.composition).toBe("кориандр; паприка красная; морковь; зелень укропа; куркума; перец красный острый; лук репчатый; зелень петрушки; паприка зеленая; крахмал кукурузный; горчичный порошок; тмин; сахар; тимьян; лавровый лист; перец душистый; лимонная кислота"); });
  it("has supplied nutrition", () => { expect(details?.nutrition).toEqual({ protein: 6, fat: 2.5, carbohydrate: 25, kcal: 146 }); });
  it("is a spice mixture", () => { expect(details?.type).toBe("Смесь приправ, специй и трав"); });
  it("has medium grind", () => { expect(details?.grind).toBe("Средний"); });
  it("is ground", () => { expect(details?.form).toBe("Молотый"); });
  it("is for fish and seafood", () => { expect(details?.purpose).toBe("для рыбы и морепродуктов"); });
  it("contains one unit", () => { expect(details?.units).toBe(1); });
  it("has maximum temperature 25", () => { expect(details?.maximumTemperature).toBe(25); });
  it("has maximum humidity 75", () => { expect(details?.maximumHumidity).toBe(75); });
});