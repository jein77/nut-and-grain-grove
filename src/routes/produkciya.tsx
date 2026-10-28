import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/site";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/produkciya")({
  head: () => ({
    meta: [
      { title: "Продукция — каталог Органик Опт" },
      { name: "description", content: "Специи, орехи, семечки, сухофрукты, сублимированные ягоды, крупы и макароны, соль, чай, товары для кондитеров и закуски к пиву." },
      { property: "og:title", content: "Каталог продукции Органик Опт" },
      { property: "og:description", content: "Девять направлений продукции в прозрачных банках оптом." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell title="Продукция" lead="Всё в прозрачных банках разного объёма. Полные цены и граммовки — в прайсе.">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="rounded-full border bg-card px-4 py-2 text-sm font-semibold hover:bg-accent">{c.title}</a>
        ))}
      </div>
      {CATEGORIES.map((c) => (
        <section key={c.id} id={c.id} className="scroll-mt-40 rounded-3xl border bg-card p-5 md:p-6">
          <div className="grid gap-6 md:grid-cols-[240px_1fr]">
            <img src={c.image} alt={c.title} loading="lazy" width={816} height={816} className="aspect-square w-full rounded-2xl object-cover" />
            <div>
              <h2 className="text-2xl font-semibold">{c.title}</h2>
              <p className="mt-2 text-muted-foreground">{c.text}</p>
              <Link to="/price" className="mt-4 inline-block font-semibold text-primary">Узнать цены →</Link>
            </div>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {PRODUCTS.filter((p) => p.category.id === c.id).map(({ slug, title: i }) => (
              <li key={slug} className="flex flex-col rounded-2xl border bg-cream p-4">
                <span className="font-semibold leading-snug">{i}</span>
                <span className="mt-1 text-xs text-muted-foreground">Прозрачная банка, разные граммовки</span>
                <Link to="/produkciya/$slug" params={{ slug }} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Подробнее <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}
