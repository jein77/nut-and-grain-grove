import spicesAsset from "@/assets/cat-spices-jars.png.asset.json";
import nuts from "@/assets/cat-nuts-jars.jpg.asset.json";
import dried from "@/assets/cat-dried-jars.jpg.asset.json";
import berries from "@/assets/cat-berries-jars.jpg.asset.json";
import mushrooms from "@/assets/cat-mushrooms-jars.jpg.asset.json";
import grains from "@/assets/cat-grains-jars.jpg.asset.json";
import salt from "@/assets/cat-salt-jars.jpg.asset.json";
import tea from "@/assets/cat-tea-jars.jpg.asset.json";
import bakery from "@/assets/cat-bakery-jars.jpg.asset.json";
import beer from "@/assets/cat-beer-jars.jpg.asset.json";

export const COMPANY = {
  name: "Органик Опт",
  legalName: "ООО «РусМитКонсерв»",
  inn: "3663109304",
  ogrn: "1153668004930",
  legalAddress: "397700, Воронежская обл., Бобровский р-н, г. Бобров, ул. Имени Кирова, д. 9, оф. 304",
  phones: ["+7 967 005-88-12"],
  phoneHref: "tel:+79670058812",
  email: "mail@rmkorganic.ru",
  partnerEmail: "zakup@rmkorganic.ru",
  claimsEmail: "help@rmkorganic.ru",
  warehouse: "Владимирская обл., Боголюбово",
  office: "г. Москва, Каширский проезд, д. 27, с. 2",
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

export const DISTRICTS = [
  "Центральный",
  "Северо-Западный",
  "Южный",
  "Северо-Кавказский",
  "Приволжский",
  "Уральский",
  "Сибирский",
  "Дальневосточный",
];


export const CATEGORIES = [
  { id: "spices", title: "Специи", image: spicesAsset.url, text: "Паприка, куркума, перцы, корица, приправы для мяса, рыбы и плова.", items: ["Паприка красная", "Куркума", "Перец 4 вида", "Лук жареный", "Чеснок сушеный гранулы", "Имбирь молотый", "Хмели-сунели", "Корица палочки", "Приправа для шашлыка", "Приправа универсальная", "Гвоздика целая", "Горчица в зернах", "Кориандр целый", "Тмин семена", "Перец горошек", "5 перцев", "Морковь сушеная", "Приправа для курицы", "Приправа для рыбы", "Приправа для плова Премиум", "Итальянские травы премиум", "Прованские травы", "Бадьян", "Зира молотая", "Кардамон целый", "Кориандр молотый", "Лавровый лист молотый", "Лук белый молотый", "Паприка сладкая", "Перец белый горошек", "Перец душистый горошек", "Перец зеленый горошек", "Перец Кайенский", "Перец черный молотый", "Томаты сушеные", "Фенхель сушеный"] },
  { id: "nuts", title: "Орехи, семечки", image: nuts.url, text: "Жареные и сырые орехи, семена тыквы, чиа, кунжут.", items: ["Арахис жареный", "Грецкий орех", "Миндаль жареный", "Кешью жареный", "Фундук", "Пекан", "Тыквенные семечки", "Чиа", "Кунжут"] },
  { id: "dried", title: "Сухофрукты и смеси", image: dried.url, text: "Курага, чернослив, изюм, клюква и ореховые смеси.", items: ["Курага Экстра", "Чернослив без косточки", "Изюм Голден", "Изюм Малаяр", "Клюква сушёная", "Ореховые смеси"] },
  { id: "berries", title: "Сублимированные ягоды", image: berries.url, text: "Клубника, малина, черника — вкус и цвет как у свежих.", items: ["Клубника", "Малина", "Черника", "Вишня"] },
  { id: "mushrooms", title: "Грибы", image: mushrooms.url, text: "Сушёные белые грибы, подберёзовики, шампиньоны и грибная смесь.", items: ["Белые грибы сушёные", "Подберёзовики сушёные", "Шампиньоны сушёные", "Грибы сушёные"] },
  { id: "grains", title: "Крупы, макароны", image: grains.url, text: "Крупы, рис и макаронные изделия в прозрачных банках.", items: ["Булгур", "Киноа белая", "Орзо", "Птитим", "Басмати рис", "Гречка", "Кускус", "Макароны"] },
  { id: "salt", title: "Соль", image: salt.url, text: "Соль морская, пищевая и с травами в прозрачных банках.", items: ["Соль пищевая", "Соль морская", "Соль чёрная", "Соль с травами"] },
  { id: "tea", title: "Чай, напитки", image: tea.url, text: "Чай листовой, травяные сборы, какао и цикорий.", items: ["Чай чёрный", "Чай зелёный", "Иван-чай", "Чай травяной", "Какао-порошок", "Цикорий растворимый"] },
  { id: "bakery", title: "Кондитерам", image: bakery.url, text: "Цукаты, мак, кунжут и дроблёные орехи для выпечки.", items: ["Цукаты", "Мак пищевой", "Кунжут белый и чёрный", "Орехи дроблёные"] },
  { id: "beer", title: "Закуски к пиву", image: beer.url, text: "Солёные орехи, фисташки, сухарики и рыбка.", items: ["Арахис жареный соленый", "Фисташка жареная солёная", "Сухарики", "Рыбка сушёная"] },
];

export type SearchItem = { title: string; hint: string; to: string; hash?: string };

const PAGES: SearchItem[] = [
  { title: "Главная", hint: "расфасовка орехов, семечек, круп в банки", to: "/" },
  { title: "Производство", hint: "фасовка, линии, контроль качества", to: "/proizvodstvo" },
  { title: "Продукция", hint: "каталог: специи, орехи, сухофрукты, ягоды, грибы, крупы, макароны, соль, чай, кондитерам, закуски к пиву", to: "/produkciya" },
  { title: "Прайс", hint: "скачать прайс-лист, цены опт", to: "/price" },
  { title: "СТМ", hint: "собственная торговая марка, private label", to: "/stm" },
  { title: "Сырьё и склад", hint: "сырьё оптом, орехи, семечки, крупы, сахар, специи, склад, ответственное хранение", to: "/hranenie" },
  { title: "Дилерам", hint: "оптовые поставки, условия для дилеров", to: "/dileram" },
  { title: "Контакты", hint: "телефон, почта, адрес, схема проезда", to: "/kontakty" },
  { title: "Политика конфиденциальности", hint: "обработка персональных данных, ООО РусМитКонсерв", to: "/politika-konfidensialnosti" },
];

export const SEARCH_INDEX: SearchItem[] = [
  ...PAGES,
  ...CATEGORIES.flatMap((c) => [
    { title: c.title, hint: c.text, to: "/produkciya" },
    ...c.items.map((i, index) => ({ title: i, hint: c.title, to: "/produkciya", hash: `product-${c.id}-${index + 1}` })),
  ]),
];

export function searchSite(q: string): SearchItem[] {
  const s = q.trim().toLowerCase();
  if (s.length < 2) return [];
  return SEARCH_INDEX.filter((i) => (i.title + " " + i.hint).toLowerCase().includes(s)).slice(0, 8);
}

export const USAGE: Record<string, string[]> = {
  spices: ["Добавляйте в маринады, соусы и супы.", "Посыпайте готовые блюда перед подачей.", "Храните в закрытой банке вдали от влаги."],
  nuts: ["Перекус — горсть около 30 г.", "Измельчённые — в салаты, каши и выпечку.", "Храните в закрытой банке в сухом месте."],
  dried: ["Перекус или добавка к кашам и йогуртам.", "Начинка для выпечки и компоты.", "Храните в закрытой банке в сухом месте."],
  berries: ["Добавляйте в каши, йогурты и смузи.", "Украшение десертов и выпечки.", "Плотно закрывайте банку после вскрытия."],
  mushrooms: ["Замочите в тёплой воде на 30–60 минут, затем варите супы и делайте начинки.", "Подходит для соусов, жаркого и начинок.", "Храните в закрытой банке в сухом месте."],
  grains: ["Готовьте по инструкции на этикетке.", "Гарнир, супы, салаты.", "Храните в закрытой банке в сухом месте."],
  salt: ["Для приготовления и досаливания блюд.", "Подходит для засолки и маринадов.", "Храните в закрытой банке вдали от влаги."],
  tea: ["Заваривайте по инструкции на этикетке.", "Подходит для горячих и холодных напитков.", "Храните в закрытой банке вдали от запахов."],
  bakery: ["Для теста, начинок и украшения выпечки.", "Посыпка для десертов.", "Храните в закрытой банке в сухом месте."],
  beer: ["Закуска к пиву и напиткам.", "Подавайте сразу после вскрытия банки.", "Храните в закрытой банке в сухом месте."],
};

export type Product = { slug: string; title: string; category: (typeof CATEGORIES)[number] };

export const PRODUCTS: Product[] = CATEGORIES.flatMap((c) =>
  c.items.map((title, i) => ({ slug: `${c.id}-${i + 1}`, title, category: c })),
);

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
