import { describe, expect, it } from "vitest";
import { CATEGORIES, PRODUCTS, getProduct, searchSite } from "@/lib/site";

describe("Removed catalog cards", () => {
  it("removes the salt category and all its search entries", () => {
    expect(CATEGORIES.some((c) => c.id === "salt")).toBe(false);
    expect(CATEGORIES).toHaveLength(9);
    expect(searchSite("соль")).toEqual([]);
    expect(searchSite("какао")).toEqual([]);
    expect(searchSite("цикорий")).toEqual([]);
  });
  it.each([
    ["Чечевица оранжевая", "salt-1"],
    ["Соль морская", "salt-2"],
    ["Соль чёрная", "salt-3"],
    ["Соль с травами", "salt-4"],
    ["Какао-порошок", "tea-5"],
    ["Цикорий растворимый", "tea-6"],
    ["Клюква сушёная", "dried-5"],
    ["Ореховые смеси", "dried-6"],
    ["Клубника", "berries-1"],
    ["Малина", "berries-2"],
    ["Черника", "berries-3"],
    ["Вишня", "berries-4"],
  ])("removes %s without reusing its URL", (title, slug) => {
    expect(PRODUCTS.some((p) => p.title === title)).toBe(false);
    expect(getProduct(slug)).toBeUndefined();
    expect(searchSite(title).some((item) => item.title === title)).toBe(false);
  });

  it("preserves all confirmed freeze-dried berry addresses and data matches", () => {
    expect(PRODUCTS.filter((p) => p.category.id === "berries").map((p) => [p.slug, p.title])).toEqual([
      ["bakery-5", "Вишня сублимированная"],
      ["berries-6", "Дыня сублимированная"],
      ["berries-7", "Маракуйя сублимированная"],
      ["bakery-6", "Клубника сублимированная"],
      ["berries-9", "Яблоко сублимированное"],
      ["berries-10", "Черная смородина сублимированная"],
    ]);
    expect(getProduct("dried-4")?.title).toBe("Изюм Малаяр");
  });

  it("hides «Чай зелёный» and «Орехи дроблёные» from the catalog and search", () => {
    expect(PRODUCTS.some((p) => p.title === "Чай зелёный" || p.title === "Орехи дроблёные")).toBe(false);
    expect(getProduct("tea-2")).toBeUndefined();
    expect(getProduct("bakery-4")).toBeUndefined();
    expect(searchSite("Орехи дроблёные")).toEqual([]);
  });

  it("keeps the published URLs of the neighbouring tea cards", () => {
    expect(getProduct("tea-1")?.title).toBe("Эрл Грей черный чай");
    expect(getProduct("tea-3")?.title).toBe("Иван-чай");
    expect(getProduct("tea-4")?.title).toBe("Зеленый чай с жасмином");
    expect(PRODUCTS.filter((p) => p.category.id === "tea").map((p) => p.slug)).toEqual(["tea-1", "tea-3", "tea-4"]);
  });

  it("keeps the remaining bakery cards and their published URLs", () => {
    expect(getProduct("bakery-1")?.title).toBe("Цукаты");
    expect(getProduct("bakery-2")?.title).toBe("Мак кондитерский");
    expect(getProduct("bakery-3")?.title).toBe("Кунжутная смесь");
    expect(PRODUCTS.filter((p) => p.category.id === "bakery").map((p) => p.slug)).toEqual([
      "bakery-1", "bakery-2", "bakery-3", "bakery-7", "bakery-8", "bakery-9", "bakery-10", "bakery-11", "bakery-12", "bakery-13", "bakery-14", "bakery-15", "bakery-16", "bakery-17", "bakery-18", "bakery-19",
    ]);
  });
});
