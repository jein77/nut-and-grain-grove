import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY, PRODUCTS, USAGE, getProduct } from "@/lib/site";
import packaging from "@/assets/packaging-easyopen.jpg";
import jar from "@/assets/jar-1000.png";

export const Route = createFileRoute("/produkciya_/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return { slug: p.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? getProduct(loaderData.slug) : undefined;
    const t = p ? `${p.title} в прозрачной банке оптом — Органик Опт` : "Товар — Органик Опт";
    const d = p ? `${p.title} (${p.category.title}) в ПЭТ-банках Easy-Open оптом. Склад в Боголюбово.` : "Карточка товара Органик Опт";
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
  const p = getProduct(slug)!;
  const c = p.category;
  const gallery = [c.image, packaging, jar];
  const [active, setActive] = useState(0);
  const specs: [string, string][] = [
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
        <div className="grid grid-cols-[88px_1fr] gap-3 md:grid-cols-[110px_1fr]">
          <div className="flex flex-col gap-3">
            {gallery.map((src, i) => (
              <button key={i} type="button" onClick={() => setActive(i)} aria-label={`Фото ${i + 1}`}
                className={`overflow-hidden rounded-2xl border-2 bg-card ${i === active ? "border-primary" : "border-transparent"}`}>
                <img src={src} alt="" className="aspect-[3/4] w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="overflow-hidden rounded-2xl bg-cream">
            <img src={gallery[active]} alt={p.title} className="aspect-[3/4] h-full w-full object-cover" />
          </div>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">{c.title}</p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight md:text-4xl">{p.title} в прозрачной банке</h1>
          <p className="mt-5 border-l-2 border-primary pl-4 text-lg italic text-muted-foreground">{c.text}</p>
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
                <dt className="shrink-0 text-muted-foreground">{k}</dt>
                <span className="mb-1 flex-1 border-b border-dashed" />
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Честно о товаре</h2>
          <p className="mt-5 rounded-2xl border-l-2 border-primary bg-cream p-5 text-sm leading-relaxed">
            {p.title} — из раздела «{c.title}». {c.text} Упаковываем в прозрачные ПЭТ-банки с лёгким вскрытием Easy-Open: покупатель видит продукт на полке.
          </p>
          <h2 className="mt-8 text-2xl font-semibold">Как использовать</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
            {(USAGE[c.id] ?? []).map((u) => <li key={u}>{u}</li>)}
          </ul>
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
