import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";

describe("Barbecue seasoning documented rules", () => {
  const details = PRODUCT_DETAILS["spices-9"];
  it("offers only documented 100 g", () => { expect(details?.weights).toEqual([100]); });
  it("starts at 100 g", () => { expect(details?.defaultWeight).toBe(100); });
  it("has supplied ingredients", () => { expect(details?.composition).toBe("паприка красная; лук репчатый; кориандр; чеснок; перец красный острый; лавровый лист; базилик; зелень петрушки; тмин; имбирь; майоран; перец душистый"); });
  it("has supplied nutrition", () => { expect(details?.nutrition).toEqual({ protein: 8, fat: 3, carbohydrate: 18, kcal: 131 }); });
  it("is a mixture", () => { expect(details?.type).toBe("Смесь приправ, специй и трав"); });
  it("has fine grind", () => { expect(details?.grind).toBe("Мелкий"); });
  it("is ground", () => { expect(details?.form).toBe("Молотый"); });
  it("is for grilled dishes", () => { expect(details?.purpose).toBe("для блюд на гриле"); });
  it("contains one unit", () => { expect(details?.units).toBe(1); });
  it("has maximum temperature 25", () => { expect(details?.maximumTemperature).toBe(25); });
  it("has maximum humidity 75", () => { expect(details?.maximumHumidity).toBe(75); });
});