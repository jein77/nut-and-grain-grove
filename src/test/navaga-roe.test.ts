import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProductGallery, getProductPreview } from "../lib/product-images";
import { getProduct, searchSite } from "../lib/site";
import productImage from "../assets/navaga-roe-product.jpg.asset.json";
import weightImage from "../assets/navaga-roe-weight.jpg.asset.json";
import nutritionImage from "../assets/navaga-roe-nutrition.jpg.asset.json";

describe("Navaga roe confirmed data", () => {
  const details = PRODUCT_DETAILS["beer-5"];
  if (!details) throw new Error("Missing navaga roe data");
  it("adds navaga without changing existing roe identities", () => {
    expect(getProduct("beer-5")?.title).toBe("Икра наваги");
    expect(getProduct("beer-3")?.title).toBe("Икра минтая");
    expect(getProduct("beer-4")?.title).toBe("Икра воблы");
    expect(searchSite("Икра наваги").find((item) => item.title === "Икра наваги")?.hash).toBe("product-beer-5");
  });
  it("contains the supplied composition", () => {
    expect(getProductComposition("beer-5")).toBe("икра наваги, нитритная соль");
  });
  it("offers the five confirmed weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses nutrition from the supplied table", () => {
    expect(details.nutrition).toEqual({ protein: 46, fat: 8, carbohydrate: 15, kcal: 316 });
  });
  it("limits storage temperature to the confirmed 25 degrees", () => {
    expect(details.maximumTemperature).toBe(25);
    expect(details.storage).toContain("не выше 25°C");
  });
  it("limits relative humidity to the confirmed 75 percent", () => {
    expect(details.maximumHumidity).toBe(75);
    expect(details.storage).toContain("влажности воздуха не более 75%");
  });
  it("uses the product photo for the preview and adds one storage slide", () => {
    const product = getProduct("beer-5");
    if (!product) throw new Error("Missing navaga product");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(productImage.url);
    expect(gallery.slice(0, 3)).toEqual([productImage.url, weightImage.url, nutritionImage.url]);
    expect(gallery).toHaveLength(4);
  });
});