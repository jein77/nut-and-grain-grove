import { describe, expect, it } from "vitest";
import { CATEGORIES, PRODUCTS, searchSite } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import driedPorciniUsage from "@/assets/dried-porcini-new-dishes.jpg.asset.json";
import groundPorciniUsage from "@/assets/ground-porcini-usage.jpg.asset.json";
import mushroomBoletus from "@/assets/mushroom-boletus-product.jpg";
import chanterellesUsage from "@/assets/chanterelles-usage.jpg.asset.json";
import maitakeProduct from "@/assets/maitake-product.jpg.asset.json";
import mushroomPackaging from "@/assets/mushroom-packaging.jpg";
import berryPackaging from "@/assets/packaging-easyopen.jpg";

describe("Раздел «Грибы»", () => {
  it("показывает категорию «Грибы» в меню продукции", () => {
    const mushrooms = CATEGORIES.find((c) => c.id === "mushrooms");
    expect(mushrooms?.title).toBe("Грибы");
    expect(mushrooms?.items).toEqual([
      "Гриб белый сушеный",
      "Подберёзовики сушёные",
      "Лисички грибы сушеные",
      "Мейтаке гриб молотый",
      "Гриб белый молотый",
      "Ежовик Гребенчатый молотый",
      "Ежовик+Кордицепс",
      "Кордицепс молотый",
    ]);
  });

  it("даёт каждому виду грибов свою карточку в каталоге", () => {
    const slugs = PRODUCTS.filter((p) => p.category.id === "mushrooms").map((p) => p.slug);
    expect(slugs).toEqual(["mushrooms-1", "mushrooms-2", "mushrooms-3", "mushrooms-4", "mushrooms-5", "mushrooms-6", "mushrooms-7", "mushrooms-8"]);
  });

  it("находит сушёные белые грибы через поиск по сайту", () => {
    const result = searchSite("Гриб белый сушеный").find((i) => i.title === "Гриб белый сушеный");
    expect(result?.to).toBe("/produkciya");
    expect(result?.hash).toBe("product-mushrooms-1");
  });

  it("показывает у каждого вида грибов своё фото и в карточке, и в превью", () => {
    const expected: Record<string, string> = {
      "mushrooms-1": driedPorciniUsage.url,
      "mushrooms-5": groundPorciniUsage.url,
      "mushrooms-2": mushroomBoletus,
      "mushrooms-3": chanterellesUsage.url,
      "mushrooms-4": maitakeProduct.url,
    };
    for (const [slug, photo] of Object.entries(expected)) {
      const product = PRODUCTS.find((p) => p.slug === slug);
      if (!product) throw new Error(`Missing product ${slug}`);
      expect(getProductGallery(product)[0]).toBe(photo);
      expect(getProductPreview(product)).toBe(photo);
    }
  });

  it("не подставляет в карточки грибов фото банки с ягодами", () => {
    for (const product of PRODUCTS.filter((p) => p.category.id === "mushrooms")) {
      const gallery = getProductGallery(product);
      expect(gallery).not.toContain(berryPackaging);
      if (["mushrooms-2"].includes(product.slug)) {
        expect(gallery).toContain(mushroomPackaging);
      }
    }
  });
});
