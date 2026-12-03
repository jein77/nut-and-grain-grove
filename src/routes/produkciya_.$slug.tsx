import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY, PRODUCTS, USAGE, getProduct } from "@/lib/site";
import { TURMERIC_DETAILS, PEPPER_DETAILS, ONION_DETAILS, SEASONING_DETAILS, GARLIC_DETAILS, GINGER_DETAILS, HMELI_DETAILS, CLOVE_DETAILS, MUSTARD_DETAILS, CORIANDER_DETAILS, CUMIN_DETAILS, PRODUCT_DETAILS, getProductComposition } from "@/lib/product-details";
import { getProductGallery } from "@/lib/product-images";

export const Route = createFileRoute("/produkciya_/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return { slug: p.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    const t = p ? `${p.title} оптом — Органик Опт` : "Товар — Органик Опт";
    const details = p ? PRODUCT_DETAILS[p.slug] : undefined;
    const d = p && details && details.weights.length ? `${p.title}: состав, хранение, пищевая ценность и граммовки от ${details.weights[0]} до ${details.weights.at(-1)} г. Органик Опт.` : p ? `${p.title} (${p.category.title}) в ПЭТ-банках Easy-Open оптом. Склад в Боголюбово.` : "Карточка товара Органик Опт";
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-site py-16">
      <h1 className="text-3xl font-semibold">Товар не найден</h1>
      <Link to="/produkciya" className="mt-4 inline-block font-semibold text-primary">← В каталог</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useLoaderData();
  return <ProductDetailView key={slug} slug={slug} />;
}

