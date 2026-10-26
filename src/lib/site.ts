import spices from "@/assets/cat-spices-rmk.jpg";
import nuts from "@/assets/cat-nuts-rmk.jpg";
import dried from "@/assets/cat-dried-final.jpg";
import berries from "@/assets/cat-berries-final.jpg";
import grains from "@/assets/cat-grains-rmk.jpg";
import salt from "@/assets/cat-salt-rmk.jpg";
import tea from "@/assets/cat-tea-rmk.jpg";
import bakery from "@/assets/cat-bakery-rmk.jpg";
import beer from "@/assets/cat-beer-rmk.jpg";

export const COMPANY = {
  name: "Органик Опт",
  phones: ["+7 967 005-88-12"],
  phoneHref: "tel:+79670058812",
  email: "mail@rmkorganic.ru",
  warehouse: "Владимирская обл., пос. Боголюбово",
  office: "г. Москва",
};

export const NAV = [
  { to: "/proizvodstvo", label: "Производство" },
  { to: "/produkciya", label: "Продукция" },
  { to: "/price", label: "Прайс" },
  { to: "/stm", label: "СТМ" },
  { to: "/hranenie", label: "Сырьё и склад" },
  { to: "/dileram", label: "Дилерам" },
  { to: "/kontakty", label: "Контакты" },
] as const;

export const CATEGORIES = [
  { id: "spices", title: "Специи", image: spices, text: "Паприка, куркума, перцы, корица, приправы для мяса, рыбы и плова.", items: ["Паприка красная", "Куркума", "Перец 4 вида", "Лук жареный", "Чеснок гранулы", "Имбирь", "Хмели-сунели", "Корица палочки", "Приправа для шашлыка"] },
  { id: "nuts", title: "Орехи, семечки", image: nuts, text: "Жареные и сырые орехи, семена тыквы, чиа, кунжут.", items: ["Арахис жареный", "Грецкий орех", "Миндаль жареный", "Кешью жареный", "Фундук", "Пекан", "Тыквенные семечки", "Чиа", "Кунжут"] },
  { id: "dried", title: "Сухофрукты и смеси", image: dried, text: "Курага, чернослив, изюм, клюква и ореховые смеси.", items: ["Курага Экстра", "Чернослив без косточки", "Изюм Голден", "Изюм Малаяр", "Клюква сушёная", "Ореховые смеси"] },
  { id: "berries", title: "Сублимированные ягоды", image: berries, text: "Клубника, малина, черника — вкус и цвет как у свежих.", items: ["Клубника", "Малина", "Черника", "Вишня"] },
  { id: "grocery", title: "Бакалея", image: grocery, text: "Крупы, паста, рис и сахар в удобной таре.", items: ["Булгур", "Киноа белая", "Орзо", "Птитим", "Рис басмати", "Сахар"] },
  { id: "bakery", title: "Для кондитеров", image: bakery, text: "Цукаты, мак, кунжут и дроблёные орехи для выпечки.", items: ["Цукаты", "Мак пищевой", "Кунжут белый и чёрный", "Орехи дроблёные"] },
  { id: "beer", title: "Закуски к пиву", image: beer, text: "Солёные орехи, фисташки, сухарики и рыбка.", items: ["Арахис солёный", "Фисташка жареная солёная", "Сухарики", "Рыбка сушёная"] },
];

export type SearchItem = { title: string; hint: string; to: string };

const PAGES: SearchItem[] = [
  { title: "Главная", hint: "расфасовка орехов, семечек, круп в банки", to: "/" },
  { title: "Производство", hint: "фасовка, линии, контроль качества", to: "/proizvodstvo" },
  { title: "Продукция", hint: "каталог товаров", to: "/produkciya" },
  { title: "Прайс", hint: "скачать прайс-лист, цены опт", to: "/price" },
  { title: "СТМ", hint: "собственная торговая марка, private label", to: "/stm" },
  { title: "Сырьё и склад", hint: "сырьё оптом, орехи, семечки, крупы, сахар, специи, склад, ответственное хранение", to: "/hranenie" },
  { title: "Дилерам", hint: "оптовые поставки, условия для дилеров", to: "/dileram" },
  { title: "Контакты", hint: "телефон, почта, адрес, схема проезда", to: "/kontakty" },
];

export const SEARCH_INDEX: SearchItem[] = [
  ...PAGES,
  ...CATEGORIES.flatMap((c) => [
    { title: c.title, hint: c.text, to: "/produkciya" },
    ...c.items.map((i) => ({ title: i, hint: c.title, to: "/produkciya" })),
  ]),
];

export function searchSite(q: string): SearchItem[] {
  const s = q.trim().toLowerCase();
  if (s.length < 2) return [];
  return SEARCH_INDEX.filter((i) => (i.title + " " + i.hint).toLowerCase().includes(s)).slice(0, 8);
}
