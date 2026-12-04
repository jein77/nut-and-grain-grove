import { describe, expect, it } from "vitest";
import passionfruitProduct from "@/assets/freeze-dried-passionfruit-product.png.asset.json";
import passionfruitWeight from "@/assets/freeze-dried-passionfruit-weight.png.asset.json";
import passionfruitNutrition from "@/assets/freeze-dried-passionfruit-nutrition.png.asset.json";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import { getProduct, searchSite } from "@/lib/site";

describe("Freeze-dried passionfruit confirmed data", () => {
  const details = PRODUCT_DETAILS["berries-7"];
  if (!details) throw new Error("Missing freeze-dried passionfruit details");

  it("adds passionfruit to freeze-dried berries without changing neighboring product identities", () => {
    expect(getProduct("berries-7")?.title).toBe("Маракуйя сублимированная");
    expect(getProduct("berries-7")?.category.title).toBe("Сублимированные ягоды");
    expect(getProduct("berries-6")?.title).toBe("Дыня сублимированная");
    expect(getProduct("bakery-5")?.title).toBe("Вишня сублимированная");
    expect(searchSite("Маракуйя сублимированная").find((item) => item.title === "Маракуйя сублимированная")?.hash).toBe("product-berries-7");
  });

  it("uses the supplied composition", () => {
    expect(getProductComposition("berries-7")).toBe("маракуйя сублимированная кусочки");
  });

  it("offers exactly the five supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });

  it("uses the exact supplied nutrition and the storage pattern of comparable products", () => {
    expect(details.nutrition).toEqual({ protein: 10, fat: 3, carbohydrate: 75, kcal: 371 });
    expect(details.storage).toBe("При температуре не выше 25°C и относительной влажности воздуха не более 75%");
    expect(details.maximumTemperature).toBe(25);
    expect(details.maximumHumidity).toBe(75);
    expect(details.minimumTemperature).toBeUndefined();
  });

  it("uses product-specific photos with a synchronized preview and one storage slide", () => {
    const product = getProduct("berries-7");
    const melon = getProduct("berries-6");
    if (!product || !melon) throw new Error("Missing products");
    const gallery = getProductGallery(product);
    expect(getProductPreview(product)).toBe(passionfruitProduct.url);
    expect(gallery.slice(0, 3)).toEqual([passionfruitProduct.url, passionfruitWeight.url, passionfruitNutrition.url]);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(gallery.slice(0, 3).every((image) => !getProductGallery(melon).includes(image))).toBe(true);
  });
});
