import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/storage.jpg";
import { LeadForm } from "@/components/site/LeadForm";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/hranenie")({
  head: () => ({
    meta: [
      { title: "Хранение продукции — Органик Опт" },
      { name: "description", content: "Ответственное хранение продуктов питания на складе во Владимирской области." },
      { property: "og:title", content: "Ответственное хранение — Органик Опт" },
      { property: "og:description", content: "Склад с контролем температуры и влажности." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell title="Хранение" lead="Бережно храним сырьё и готовую продукцию.">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <img src={img} alt="Склад хранения продукции" loading="lazy" width={1200} height={912} className="w-full rounded-3xl object-cover shadow-soft" />
        <div className="space-y-4 text-foreground/85">
          <p>Собственный склад в пос. Боголюбово (Владимирская обл.) с контролем температуры и влажности — орехи и сухофрукты сохраняют вкус и аромат.</p>
          <p>Предлагаем ответственное хранение, комплектацию заказов и отгрузку в распределительные центры сетей и на маркетплейсы.</p>
        </div>
      </div>
      <div className="rounded-3xl bg-secondary p-6 md:p-8"><LeadForm title="Узнать условия хранения" /></div>
    </PageShell>
  );
}
