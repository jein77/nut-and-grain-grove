import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import ziraHero from "@/assets/zira-hero.png.asset.json";
import ziraProps from "@/assets/zira-props.png.asset.json";
import storageLight from "@/assets/jar-storage-light.jpg.asset.json";

describe("Зира молотая supplied rules", () => {
  const details = PRODUCT_DETAILS["spices-24"];

  it("is registered in the spices section", () => {
    const product = getProduct("spices-24");
    expect(product?.title).toBe("Зира молотая");
    expect(product?.category.id).toBe("spices");
  });

  it("does not invent weights: none are confirmed by the label", () => {
    expect(details?.weights).toEqual([]);
    expect(details?.defaultWeight).toBeUndefined();
  });

  it("does not claim a composition or nutrition not confirmed by the label", () => {
    expect(details?.composition).toBeUndefined();
    expect(details?.nutrition).toBeUndefined();
  });

  it("is a ground monospice", () => {
    expect(details?.form).toBe("Молотая");
    expect(details?.type).toBe("Моно приправы, специи и травы");
  });

  it("has the documented storage conditions without invented numbers", () => {
    expect(details?.storage).toBe("Хранить в плотно закрытой упаковке в сухом месте, вдали от источников тепла и света. Срок годности — согласно маркировке упаковки.");
    expect(details?.maximumTemperature).toBeUndefined();
    expect(details?.maximumHumidity).toBeUndefined();
  });

  it("has a preview equal to the first gallery photo and exactly one storage photo", () => {
    const product = getProduct("spices-24");
    if (!product) throw new Error("Missing product");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(ziraHero.url);
    expect(gallery).toEqual([ziraHero.url, ziraProps.url, storageLight.url]);
    expect(gallery.filter((src) => src === storageLight.url)).toHaveLength(1);
  });
});
