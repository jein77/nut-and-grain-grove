import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery, getProductPreview } from "@/lib/product-images";
import { getProduct, searchSite } from "@/lib/site";

const confirmed = [
  { slug: "bakery-19", title: "Мука темный хлеб без глютена", composition: "Мука темный хлеб без глютена", nutrition: { protein: 8, fat: 2, carbohydrate: 72, kcal: 340 } },
  { slug: "bakery-8", title: "Мука рисовая без глютена", composition: "рисовая мука", nutrition: { protein: 7, fat: 1, carbohydrate: 79, kcal: 350 } },
  { slug: "bakery-9", title: "Мука нутовая без глютена", composition: "нутовая мука", nutrition: { protein: 22, fat: 6, carbohydrate: 56, kcal: 350 } },
  { slug: "bakery-10", title: "Мука рисовая", composition: "рисовая мука", nutrition: { protein: 7, fat: 1, carbohydrate: 79, kcal: 350 } },
  { slug: "bakery-11", title: "Мука нутовая", composition: "нутовая мука", nutrition: { protein: 22, fat: 7, carbohydrate: 58, kcal: 387 } },
  { slug: "bakery-12", title: "Мука кукурузная", composition: "кукурузная мука", nutrition: { protein: 7, fat: 1.5, carbohydrate: 72, kcal: 330 } },
  { slug: "bakery-13", title: "Мука соевая дезодорированная полуобезжиренная", composition: "мука соевая дезодорированная полуобезжиренная", nutrition: { protein: 43, fat: 8, carbohydrate: 22, kcal: 330 } },
  { slug: "bakery-14", title: "Мука универсальная без глютена", composition: "мука универсальная без глютена", nutrition: { protein: 5, fat: 1, carbohydrate: 83, kcal: 370 } },
  { slug: "bakery-15", title: "Манка рисовая без глютена", composition: "манка рисовая без глютена", nutrition: { protein: 7, fat: 0.5, carbohydrate: 78, kcal: 340 } },
  { slug: "bakery-16", title: "Мука смесь белый хлеб без глютена", composition: "Мука смесь белый хлеб без глютена", nutrition: { protein: 4.5, fat: 0.5, carbohydrate: 81, kcal: 350 } },
  { slug: "bakery-17", title: "Мука смесь бородинский хлеб без глютена", composition: "Мука смесь бородинский хлеб без глютена", nutrition: { protein: 7, fat: 2.5, carbohydrate: 76, kcal: 360 } },
  { slug: "bakery-18", title: "Мука смесь серый хлеб без глютена", composition: "Мука смесь серый хлеб без глютена", nutrition: { protein: 6, fat: 1, carbohydrate: 75, kcal: 330 } },
];

describe.each(confirmed)("$title", ({ slug, title, composition, nutrition }) => {
  it("is a separate bakery product with its own search destination", () => {
    expect(getProduct(slug)?.title).toBe(title);
    expect(getProduct(slug)?.category.title).toBe("Кондитерам");
    expect(searchSite(title).find((item) => item.title === title)?.hash).toBe(`product-${slug}`);
  });
  it("uses the supplied composition", () => {
    expect(getProductComposition(slug)).toBe(composition);
  });
  it("offers exactly the six supplied weights", () => {
    expect(PRODUCT_DETAILS[slug]?.weights).toEqual([200, 350, 500, 750, 1000, 1550]);
  });
  it("uses its own supplied nutrition values", () => {
    expect(PRODUCT_DETAILS[slug]?.nutrition).toEqual(nutrition);
  });
  it("does not borrow storage limits from other products", () => {
    expect(PRODUCT_DETAILS[slug]?.storage).toBe("Условия хранения уточняются.");
    expect(PRODUCT_DETAILS[slug]?.maximumTemperature).toBeUndefined();
    expect(PRODUCT_DETAILS[slug]?.maximumHumidity).toBeUndefined();
  });
  it("uses three distinct product photos and one storage photo, with the first as preview", () => {
    const product = getProduct(slug);
    if (!product) throw new Error(`Missing ${slug}`);
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(new Set(gallery).size).toBe(4);
    expect(getProductPreview(product)).toBe(gallery[0]);
  });
});

it("preserves the existing corn flour and moved berry addresses", () => {
  expect(getProduct("bakery-7")?.title).toBe("Мука кукурузная без глютена");
  expect(PRODUCT_DETAILS["bakery-7"]?.nutrition).toEqual({ protein: 8, fat: 1, carbohydrate: 75, kcal: 324 });
  expect(getProduct("bakery-5")?.title).toBe("Вишня сублимированная");
  expect(getProduct("bakery-6")?.title).toBe("Клубника сублимированная");
});