function ProductDetailView({ slug }: { slug: string }) {
  const p = getProduct(slug);
  const [active, setActive] = useState(0);
  const [weight, setWeight] = useState(() => {
    const details = PRODUCT_DETAILS[slug];
    if (details && "defaultWeight" in details && typeof details.defaultWeight === "number") return details.defaultWeight;
    const weights = details?.weights;
    return weights?.includes(100) ? 100 : weights?.includes(90) ? 90 : (weights?.[0] ?? 100);
  });
  if (!p) return null;
  const c = p.category;
  const details = PRODUCT_DETAILS[slug];
  const gallery = getProductGallery(p);
  const specs: [string, string][] = [
    ...(details ? [
      ["Тип", details.type ?? (slug === PEPPER_DETAILS.slug || slug === SEASONING_DETAILS.slug || slug === HMELI_DETAILS.slug ? "Смесь приправ, специй и трав" : "Моно приправы, специи и травы")],
      ...(details.grind ? [["Помол соль, специи", details.grind]] : []),
      ...(details.purpose ? [["Назначение приправы", details.purpose]] : []),
      ...(details.taste ? [["Вкус", details.taste]] : []),
      ...(details.nutKind ? [["Вид орехов", details.nutKind]] : []),
      ...(details.processing ? [["Способ обработки", details.processing]] : []),
      ...(c.id === "spices" ? [["Специи и пряности", p.title]] : []),
      ...(details.form ? [[c.id === "spices" ? "Форма выпуска специи и пряности" : "Форма выпуска", details.form]] : []),
      ["Единиц в одном товаре", String(details.units)],
      ...(details.weights.length ? [["Вес товара, г", String(weight)]] : []),
      ...("minimumTemperature" in details ? [["Минимальная температура", `${details.minimumTemperature}°C`]] : []),
    ] as [string, string][] : []),
    ["Упаковка", "прозрачная ПЭТ-банка, Easy-Open"],
    ["Объём банок", "225–1550 мл"],
    ["Страна производства", "Россия"],
    ["Категория", c.title],
    ["Склад", COMPANY.warehouse],
    ["Цена", "в прайс-листе"],
  ];
  const related = PRODUCTS.filter((x) => x.category.id === c.id && x.slug !== p.slug).slice(0, 4);

  return (
    <div className="container-site pb-8 pt-8 md:pt-12">
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link to="/produkciya" className="hover:text-primary">Продукция</Link> / {c.title} / <span className="text-foreground">{p.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="grid items-start grid-cols-[56px_minmax(0,1fr)] gap-2 md:grid-cols-[88px_minmax(0,1fr)] md:gap-3">
          <div className="flex flex-col gap-3">
            {gallery.map((src, i) => (
              <Button key={i} type="button" variant="ghost" onClick={() => setActive(i)} aria-label={`Фото ${i + 1}`} aria-pressed={i === active}
                className={`h-auto overflow-hidden rounded-2xl border-2 bg-card p-0 ${i === active ? "border-primary" : "border-transparent"}`}>
                <img src={src} alt="" className="aspect-[3/4] w-full object-cover" />
              </Button>
            ))}
          </div>
          <div className="overflow-hidden rounded-2xl bg-cream">
            <img src={gallery[active]} alt={p.title} className="aspect-[3/4] w-full object-contain" />
          </div>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">{c.title}</p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight md:text-4xl">{p.title}</h1>
          <p className="mt-5 border-l-2 border-primary pl-4 text-lg italic text-muted-foreground">{details?.descriptionTitle ?? c.text}</p>
          {details && (
            <div className="mt-6">
              {details.weights.length > 0 && <>
              <p className="text-sm font-semibold">Вес товара, г: <span className="text-primary">{weight}</span></p>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Вес товара, г">
                {details.weights.map((value) => <Button key={value} size="sm" variant={weight === value ? "default" : "outline"} aria-pressed={weight === value} onClick={() => setWeight(value)}>{value}</Button>)}
              </div>
              </>}
              {details.nutrition && (
                <div className="mt-6 border-t pt-5">
                  <h2 className="text-sm font-semibold">Пищевая ценность продукта на 100 г</h2>
                  <dl className="mt-4 flex flex-wrap gap-8">
                    {[[details.nutrition.protein, "белки, г"], [details.nutrition.fat, "жиры, г"], [details.nutrition.carbohydrate, "углеводы, г"], ...(details.nutrition.kcal === undefined ? [] : [[details.nutrition.kcal, "ккал"]])].map(([value, label]) => <div key={label}><dd className="text-2xl font-semibold">{value}</dd><dt className="mt-1 text-xs text-muted-foreground">{label}</dt></div>)}
                  </dl>
                </div>
              )}
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7"><Link to="/price">Узнать цену <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7"><Link to="/stm">Под вашей маркой</Link></Button>
          </div>
          <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border bg-card px-4 py-3">
            <Package className="h-5 w-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Нужен опт?</p>
              <a href={COMPANY.phoneHref} className="font-semibold">{COMPANY.phones[0]}</a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="text-2xl font-semibold">Характеристики</h2>
          <dl className="mt-5 space-y-3 text-sm">
            {specs.map(([k, v]) => (
              <div key={k} className="flex items-end gap-2">
                <dt className="max-w-[60%] text-muted-foreground">{k}</dt>
                <span className="mb-1 min-w-2 flex-1 border-b border-dashed" />
                <dd className="max-w-[55%] text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">{details ? "Описание" : "Честно о товаре"}</h2>
          <p className="mt-5 rounded-2xl border-l-2 border-primary bg-cream p-5 text-sm leading-relaxed">
            {details ? <><strong className="mb-3 block">{details.descriptionTitle}</strong>{details.description}<span hidden>{details.hashtags}</span></> : <>{p.title} — из раздела «{c.title}». {c.text} Упаковываем в прозрачные ПЭТ-банки с лёгким вскрытием Easy-Open: покупатель видит продукт на полке.</>}
          </p>
          <h2 className="mt-8 text-2xl font-semibold">Состав</h2>
          <p className="mt-4 text-sm leading-relaxed">{getProductComposition(slug) ?? "Уточняется"}</p>
          {details && <>
            <h2 className="mt-8 text-2xl font-semibold">Условия хранения</h2>
            <p className="mt-4 text-sm leading-relaxed">{details.storage}</p>
          </>}
          {details?.usage?.length !== 0 && <>
          <h2 className="mt-8 text-2xl font-semibold">Как использовать</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
            {(details?.usage ?? (slug === CUMIN_DETAILS.slug ? ["Добавляйте зёрна в супы, гарниры и вторые блюда во время приготовления.", "Подходит для выпечки, маринадов и домашних заготовок.", "Аромат раскрывается при нагревании — слегка разотрите зёрна перед добавлением."] : slug === CORIANDER_DETAILS.slug ? ["Добавляйте зёрна в мясные блюда, выпечку и маринады.", "Аромат раскрывается при нагревании или лёгком растирании зёрен.", "Подходит для супов, соусов и домашних заготовок."] : slug === MUSTARD_DETAILS.slug ? ["Добавляйте зёрна в маринады и при засолке огурцов, капусты и грибов.", "Подходит для мясных блюд, рыбы и морепродуктов.", "Для домашней зернистой горчицы замочите семена в уксусе или вине на ночь."] : slug === CLOVE_DETAILS.slug ? ["Добавляйте 2–3 бутона в глинтвейн, чай, компоты и горячие напитки.", "Подходит для супов, соусов и маринадов — аромат раскрывается при нагревании.", "Перед подачей бутоны можно извлечь из блюда."] : slug === GARLIC_DETAILS.slug ? ["Добавляйте во время приготовления в супы, гарниры, мясные и овощные блюда.", "Используйте для соусов и маринадов — дайте гранулам впитать влагу и раскрыть аромат."] : slug === GINGER_DETAILS.slug ? ["Добавляйте в выпечку, кофе и чай, блюда из курицы.", "Раскрывается при нагревании — добавляйте в тесто, горячие напитки, соусы и блюда на медленном огне."] : slug === HMELI_DETAILS.slug ? ["Добавляйте во время приготовления — достаточно щепотки на блюдо.", "Подходит для блюд кавказской кухни, соусов и мясных блюд.", "Приправа без соли — уровень солёности контролируете сами."] : slug === TURMERIC_DETAILS.slug ? ["Добавляйте в начале приготовления вместе с другими специями.", "Сочетайте с кориандром, кумином, имбирем, чесноком, паприкой и черным перцем.", "Подходит для плова и риса, супов и карри."] : slug === PEPPER_DETAILS.slug ? ["Мелите непосредственно перед подачей — свежемолотый перец раскрывается ярче всего.", "Подходит для супов, гарниров, салатов, мясных блюд, курицы, риса, макарон и пиццы."] : slug === ONION_DETAILS.slug ? ["Добавляйте непосредственно перед подачей — так лук дольше сохраняет хрустящую текстуру.", "Подходит для супов, салатов, гарниров и хот-догов.", "Сочетайте с сыром, свежими овощами, мясом, грибами, картофелем и соусами."] : slug === SEASONING_DETAILS.slug ? ["Добавляйте во время приготовления — достаточно щепотки на блюдо.", "Подходит для гарниров, супов и вторых блюд.", "Приправа без соли — уровень солёности контролируете сами."] : details ? ["Добавляйте ближе к концу обжаривания или вместе с небольшим количеством масла.", "Сочетайте с чесноком, черным перцем, кориандром, тимьяном, розмарином и кумином."] : USAGE[c.id] ?? [])).map((u) => <li key={u}>{u}</li>)}
          </ul>
          </>}
        </section>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Ещё в разделе «{c.title}»</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {related.map((r) => (
              <Link key={r.slug} to="/produkciya/$slug" params={{ slug: r.slug }} className="rounded-2xl border bg-card p-4 font-semibold hover:bg-accent">
                {r.title} →
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
