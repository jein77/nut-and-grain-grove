import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Camera, CheckCircle2, ClipboardList, Clock, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/lib/site";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/kontakty")({
  head: () => ({
    meta: [
      { title: "Контакты — Органик Опт" },
      { name: "description", content: "Телефон +7 967 005-88-12, mail@rmkorganic.ru, склад в пос. Боголюбово. Предложения о сотрудничестве — на zakup@rmkorganic.ru. Схема проезда." },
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
    { i: Phone, t: "Телефон", v: COMPANY.phones[0], href: COMPANY.phoneHref, wide: false },
    { i: Mail, t: "Почта", v: COMPANY.email, href: `mailto:${COMPANY.email}`, wide: false },
    { i: MapPin, t: "Склад", v: COMPANY.warehouse, wide: false },
    { i: Clock, t: "Режим работы", v: "Пн–Пт, 9:00–18:00", wide: false },
    { i: Building2, t: "Офис продаж ЦФО", v: COMPANY.office, wide: true },
  ];
  return (
    <PageShell title="Контакты" lead="Звоните, пишите или приезжайте к нам на склад.">
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map(({ i: I, t, v, href, wide }) => (
          <div key={t} className={`rounded-2xl border bg-card p-5${wide ? " sm:col-span-2" : ""}`}>
            <I className="h-5 w-5 text-primary" />
            <p className="mt-3 text-sm text-muted-foreground">{t}</p>
            {href ? <a href={href} className="font-bold hover:text-primary">{v}</a> : <p className="font-bold">{v}</p>}
          </div>
        ))}
      </div>
      <section className="rounded-3xl bg-card p-6 text-left md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Наши реквизиты</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">{COMPANY.legalName}</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          ИНН <span className="font-bold text-foreground">{COMPANY.inn}</span>
          <span className="mx-2">·</span>
          ОГРН <span className="font-bold text-foreground">{COMPANY.ogrn}</span>
        </p>
        <p className="mt-1.5 text-sm text-muted-foreground">{COMPANY.legalAddress}</p>
        <p className="mt-4 text-sm">
          <Link to="/politika-konfidensialnosti" className="font-bold text-primary hover:underline">
            Политика конфиденциальности
          </Link>
        </p>
      </section>
      <section className="rounded-3xl border bg-cream p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Партнёрам</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Ваши вопросы и предложения</h2>
        <div className="mt-4 space-y-3 text-foreground/85">
          <p>Принимаем оптовые заказы и предложения о сотрудничестве по электронной почте. Направляйте письма по вопросам поставок, упаковки, рекламы, услуг и других партнёрских предложений.</p>
          <p>Есть предложение по упаковке, рекламе, услугам или другим направлениям? Напишите нам на{" "}
            <a href={`mailto:${COMPANY.partnerEmail}`} className="font-bold text-primary hover:underline">{COMPANY.partnerEmail}</a>
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">Тема письма</p>
            <p className="mt-1 font-bold">«Предложение сотрудничества: [ваша тема]»</p>
          </div>
          <div className="rounded-2xl border bg-card p-5">
            <p className="font-bold">В письме укажите</p>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              {["Краткую информацию о себе или компании", "Суть предложения", "Ссылки на сайт, каталог или презентацию", "Стоимость и условия сотрудничества"].map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Мы рассмотрим ваше предложение и свяжемся с вами.</p>
      </section>
      <section className="rounded-3xl border bg-card p-6 text-left md:p-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
          <Mail className="h-3.5 w-3.5" />
          Работа с претензиями
        </span>
        <h2 className="mt-4 text-2xl font-extrabold md:text-3xl">Возникла проблема с заказом?</h2>
        <p className="mt-1 text-lg font-extrabold text-primary">Поможем разобраться</p>
        <p className="mt-4 max-w-2xl text-foreground/85">Если у вас возникли проблемы с заказом — напишите нам, рассмотрим обращение и предложим решение.</p>
        <div className="mt-6 overflow-hidden rounded-2xl border">
          <div className="flex flex-col gap-4 bg-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-extrabold">Как подать обращение?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Тема письма: <span className="font-bold text-foreground">«Претензия по заказу №…»</span>
              </p>
            </div>
            <a
              href={`mailto:${COMPANY.claimsEmail}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Написать на {COMPANY.claimsEmail}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-6 p-5 sm:grid-cols-2 sm:gap-8">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold">
                <ClipboardList className="h-4 w-4 text-primary" />
                Укажите:
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-muted-foreground">
                {["ФИО и номер заказа", "описание проблемы", "желаемый вариант решения"].map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:border-l sm:border-border sm:pl-8">
              <p className="flex items-center gap-2 text-sm font-bold">
                <Camera className="h-4 w-4 text-primary" />
                Приложите фотографии:
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-muted-foreground">
                {["товара и упаковки", "срока годности", "дефекта (если есть)", "подтверждения получения заказа"].map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Мы рассмотрим ваше обращение и свяжемся с вами.</p>
      </section>
      <iframe
        title="Схема проезда"
        src="https://yandex.ru/map-widget/v1/?text=%D0%91%D0%BE%D0%B3%D0%BE%D0%BB%D1%8E%D0%B1%D0%BE%D0%B2%D0%BE%2C%20%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80%D1%81%D0%BA%D0%B0%D1%8F%20%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C&z=13"
        className="h-[420px] w-full rounded-3xl border"
        loading="lazy"
      />
    </PageShell>
  );
}
