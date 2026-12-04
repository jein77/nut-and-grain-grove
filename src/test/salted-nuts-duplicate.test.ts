import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { getProductGallery } from "@/lib/product-images";
import { getProduct } from "@/lib/site";

describe("Salted nuts duplicated into «Орехи, семечки»", () => {
  it("shows both cards in the nuts section and keeps the beer originals", () => {
    expect(getProduct("nuts-14")?.title).toBe("Арахис жареный соленый");
    expect(getProduct("nuts-14")?.category.title).toBe("Орехи, семечки");
    expect(getProduct("nuts-15")?.title).toBe("Фисташка жареная соленая");
    expect(getProduct("nuts-15")?.category.title).toBe("Орехи, семечки");
    expect(getProduct("beer-1")?.title).toBe("Арахис жареный соленый");
    expect(getProduct("beer-2")?.title).toBe("Фисташка жареная соленая");
  });

  it("reuses the confirmed data of the original cards under its own address", () => {
    const peanut = PRODUCT_DETAILS["nuts-14"];
    const pistachio = PRODUCT_DETAILS["nuts-15"];
    if (!peanut || !pistachio) throw new Error("Missing duplicated product details");
    expect(peanut.slug).toBe("nuts-14");
    expect(pistachio.slug).toBe("nuts-15");
    expect(peanut.composition).toBe(PRODUCT_DETAILS["beer-1"]?.composition);
    expect(peanut.weights).toEqual(PRODUCT_DETAILS["beer-1"]?.weights);
    expect(peanut.nutrition).toEqual(PRODUCT_DETAILS["beer-1"]?.nutrition);
    expect(pistachio.composition).toBe(PRODUCT_DETAILS["beer-2"]?.composition);
    expect(pistachio.weights).toEqual(PRODUCT_DETAILS["beer-2"]?.weights);
    expect(pistachio.nutrition).toEqual(PRODUCT_DETAILS["beer-2"]?.nutrition);
  });

  it("shows the same photos as the original cards", () => {
    const peanut = getProduct("nuts-14");
    const peanutOriginal = getProduct("beer-1");
    const pistachio = getProduct("nuts-15");
    const pistachioOriginal = getProduct("beer-2");
    if (!peanut || !peanutOriginal || !pistachio || !pistachioOriginal) throw new Error("Missing products");
    expect(getProductGallery(peanut)).toEqual(getProductGallery(peanutOriginal));
    expect(getProductGallery(pistachio)).toEqual(getProductGallery(pistachioOriginal));
  });
});
