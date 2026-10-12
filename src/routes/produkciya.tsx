import { createFileRoute, Link } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/site";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/produkciya")({
  head: () => ({
    meta: [
      { title: "Продукция — каталог Органик Опт" },
      { name: "description", content: "Специи, орехи, семечки, сухофрукты, сублимированные ягоды, бакалея, товары для кондитеров и закуски к пиву." },
      { property: "og:title", content: "Каталог продукции Органик Опт" },
      { property: "og:description", content: "Семь направлений продукции в прозрачных банках оптом." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell title="Продукция" lead="Всё фасуем в прозрачные банки разного объёма. Полные цены и граммовки — в прайсе.">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="rounded-full border bg-card px-4 py-2 text-sm font-semibold hover:bg-accent">{c.title}</a>
        ))}
      </div>
      {CATEGORIES.map((c) => (
        <section key={c.id} id={c.id} className="scroll-mt-40 grid gap-6 rounded-3xl border bg-card p-5 md:grid-cols-[240px_1fr] md:p-6">
          <img src={c.image} alt={c.title} loading="lazy" width={816} height={816} className="aspect-square w-full rounded-2xl object-cover" />
          <div>
            <h2 className="text-2xl font-semibold">{c.title}</h2>
            <p className="mt-2 text-muted-foreground">{c.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.items.map((i) => <li key={i} className="rounded-full bg-cream px-3 py-1 text-sm">{i}</li>)}
            </ul>
            <Link to="/price" className="mt-5 inline-block font-semibold text-primary">Узнать цены →</Link>
          </div>
        </section>
      ))}
    </PageShell>
  );
}
