import { describe, expect, it } from "vitest";
import { PEPPERCORN_DETAILS, PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import productImage from "@/assets/peppercorn-product.jpg";
import storage from "@/assets/jar-storage-light.jpg.asset.json";

describe("Peppercorn document specifications", () => {
  it("offers only the six supplied weights", () => { expect(PEPPERCORN_DETAILS.weights).toEqual([80, 100, 150, 200, 350, 500]); });
  it("uses the pictured 170 gram weight initially", () => { expect(PEPPERCORN_DETAILS.defaultWeight).toBe(170); });
  it("contains only black peppercorns", () => { expect(PEPPERCORN_DETAILS.composition).toBe("перец черный горошек"); });
  it("is whole", () => { expect(PEPPERCORN_DETAILS.form).toBe("Цельный"); });
  it("contains one unit", () => { expect(PEPPERCORN_DETAILS.units).toBe(1); });
  it("has the supplied nutrition per 100 grams", () => { expect(PEPPERCORN_DETAILS.nutrition).toEqual({ protein: 11, fat: 3.3, carbohydrate: 38.3, kcal: 227 }); });
  it("has minimum temperature 5 degrees", () => { expect(PEPPERCORN_DETAILS.minimumTemperature).toBe(5); });
  it("has maximum temperature 25 degrees", () => { expect(PEPPERCORN_DETAILS.maximumTemperature).toBe(25); });
  it("has maximum humidity 75 percent", () => { expect(PEPPERCORN_DETAILS.maximumHumidity).toBe(75); });
  it("is registered separately from the four pepper mix", () => {
    expect(getProduct("spices-15")?.title).toBe("Перец горошек");
    expect(PRODUCT_DETAILS["spices-15"]).toBe(PEPPERCORN_DETAILS);
    expect(PRODUCT_DETAILS["spices-3"]).not.toBe(PEPPERCORN_DETAILS);
  });
  it("uses the first photo for preview and adds the storage slide once", () => {
    const product = getProduct("spices-15");
    if (!product) throw new Error("Peppercorn product missing");
    expect(getProductPreview(product)).toBe(productImage);
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(gallery.filter((src) => src === storage.url)).toHaveLength(1);
  });
});