import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import { getProduct, searchSite } from "@/lib/site";

describe("Freeze-dried apple confirmed data", () => {
  const details = PRODUCT_DETAILS["berries-9"];
  if (!details) throw new Error("Missing apple details");

  it("adds apple to freeze-dried berries without changing existing products", () => {
    expect(getProduct("berries-9")?.title).toBe("Яблоко сублимированное");
    expect(getProduct("berries-9")?.category.title).toBe("Сублимированные ягоды");
    expect(searchSite("Яблоко сублимированное")[0]?.hash).toBe("product-berries-9");
    expect(getProduct("bakery-6")?.title).toBe("Клубника сублимированная");
    expect(getProduct("bakery-5")?.title).toBe("Вишня сублимированная");
    expect(getProduct("berries-6")?.title).toBe("Дыня сублимированная");
    expect(getProduct("berries-7")?.title).toBe("Маракуйя сублимированная");
  });

  it("uses the supplied composition", () => {
    expect(getProductComposition("berries-9")).toBe("яблоко сублимированное кусочки");
  });

  it("offers exactly the supplied weights", () => {
    expect(details.weights).toEqual([100, 150, 200, 350, 500]);
  });

  it("uses nutrition from the supplied table", () => {
    expect(details.nutrition).toEqual({ protein: 1, fat: 0, carbohydrate: 91, kcal: 369 });
  });

  it("does not invent unconfirmed storage limits", () => {
    expect(details.storage).toBe("Условия хранения уточняются.");
    expect(details.maximumTemperature).toBeUndefined();
    expect(details.maximumHumidity).toBeUndefined();
  });

  it("provides three distinct apple photos and one storage slide with matching catalog preview", () => {
    const apple = getProduct("berries-9");
    const strawberry = getProduct("bakery-6");
    if (!apple || !strawberry) throw new Error("Missing products");
    const gallery = getProductGallery(apple);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(apple)).toBe(gallery[0]);
    expect(gallery.slice(0, 3).every((image) => !getProductGallery(strawberry).includes(image))).toBe(true);
  });
});