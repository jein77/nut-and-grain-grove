import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import ziraHero from "@/assets/zira-hero.png.asset.json";
import ziraVertical from "@/assets/zira-vertical.png.asset.json";
import storageLight from "@/assets/jar-storage-light.jpg.asset.json";

describe("Зира молотая supplied rules", () => {
  const details = PRODUCT_DETAILS["spices-24"];

  it("is registered in the spices section", () => {
    const product = getProduct("spices-24");
    expect(product?.title).toBe("Зира молотая");
    expect(product?.category.id).toBe("spices");
  });

  it("has the documented composition", () => {
    expect(details?.composition).toBe("зира молотая (кумин)");
  });

  it("is a ground monospice", () => {
    expect(details?.form).toBe("Молотая");
    expect(details?.type).toBe("Моно приправы, специи и травы");
  });

  it("has no invented weights, nutrition or storage numbers", () => {
    expect(details?.weights).toEqual([]);
    expect(details?.defaultWeight).toBeUndefined();
    expect(details?.nutrition).toBeUndefined();
    expect(details?.units).toBeUndefined();
    expect(details?.maximumTemperature).toBeUndefined();
    expect(details?.maximumHumidity).toBeUndefined();
  });

  it("uses the neutral storage recommendation without numbers", () => {
    expect(details?.storage).toBe("Хранить плотно закрытым в сухом, прохладном и защищённом от света месте, вдали от источников тепла и влаги.");
  });

  it("has a preview equal to the first gallery photo and exactly one storage photo", () => {
    const product = getProduct("spices-24");
    if (!product) throw new Error("Missing product");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(ziraHero.url);
    expect(gallery).toEqual([ziraHero.url, ziraVertical.url, storageLight.url]);
    expect(gallery.filter((src) => src === storageLight.url)).toHaveLength(1);
  });
});
