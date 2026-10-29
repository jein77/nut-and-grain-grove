import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/site";
import { getProductPreview } from "@/lib/product-images";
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

const FIRST_OF_CATEGORY = new Set(
  CATEGORIES.map((c) => PRODUCTS.find((p) => p.category.id === c.id)?.slug).filter(Boolean) as string[],
);

function Page() {
  return (
    <PageShell title="Продукция" lead="Всё в прозрачных банках разного объёма. Полные цены и граммовки — в прайсе.">
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="rounded-full border bg-card px-4 py-2 text-sm font-semibold hover:bg-accent">{c.title}</a>
        ))}
        <Link to="/price" className="ml-auto font-semibold text-primary">Узнать цены →</Link>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {PRODUCTS.map(({ slug, title: i, category: c }) => (
          <li
            key={slug}
            id={FIRST_OF_CATEGORY.has(slug) ? c.id : undefined}
            className="flex scroll-mt-40 flex-col"
          >
            <Link to="/produkciya/$slug" params={{ slug }} className="group block overflow-hidden rounded-2xl bg-cream">
              <img src={getProductPreview({ slug, category: c })} alt={i} loading="lazy" width={816} height={816} className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105" />
            </Link>
            <span className="mt-3 line-clamp-2 min-h-[2.75rem] leading-snug">{i} в прозрачной банке</span>
            <Link to="/produkciya/$slug" params={{ slug }} className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
              Подробнее <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
