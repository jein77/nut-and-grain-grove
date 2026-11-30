import { describe, expect, it } from "vitest";
import { getProductComposition } from "@/lib/product-details";

describe("Подтверждённый состав", () => {
  it("сохраняет подтверждённый состав смеси четырёх перцев", () => {
    expect(getProductComposition("spices-3")).toBe("перец черный, перец белый, перец зеленый, перец розовый");
  });
  it("не выводит название неизвестного товара как состав", () => {
    expect(getProductComposition("dried-6")).toBeUndefined();
  });
  it("выводит подтверждённый клиентом состав траметеса", () => {
    expect(getProductComposition("mushrooms-9")).toBe("Траметес разноцветный мицелий 100%");
  });
});