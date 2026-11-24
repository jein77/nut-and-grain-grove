import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import badiyanHero from "@/assets/badiyan-hero.png.asset.json";
import badiyanProps from "@/assets/badiyan-props.png.asset.json";
import badiyanStorage from "@/assets/badiyan-storage.png.asset.json";
import storageLight from "@/assets/jar-storage-light.jpg.asset.json";

describe("Бадьян supplied rules", () => {
  const details = PRODUCT_DETAILS["spices-23"];

  it("is registered in the spices section", () => {
    const product = getProduct("spices-23");
    expect(product?.title).toBe("Бадьян");
    expect(product?.category.id).toBe("spices");
  });

  it("offers the documented weights", () => {
    expect(details?.weights).toEqual([100, 200, 300, 500]);
  });

  it("starts at 100 g", () => {
    expect(details?.defaultWeight).toBe(100);
  });

  it("has the documented composition", () => {
    expect(details?.composition).toBe("Бадьян (звездчатый анис)");
  });

  it("has documented nutrition per 100 g", () => {
    expect(details?.nutrition).toEqual({ protein: 17, fat: 16, carbohydrate: 35, kcal: 337 });
  });

  it("is a whole monospice", () => {
    expect(details?.form).toBe("Цельный");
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
    const product = getProduct("spices-23");
    if (!product) throw new Error("Missing product");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(badiyanHero.url);
    expect(gallery).toEqual([badiyanHero.url, badiyanProps.url, badiyanStorage.url]);
    expect(gallery.filter((src) => src === badiyanStorage.url)).toHaveLength(1);
    expect(gallery).not.toContain(storageLight.url);
  });
});
