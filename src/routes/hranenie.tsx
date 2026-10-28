import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/storage.jpg";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LeadForm } from "@/components/site/LeadForm";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/hranenie")({
  head: () => ({
    meta: [
      { title: "Сырьё и склад — Органик Опт" },
      { name: "description", content: "Сырьё для пищевых предприятий оптом и ответственное хранение сырья и готовой продукции во Владимирской области." },
      { property: "og:title", content: "Сырьё и склад — Органик Опт" },
      { property: "og:description", content: "Оптовые поставки орехов, семян, круп, сахара и специй. Хранение, комплектация и отгрузка продукции." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const [mode, setMode] = useState<"offer" | "pick" | null>(null);

  const copy =
    mode === "pick"
      ? {
          title: "Подобрать сырьё",
          subtitle: "Оставьте заявку — подберём сырьё под ваш продукт и рассчитаем объём партии.",
        }
      : {
          title: "Запросить предложение",
          subtitle: "Оставьте заявку — обсудим нужное сырьё, объём поставки или условия хранения.",
        };

  return (
    <PageShell title="Сырьё и склад" lead="Поставляем пищевое сырьё оптом и бережно храним сырьё и готовую продукцию.">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <img src={img} alt="Склад хранения продукции" loading="lazy" width={1200} height={912} className="w-full rounded-3xl object-cover shadow-soft" />
        <div className="space-y-4 text-foreground/85">
          <h2 className="text-2xl font-semibold text-foreground">Сырьё оптом</h2>
          <p>Орехи, семечки, крупы, сахар, специи и сухофрукты для пищевых предприятий, кондитерских и оптовых покупателей. Ассортимент, объём партии и условия поставки согласуем под ваш запрос.</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button size="lg" className="rounded-xl px-5" onClick={() => setMode("offer")}>
              Запросить предложение
            </Button>
            <Button size="lg" variant="outline" className="rounded-xl border-primary/30 px-5 text-primary hover:bg-primary/10" onClick={() => setMode("pick")}>
              Подобрать сырьё
            </Button>
          </div>
          <h2 className="text-2xl font-semibold text-foreground">Ответственное хранение</h2>
          <p>Собственный склад в пос. Боголюбово (Владимирская обл.) с контролем температуры и влажности — орехи и сухофрукты сохраняют вкус и аромат.</p>
          <p>Предлагаем ответственное хранение, комплектацию заказов и отгрузку в распределительные центры сетей и на маркетплейсы.</p>
        </div>
      </div>
      <div className="rounded-3xl bg-secondary p-6 md:p-8"><LeadForm title="Узнать условия поставки и хранения" subtitle="Оставьте заявку — обсудим нужное сырьё, объём поставки или условия хранения." /></div>

      <Dialog open={mode !== null} onOpenChange={(v) => !v && setMode(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="sr-only">{copy.title}</DialogTitle>
            <DialogDescription className="sr-only">Форма заявки: имя, телефон и согласие на обработку данных.</DialogDescription>
          </DialogHeader>
          <LeadForm
            title={copy.title}
            subtitle={copy.subtitle}
            withComment={mode === "pick"}
            onDone={() => setMode(null)}
          />
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
