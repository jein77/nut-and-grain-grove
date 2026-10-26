import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/storage.jpg";
import { LeadForm } from "@/components/site/LeadForm";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/hranenie")({
  head: () => ({
    meta: [
      { title: "Сырье оптом и Хранение — Органик Опт" },
      { name: "description", content: "Сырьё для пищевых предприятий оптом и ответственное хранение сырья и готовой продукции во Владимирской области." },
      { property: "og:title", content: "Сырье оптом и Хранение — Органик Опт" },
      { property: "og:description", content: "Оптовые поставки орехов, семян, круп, сахара и специй. Хранение, комплектация и отгрузка продукции." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell title="Сырье оптом и Хранение" lead="Поставляем пищевое сырьё оптом и бережно храним сырьё и готовую продукцию.">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <img src={img} alt="Склад хранения продукции" loading="lazy" width={1200} height={912} className="w-full rounded-3xl object-cover shadow-soft" />
        <div className="space-y-4 text-foreground/85">
          <h2 className="text-2xl font-semibold text-foreground">Сырьё оптом</h2>
          <p>Орехи, семечки, крупы, сахар, специи и сухофрукты для пищевых предприятий, кондитерских и оптовых покупателей. Ассортимент, объём партии и условия поставки согласуем под ваш запрос.</p>
          <h2 className="text-2xl font-semibold text-foreground">Ответственное хранение</h2>
          <p>Собственный склад в пос. Боголюбово (Владимирская обл.) с контролем температуры и влажности — орехи и сухофрукты сохраняют вкус и аромат.</p>
          <p>Предлагаем ответственное хранение, комплектацию заказов и отгрузку в распределительные центры сетей и на маркетплейсы.</p>
        </div>
      </div>
      <div className="rounded-3xl bg-secondary p-6 md:p-8"><LeadForm title="Узнать условия поставки и хранения" subtitle="Оставьте заявку — обсудим нужное сырьё, объём поставки или условия хранения." /></div>
    </PageShell>
  );
}
