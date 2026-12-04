import { describe, expect, it } from "vitest";
import { PRODUCTS, getProduct, searchSite } from "@/lib/site";

describe("Removed catalog cards", () => {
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
    expect(getProduct("tea-5")?.title).toBe("Какао-порошок");
    expect(getProduct("tea-6")?.title).toBe("Цикорий растворимый");
  });

  it("keeps the remaining bakery cards and their published URLs", () => {
    expect(getProduct("bakery-1")?.title).toBe("Цукаты");
    expect(getProduct("bakery-2")?.title).toBe("Мак кондитерский");
    expect(getProduct("bakery-3")?.title).toBe("Кунжутная смесь");
    expect(PRODUCTS.filter((p) => p.category.id === "bakery")).toHaveLength(3);
  });
});
