import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";
import productImage from "../assets/herring-roe-product.jpg.asset.json";
import weightImage from "../assets/herring-roe-weight.jpg.asset.json";
import nutritionImage from "../assets/herring-roe-nutrition.jpg.asset.json";

describe("Herring roe confirmed data", () => {
  const details = PRODUCT_DETAILS["beer-7"];
  if (!details) throw new Error("Missing herring roe details");

  it("adds a separate product without changing existing roe identities", () => {
    expect(getProduct("beer-7")?.title).toBe("Икра сельди");
    expect(getProduct("beer-6")?.title).toBe("Икра окуня");
    expect(getProduct("beer-5")?.title).toBe("Икра наваги");
    expect(getProduct("beer-4")?.title).toBe("Икра воблы");
    expect(getProduct("beer-3")?.title).toBe("Икра минтая");
    expect(searchSite("Икра сельди").find((item) => item.title === "Икра сельди")?.hash).toBe("product-beer-7");
  });
  it("uses the confirmed composition", () => {
    expect(details.composition).toBe("икра сельди, нитритная соль");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 56, fat: 7, carbohydrate: 15, kcal: 347 });
  });
  it("does not borrow unconfirmed storage limits", () => {
    expect(details.minimumTemperature).toBeUndefined();
    expect(details.maximumTemperature).toBeUndefined();
    expect(details.maximumHumidity).toBeUndefined();
  });
  it("synchronizes the preview with the gallery and appends one storage slide", () => {
    const product = getProduct("beer-7");
    if (!product) throw new Error("Missing herring roe product");
    expect(getProductPreview(product)).toBe(productImage.url);
    expect(getProductGallery(product).slice(0, 3)).toEqual([productImage.url, weightImage.url, nutritionImage.url]);
    expect(getProductGallery(product)).toHaveLength(4);
  });
});