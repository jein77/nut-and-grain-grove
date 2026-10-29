import { describe, expect, it } from "vitest";
import { PAPRIKA_DETAILS, TURMERIC_DETAILS, PEPPER_DETAILS, ONION_DETAILS, SEASONING_DETAILS, GARLIC_DETAILS, GINGER_DETAILS, HMELI_DETAILS, CLOVE_DETAILS, MUSTARD_DETAILS, CORIANDER_DETAILS, CUMIN_DETAILS, PRODUCT_DETAILS } from "@/lib/product-details";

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

describe("Pepper mix document specifications", () => {
  it("offers weights up to 600 grams without 1000, 2000 and 3000", () => {
    expect(PEPPER_DETAILS.weights).toEqual([100, 150, 200, 250, 400, 500, 600]);
  });
  it("contains the four peppers", () => {
    expect(PEPPER_DETAILS.composition).toBe("перец черный, перец белый, перец зеленый, перец розовый");
  });
  it("is whole peppercorns", () => { expect(PEPPER_DETAILS.form).toBe("Цельный"); });
  it("contains one unit", () => { expect(PEPPER_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => {
    expect(PEPPER_DETAILS.nutrition).toEqual({ protein: 10, fat: 4, carbohydrate: 39, kcal: 232 });
  });
  it("has a maximum storage temperature of 25 degrees", () => { expect(PEPPER_DETAILS.maximumTemperature).toBe(25); });
  it("has a maximum humidity of 75 percent", () => { expect(PEPPER_DETAILS.maximumHumidity).toBe(75); });
  it("is registered under its own slug", () => {
    expect(PRODUCT_DETAILS["spices-3"]).toBe(PEPPER_DETAILS);
  });
});

describe("Fried onion document specifications", () => {
  it("offers the supplied weights without 1000, 2000 and 3000", () => {
    expect(ONION_DETAILS.weights).toEqual([60, 90, 120, 150, 240, 300, 360, 400, 800, 1600, 2400]);
  });
  it("contains the onion composition", () => {
    expect(ONION_DETAILS.composition).toBe("лук репчатый; масло растительное; пшеничная мука; соль");
  });
  it("is crushed", () => { expect(ONION_DETAILS.form).toBe("Измельченный"); });
  it("contains one unit", () => { expect(ONION_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => {
    expect(ONION_DETAILS.nutrition).toEqual({ protein: 6, fat: 43, carbohydrate: 41, kcal: 576 });
  });
  it("has a minimum storage temperature of 5 degrees", () => { expect(ONION_DETAILS.minimumTemperature).toBe(5); });
  it("has a maximum storage temperature of 25 degrees", () => { expect(ONION_DETAILS.maximumTemperature).toBe(25); });
  it("has a maximum humidity of 75 percent", () => { expect(ONION_DETAILS.maximumHumidity).toBe(75); });
  it("is registered under its own slug", () => {
    expect(PRODUCT_DETAILS["spices-4"]).toBe(ONION_DETAILS);
  });
});

describe("Universal seasoning document specifications", () => {
  it("offers weights up to 600 grams without 1000, 2000 and 3000", () => {
    expect(SEASONING_DETAILS.weights).toEqual([100, 150, 200, 250, 400, 500, 600]);
  });
  it("contains the supplied composition", () => {
    expect(SEASONING_DETAILS.composition).toBe("лук репчатый; морковь; семена горчицы; чеснок; куркума; зелень укропа; зелень петрушки; перец красный острый");
  });
  it("is ground", () => { expect(SEASONING_DETAILS.form).toBe("Молотый"); });
  it("contains one unit", () => { expect(SEASONING_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => {
    expect(SEASONING_DETAILS.nutrition).toEqual({ protein: 10.1, fat: 2.8, carbohydrate: 30.7, kcal: 188 });
  });
  it("has a maximum storage temperature of 25 degrees", () => { expect(SEASONING_DETAILS.maximumTemperature).toBe(25); });
  it("has a maximum humidity of 75 percent", () => { expect(SEASONING_DETAILS.maximumHumidity).toBe(75); });
  it("is registered under its own slug", () => {
    expect(PRODUCT_DETAILS["spices-10"]).toBe(SEASONING_DETAILS);
  });
});

describe("Garlic document specifications", () => {
  it("offers the weights 120, 200, 300, 350, 500 and 800 grams", () => { expect(GARLIC_DETAILS.weights).toEqual([120, 200, 300, 350, 500, 800]); });
  it("defaults to 200 grams", () => { expect(GARLIC_DETAILS.defaultWeight).toBe(200); });
  it("contains only dried garlic", () => { expect(GARLIC_DETAILS.composition).toBe("чеснок сушенный"); });
  it("is crushed", () => { expect(GARLIC_DETAILS.form).toBe("Измельченный"); });
  it("contains one unit", () => { expect(GARLIC_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => { expect(GARLIC_DETAILS.nutrition).toEqual({ protein: 16.64, fat: 0.75, carbohydrate: 64, kcal: 330 }); });
  it("has maximum storage temperature 25 degrees", () => { expect(GARLIC_DETAILS.maximumTemperature).toBe(25); });
  it("has maximum humidity 75 percent", () => { expect(GARLIC_DETAILS.maximumHumidity).toBe(75); });
  it("is registered independently", () => { expect(PRODUCT_DETAILS["spices-5"]).toBe(GARLIC_DETAILS); });
});

describe("Ginger document specifications", () => {
  it("offers weights up to 600 grams without the large packs", () => { expect(GINGER_DETAILS.weights).toEqual([100, 150, 200, 250, 400, 450, 600]); });
  it("defaults to 200 grams", () => { expect(GINGER_DETAILS.defaultWeight).toBe(200); });
  it("contains only ground ginger root", () => { expect(GINGER_DETAILS.composition).toBe("корень имбиря молотый"); });
  it("is ground", () => { expect(GINGER_DETAILS.form).toBe("Молотый"); });
  it("contains one unit", () => { expect(GINGER_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => { expect(GINGER_DETAILS.nutrition).toEqual({ protein: 9, fat: 4.2, carbohydrate: 57.5, kcal: 304 }); });
  it("has maximum storage temperature 25 degrees", () => { expect(GINGER_DETAILS.maximumTemperature).toBe(25); });
  it("has maximum humidity 75 percent", () => { expect(GINGER_DETAILS.maximumHumidity).toBe(75); });
  it("is registered independently", () => { expect(PRODUCT_DETAILS["spices-6"]).toBe(GINGER_DETAILS); });
});

describe("Khmeli-suneli document specifications", () => {
  it("offers the supplied weights 100 to 650 grams", () => { expect(HMELI_DETAILS.weights).toEqual([100, 150, 200, 250, 500, 650]); });
  it("contains the supplied composition", () => { expect(HMELI_DETAILS.composition).toBe("кориандр; куркума; пажитник; перец красный острый; лавровый лист; семена укропа; лук порей; базилик; зелень укропа; майоран"); });
  it("is ground", () => { expect(HMELI_DETAILS.form).toBe("Молотый"); });
  it("contains one unit", () => { expect(HMELI_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => { expect(HMELI_DETAILS.nutrition).toEqual({ protein: 3.3, fat: 2.2, carbohydrate: 16.6, kcal: 99 }); });
  it("has maximum storage temperature 25 degrees", () => { expect(HMELI_DETAILS.maximumTemperature).toBe(25); });
  it("has maximum humidity 75 percent", () => { expect(HMELI_DETAILS.maximumHumidity).toBe(75); });
  it("is registered independently", () => { expect(PRODUCT_DETAILS["spices-7"]).toBe(HMELI_DETAILS); });
});

describe("Clove document specifications", () => {
  it("offers weights 80 to 500 grams", () => { expect(CLOVE_DETAILS.weights).toEqual([80, 100, 150, 200, 350, 500]); });
  it("contains only whole clove", () => { expect(CLOVE_DETAILS.composition).toBe("гвоздика целая"); });
  it("is whole", () => { expect(CLOVE_DETAILS.form).toBe("Цельный"); });
  it("has the supplied nutrition per 100 grams", () => { expect(CLOVE_DETAILS.nutrition).toEqual({ protein: 6, fat: 20, carbohydrate: 27, kcal: 312 }); });
  it("is registered independently", () => { expect(PRODUCT_DETAILS["spices-11"]).toBe(CLOVE_DETAILS); });
});

describe("Mustard seed document specifications", () => {
  it("offers weights 80 to 500 grams", () => { expect(MUSTARD_DETAILS.weights).toEqual([80, 100, 150, 200, 350, 500]); });
  it("contains only yellow mustard seeds", () => { expect(MUSTARD_DETAILS.composition).toBe("семена горчицы желтой"); });
  it("is whole", () => { expect(MUSTARD_DETAILS.form).toBe("Цельный"); });
  it("has the supplied nutrition per 100 grams", () => { expect(MUSTARD_DETAILS.nutrition).toEqual({ protein: 25.8, fat: 30.8, carbohydrate: 23.4, kcal: 474 }); });
  it("is registered independently", () => { expect(PRODUCT_DETAILS["spices-12"]).toBe(MUSTARD_DETAILS); });
});

describe("Coriander document specifications", () => {
  it("offers weights 80 to 500 grams", () => { expect(CORIANDER_DETAILS.weights).toEqual([80, 100, 150, 200, 350, 500]); });
  it("defaults to 150 grams", () => { expect(CORIANDER_DETAILS.defaultWeight).toBe(150); });
  it("contains only coriander", () => { expect(CORIANDER_DETAILS.composition).toBe("кориандр"); });
  it("is whole", () => { expect(CORIANDER_DETAILS.form).toBe("Цельный"); });
  it("has the supplied nutrition per 100 grams", () => { expect(CORIANDER_DETAILS.nutrition).toEqual({ protein: 12, fat: 18, carbohydrate: 13, kcal: 260 }); });
  it("has maximum storage temperature 25 degrees", () => { expect(CORIANDER_DETAILS.maximumTemperature).toBe(25); });
  it("has maximum humidity 75 percent", () => { expect(CORIANDER_DETAILS.maximumHumidity).toBe(75); });
  it("is registered independently", () => { expect(PRODUCT_DETAILS["spices-13"]).toBe(CORIANDER_DETAILS); });
});

describe("Cumin document specifications", () => {
  it("offers the nine confirmed weights up to 800 grams", () => {
    expect(CUMIN_DETAILS.weights).toEqual([120, 200, 240, 250, 300, 480, 500, 720, 800]);
  });
  it("defaults to 200 grams", () => { expect(CUMIN_DETAILS.defaultWeight).toBe(200); });
  it("contains only cumin seeds", () => { expect(CUMIN_DETAILS.composition).toBe("тмин семена"); });
  it("is whole", () => { expect(CUMIN_DETAILS.form).toBe("Цельный"); });
  it("contains one unit", () => { expect(CUMIN_DETAILS.units).toBe(1); });
  it("has no nutrition figures until the client supplies them", () => {
    expect(PRODUCT_DETAILS["spices-14"]?.nutrition).toBeUndefined();
  });
  it("has maximum storage temperature 25 degrees", () => { expect(CUMIN_DETAILS.maximumTemperature).toBe(25); });
  it("has maximum humidity 75 percent", () => { expect(CUMIN_DETAILS.maximumHumidity).toBe(75); });
  it("is registered independently", () => { expect(PRODUCT_DETAILS["spices-14"]).toBe(CUMIN_DETAILS); });
});
