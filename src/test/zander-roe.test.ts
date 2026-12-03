import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "../lib/product-details";
import { getProduct, searchSite } from "../lib/site";
import { getProductGallery, getProductPreview } from "../lib/product-images";
import productImage from "../assets/zander-roe-product.jpg.asset.json";
import weightImage from "../assets/zander-roe-weight.jpg.asset.json";
import nutritionImage from "../assets/zander-roe-nutrition.jpg.asset.json";

describe("Zander roe confirmed data", () => {
  const details = PRODUCT_DETAILS["beer-8"];
  if (!details) throw new Error("Missing zander roe details");
  it("adds a separate product and preserves existing roe identities", () => {
    expect(getProduct("beer-8")?.title).toBe("Икра судака");
    expect(getProduct("beer-7")?.title).toBe("Икра сельди");
    expect(getProduct("beer-6")?.title).toBe("Икра окуня");
    expect(getProduct("beer-5")?.title).toBe("Икра наваги");
    expect(searchSite("Икра судака").find((item) => item.title === "Икра судака")?.hash).toBe("product-beer-8");
  });
  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });
  it("uses the supplied nutrition", () => {
    expect(details.nutrition).toEqual({ protein: 36, fat: 4, carbohydrate: 15, kcal: 240 });
  });
  it("uses the confirmed composition", () => {
    expect(getProductComposition("beer-8")).toBe("икра судака, нитритная соль");
  });
  it("does not borrow unconfirmed storage limits", () => {
    expect(details.minimumTemperature).toBeUndefined();
    expect(details.maximumTemperature).toBeUndefined();
    expect(details.maximumHumidity).toBeUndefined();
  });
  it("synchronizes preview and gallery and appends one storage slide", () => {
    const product = getProduct("beer-8");
    if (!product) throw new Error("Missing zander roe product");
    expect(getProductPreview(product)).toBe(productImage.url);
    expect(getProductGallery(product).slice(0, 3)).toEqual([productImage.url, weightImage.url, nutritionImage.url]);
    expect(getProductGallery(product)).toHaveLength(4);
  });
});