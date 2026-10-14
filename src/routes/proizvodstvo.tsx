import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/production-rmk.jpg";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/proizvodstvo")({
  head: () => ({
    meta: [
      { title: "Производство — Органик Опт" },
      { name: "description", content: "Фасовочное производство Органик Опт: автоматические линии, контроль качества, прозрачные банки." },
      { property: "og:title", content: "Производство Органик Опт" },
      { property: "og:description", content: "Как мы упаковываем орехи, крупы и специи в прозрачные банки." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell title="Производство" lead="Упаковываем продукты бережно, аккуратно и с заботой о каждом грамме.">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4 text-foreground/85">
          <p>Наше производство расположено во Владимирской области. Мы принимаем сырьё, проводим входной контроль, калибруем, при необходимости обжариваем и упаковываем продукт в прозрачные пластиковые банки разного объёма — от 60 до 650 г.</p>
          <p>Фасовка ведётся на автоматических дозаторах с точным весом. Каждая банка запечатывается, маркируется и укладывается в транспортные блоки по 6 или 12 штук.</p>
          <ul className="grid gap-2 pt-2">
            {["Входной контроль сырья", "Точная дозировка по весу", "Маркировка «Честный знак»", "Документы: декларации, ЕАС"].map((t) => (
              <li key={t} className="flex items-center gap-2 font-semibold"><span className="h-2 w-2 rounded-full bg-primary" />{t}</li>
            ))}
          </ul>
        </div>
        <img src={img} alt="Линия фасовки орехов в банки" loading="lazy" width={1200} height={912} className="w-full rounded-3xl object-cover shadow-soft" />
      </div>
    </PageShell>
  );
}
