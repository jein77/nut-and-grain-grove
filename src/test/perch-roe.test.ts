import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";
import productImage from "../assets/perch-roe-product.jpg.asset.json";
import weightImage from "../assets/perch-roe-weight.jpg.asset.json";
import nutritionImage from "../assets/perch-roe-nutrition.jpg.asset.json";

describe("Perch roe confirmed data", () => {
  const details = PRODUCT_DETAILS["beer-6"];
  if (!details) throw new Error("Missing perch details");
  it("adds perch while preserving the existing roe identities", () => {
    expect(getProduct("beer-6")?.title).toBe("Икра окуня");
    expect(getProduct("beer-5")?.title).toBe("Икра наваги");
    expect(getProduct("beer-4")?.title).toBe("Икра воблы");
    expect(getProduct("beer-3")?.title).toBe("Икра минтая");
    expect(searchSite("Икра окуня").find((item) => item.title === "Икра окуня")?.hash).toBe("product-beer-6");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the confirmed composition", () => {
    expect(details.composition).toBe("икра окуня, нитритная соль");
  });
  it("uses the confirmed storage limits", () => {
    expect(details.storage).toBe(
      "При температуре не выше 25°C и относительной влажности воздуха не более 75%",
    );
    expect(details.maximumTemperature).toBe(25);
    expect(details.maximumHumidity).toBe(75);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 36, fat: 4, carbohydrate: 15, kcal: 240 });
  });
  it("keeps the preview and gallery synchronized", () => {
    const product = getProduct("beer-6");
    if (!product) throw new Error("Missing perch product");
    expect(getProductPreview(product)).toBe(productImage.url);
    const gallery = getProductGallery(product);
    expect(gallery.slice(0, 3)).toEqual([productImage.url, weightImage.url, nutritionImage.url]);
    expect(gallery).toHaveLength(4);
  });
});