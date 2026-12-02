import { describe, expect, it } from "vitest";
import { PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProduct } from "@/lib/site";
import { getProductGallery, getProductPreview } from "@/lib/product-images";

describe("nuts-9", () => {
  it("переименован в «Кунжут белый»", () => expect(getProduct("nuts-9")?.title).toBe("Кунжут белый"));
  it("содержит состав клиента", () => expect(getProductComposition("nuts-9")).toBe("кунжут семена"));
  it("предлагает восемь фасовок без 50 г", () => {
    expect(PRODUCT_DETAILS["nuts-9"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
  });
  it("показывает пищевую ценность клиента", () => {
    expect(PRODUCT_DETAILS["nuts-9"]?.nutrition).toEqual({ protein: 21, fat: 45, carbohydrate: 13, kcal: 550 });
  });
  it("показывает собственные фото и одно фото хранения", () => {
    const product = getProduct("nuts-9");
    if (!product) throw new Error("Missing nuts-9");
    const gallery = getProductGallery(product);
    expect(gallery).toHaveLength(4);
    expect(getProductPreview(product)).toBe(gallery[0]);
  });
});

describe("nuts-12", () => {
  it("добавлен «Кунжут черный»", () => expect(getProduct("nuts-12")?.title).toBe("Кунжут черный"));
  it("содержит состав клиента", () => expect(getProductComposition("nuts-12")).toBe("кунжут семена"));
  it("предлагает восемь фасовок", () => {
    expect(PRODUCT_DETAILS["nuts-12"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
  });
  it("показывает пищевую ценность клиента", () => {
    expect(PRODUCT_DETAILS["nuts-12"]?.nutrition).toEqual({ protein: 19, fat: 49, carbohydrate: 12, kcal: 565 });
  });
  it("показывает собственные фото", () => {
    const product = getProduct("nuts-12");
    if (!product) throw new Error("Missing nuts-12");
    expect(getProductGallery(product)).toHaveLength(4);
  });
});

for (const [slug, title, composition, nutrition] of [
  ["nuts-5", "Фундук орех", "орех фундук", { protein: 16, fat: 63, carbohydrate: 18, kcal: 648 }],
  ["nuts-6", "Пекан орех", "орех пекан", { protein: 9, fat: 72, carbohydrate: 14, kcal: 690 }],
  ["nuts-7", "Тыквенные семечки", "семечки тыквенные", { protein: 30, fat: 49.1, carbohydrate: 4.7, kcal: 556 }],
  ["nuts-8", "Семена чиа", "семена чиа", { protein: 16.5, fat: 30.7, carbohydrate: 42.1, kcal: 512 }],
  ["nuts-10", "Фисташка сырая", "фисташка орех", { protein: 22, fat: 52, carbohydrate: 17, kcal: 620 }],
  ["nuts-11", "Фисташка сырая очищенная", "фисташка орех", { protein: 22, fat: 52, carbohydrate: 17, kcal: 620 }],
  ["beer-2", "Фисташка жареная соленая", "фисташка орех, соль", { protein: 21.1, fat: 45.8, carbohydrate: 17.3, kcal: 566 }],
] as const) {
  describe(slug, () => {
    it("сохраняет отдельный товар", () => expect(getProduct(slug)?.title).toBe(title));
    it("содержит состав клиента", () => expect(getProductComposition(slug)).toBe(composition));
    it("предлагает девять подтверждённых фасовок", () => {
      expect(PRODUCT_DETAILS[slug]?.weights).toEqual([50, 100, 150, 200, 350, 500, 750, 1000, 1550]);
    });
    it("показывает пищевую ценность клиента", () => expect(PRODUCT_DETAILS[slug]?.nutrition).toEqual(nutrition));
    it("показывает собственные фото и одно фото хранения", () => {
      const product = getProduct(slug);
      if (!product) throw new Error(`Missing ${slug}`);
      const gallery = getProductGallery(product);
      expect(gallery).toHaveLength(4);
      expect(getProductPreview(product)).toBe(gallery[0]);
      expect(gallery[0]).not.toBe(product.category.image);
      expect(new Set(gallery).size).toBe(4);
    });
  });
}

it("не переносит жареную обработку на сырые фисташки", () => {
  expect(PRODUCT_DETAILS["nuts-10"]?.processing).toBe("Сырые");
  expect(PRODUCT_DETAILS["nuts-11"]?.processing).toBe("Сырые");
});
it("не выдумывает обработку фундука и пекана", () => {
  expect(PRODUCT_DETAILS["nuts-5"]?.processing).toBeUndefined();
  expect(PRODUCT_DETAILS["nuts-6"]?.processing).toBeUndefined();
});
it("оставляет жареную обработку у солёной фисташки", () => {
  expect(PRODUCT_DETAILS["beer-2"]?.processing).toBe("Жареные");
});
describe("bakery-3", () => {
  it("переименован в «Кунжутная смесь»", () => expect(getProduct("bakery-3")?.title).toBe("Кунжутная смесь"));
  it("содержит состав клиента", () => expect(getProductComposition("bakery-3")).toBe("кунжут семена"));
  it("фасовки и питание", () => {
    expect(PRODUCT_DETAILS["bakery-3"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["bakery-3"]?.nutrition).toEqual({ protein: 19, fat: 49, carbohydrate: 12, kcal: 570 });
  });
});

describe("bakery-2", () => {
  it("переименован в «Мак кондитерский»", () => expect(getProduct("bakery-2")?.title).toBe("Мак кондитерский"));
  it("содержит состав клиента", () => expect(getProductComposition("bakery-2")).toBe("Мак пищевой семена"));
  it("фасовки и питание", () => {
    expect(PRODUCT_DETAILS["bakery-2"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["bakery-2"]?.nutrition).toEqual({ protein: 18, fat: 42, carbohydrate: 28, kcal: 562 });
  });
});

describe("nuts-13", () => {
  it("добавлены «Семечки подсолнечника»", () => expect(getProduct("nuts-13")?.title).toBe("Семечки подсолнечника"));
  it("содержит состав клиента", () => expect(getProductComposition("nuts-13")).toBe("Семечки подсолнечника"));
  it("фасовки и питание", () => {
    expect(PRODUCT_DETAILS["nuts-13"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["nuts-13"]?.nutrition).toEqual({ protein: 20.7, fat: 52, carbohydrate: 3.4, kcal: 573 });
  });
});

describe("dried-3", () => {
  it("состав «виноград сушеный»", () => expect(getProductComposition("dried-3")).toBe("виноград сушеный"));
  it("фасовки и питание «Изюм Голден»", () => {
    expect(PRODUCT_DETAILS["dried-3"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["dried-3"]?.nutrition).toEqual({ protein: 2.1, fat: 0.7, carbohydrate: 64, kcal: 271 });
  });
});

describe("dried-4", () => {
  it("состав «виноград сушеный»", () => expect(getProductComposition("dried-4")).toBe("виноград сушеный"));
  it("фасовки и питание «Изюм Малаяр»", () => {
    expect(PRODUCT_DETAILS["dried-4"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["dried-4"]?.nutrition).toEqual({ protein: 6, fat: 11, carbohydrate: 52, kcal: 232 });
  });
});

describe("dried-1", () => {
  it("состав «абрикос сушеный»", () => expect(getProductComposition("dried-1")).toBe("абрикос сушеный"));
  it("фасовки и питание «Курага Экстра»", () => {
    expect(PRODUCT_DETAILS["dried-1"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["dried-1"]?.nutrition).toEqual({ protein: 6, fat: 0.5, carbohydrate: 51, kcal: 231 });
  });
});

describe("bakery-1", () => {
  it("состав «Цукаты»", () => expect(getProductComposition("bakery-1")).toBe("Кубики ананаса, кубики папайи, натуральный пищевой краситель на основе глюкозы"));
  it("фасовки и питание «Цукаты»", () => {
    expect(PRODUCT_DETAILS["bakery-1"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["bakery-1"]?.nutrition).toEqual({ protein: 1, fat: 0.1, carbohydrate: 84, kcal: 340 });
  });
});

describe("dried-2", () => {
  it("состав «слива сушеная»", () => expect(getProductComposition("dried-2")).toBe("слива сушеная"));
  it("фасовки и питание «Чернослив без косточки»", () => {
    expect(PRODUCT_DETAILS["dried-2"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["dried-2"]?.nutrition).toEqual({ protein: 3, fat: 0.3, carbohydrate: 60, kcal: 250 });
  });
});

describe("tea-4", () => {
  it("состав «Зеленый чай с жасмином»", () => expect(getProductComposition("tea-4")).toBe("Чай зеленый китайский рассыпной листовой крупнолистовой, цветки жасмина, пищевой ароматизатор"));
  it("фасовки и питание без ккал", () => {
    expect(PRODUCT_DETAILS["tea-4"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["tea-4"]?.nutrition).toEqual({ protein: 2, fat: 4, carbohydrate: 1 });
  });
});

describe("tea-3", () => {
  it("состав «Иван-чай ферментированный»", () => expect(getProductComposition("tea-3")).toBe("Иван-чай ферментированный"));
  it("фасовки и питание «Иван-чай»", () => {
    expect(PRODUCT_DETAILS["tea-3"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["tea-3"]?.nutrition).toEqual({ protein: 4.6, fat: 1.8, carbohydrate: 31.6, kcal: 150 });
  });
});

describe("tea-1", () => {
  it("состав «Эрл Грей»", () => expect(getProductComposition("tea-1")).toBe("Чай черный, цедра апельсина, ароматизатор пищевой"));
  it("фасовки и питание «Эрл Грей»", () => {
    expect(PRODUCT_DETAILS["tea-1"]?.weights).toEqual([100, 150, 200, 350, 500, 750, 1000, 1550]);
    expect(PRODUCT_DETAILS["tea-1"]?.nutrition).toEqual({ protein: 2.05, fat: 0.5, carbohydrate: 0.5, kcal: 15 });
  });
});
