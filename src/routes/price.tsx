import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import priceFile from "@/assets/price.pdf.asset.json";
import { LeadForm } from "@/components/site/LeadForm";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/price")({
  head: () => ({
    meta: [
      { title: "Прайс-лист — Органик Опт" },
      { name: "description", content: "Скачайте оптовый прайс-лист Органик Опт на орехи, специи, крупы и сухофрукты в банках." },
      { property: "og:title", content: "Оптовый прайс Органик Опт" },
      { property: "og:description", content: "Актуальные оптовые цены на продукцию в прозрачных банках." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const [ready, setReady] = useState(false);
  return (
    <PageShell title="Прайс" lead="Оставьте контакты — и скачайте актуальный оптовый прайс-лист.">
      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
        <div className="rounded-3xl bg-secondary p-6 md:p-8">
          <LeadForm title="Получить прайс" subtitle="Менеджер свяжется и уточнит условия поставки." button="Получить прайс" onDone={() => setReady(true)} />
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-3xl border bg-card p-6 md:p-8">
          <div>
            <FileText className="h-10 w-10 text-brown" />
            <p className="mt-4 font-display text-xl font-semibold">Прайс-лист, PDF</p>
            <p className="mt-1 text-sm text-muted-foreground">Специи, орехи, сухофрукты, крупы — все граммовки и цены за блок.</p>
            <p className="mt-4 font-semibold text-primary">Предоставляем отсрочку платежа</p>
          </div>
          {ready ? (
            <Button asChild size="lg" className="rounded-xl">
              <a href={priceFile.url} download="Прайс-Органик-Опт.pdf" target="_blank" rel="noreferrer"><Download /> Скачать прайс</a>
            </Button>
          ) : (
            <p className="text-sm text-muted-foreground">Кнопка скачивания появится после отправки формы.</p>
          )}
        </div>
      </div>
    </PageShell>
  );
}
