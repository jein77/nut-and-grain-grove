import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/lib/site";
import { LeadForm } from "@/components/site/LeadForm";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/kontakty")({
  head: () => ({
    meta: [
      { title: "Контакты — Органик Опт" },
      { name: "description", content: "Телефон +7 967 005-88-12, mail@rmkorganic.ru, склад в пос. Боголюбово. Схема проезда." },
      { property: "og:title", content: "Контакты Органик Опт" },
      { property: "og:description", content: "Как связаться и как доехать до склада." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const cards = [
    { i: Phone, t: "Телефон", v: COMPANY.phones[0], href: COMPANY.phoneHref },
    { i: Mail, t: "Почта", v: COMPANY.email, href: `mailto:${COMPANY.email}` },
    { i: MapPin, t: "Склад", v: COMPANY.warehouse },
    { i: Clock, t: "Режим работы", v: "Пн–Пт, 9:00–18:00" },
  ];
  return (
    <PageShell title="Контакты" lead="Звоните, пишите или приезжайте к нам на склад.">
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map(({ i: I, t, v, href }) => (
          <div key={t} className="rounded-2xl border bg-card p-5">
            <I className="h-5 w-5 text-primary" />
            <p className="mt-3 text-sm text-muted-foreground">{t}</p>
            {href ? <a href={href} className="font-bold hover:text-primary">{v}</a> : <p className="font-bold">{v}</p>}
          </div>
        ))}
      </div>
      <iframe
        title="Схема проезда"
        src="https://yandex.ru/map-widget/v1/?text=%D0%91%D0%BE%D0%B3%D0%BE%D0%BB%D1%8E%D0%B1%D0%BE%D0%B2%D0%BE%2C%20%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C&z=13"
        className="h-[420px] w-full rounded-3xl border"
        loading="lazy"
      />
      <div className="rounded-3xl bg-secondary p-6 md:p-8"><LeadForm title="Форма заявки" /></div>
    </PageShell>
  );
}
