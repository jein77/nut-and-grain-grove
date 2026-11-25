import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import ziraHero from "@/assets/zira-hero.png.asset.json";
import ziraProps from "@/assets/zira-props.jpg";
import ziraDish from "@/assets/zira-dish.jpg";
import storageLight from "@/assets/jar-storage-light.jpg.asset.json";

describe("Зира молотая supplied rules", () => {
  const details = PRODUCT_DETAILS["spices-24"];

  it("is registered in the spices section", () => {
    const product = getProduct("spices-24");
    expect(product?.title).toBe("Зира молотая");
    expect(product?.category.id).toBe("spices");
  });

  it("offers the documented weights", () => {
    expect(details?.weights).toEqual([100, 200, 300, 500]);
  });

  it("starts at 100 g", () => {
    expect(details?.defaultWeight).toBe(100);
  });

  it("has the documented composition", () => {
    expect(details?.composition).toBe("зира молотая (кумин)");
  });

  it("has nutrition per 100 g from open sources", () => {
    expect(details?.nutrition).toEqual({ protein: 17.8, fat: 22.3, carbohydrate: 44.2, kcal: 375 });
  });

  it("is a ground monospice", () => {
    expect(details?.form).toBe("Молотый");
    expect(details?.type).toBe("Моно приправы, специи и травы");
  });

  it("contains one unit", () => {
    expect(details?.units).toBe(1);
  });

  it("has the documented storage limits", () => {
    expect(details?.maximumTemperature).toBe(25);
    expect(details?.maximumHumidity).toBe(75);
    expect(details?.storage).toBe("При температуре не выше 25°C и относительной влажности воздуха не более 75%");
  });

  it("has a preview equal to the first gallery photo and exactly one storage photo", () => {
    const product = getProduct("spices-24");
    if (!product) throw new Error("Missing product");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(ziraHero.url);
    expect(gallery).toEqual([ziraHero.url, ziraProps, ziraDish, storageLight.url]);
    expect(gallery.filter((src) => src === storageLight.url)).toHaveLength(1);
  });
});
