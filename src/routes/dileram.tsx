import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, Handshake, PackageCheck, Percent, Phone, Store, Truck, type LucideIcon } from "lucide-react";
import map from "@/assets/russia-districts.jpg";
import { COMPANY } from "@/lib/site";
import { LeadForm } from "@/components/site/LeadForm";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/dileram")({
  head: () => ({
    meta: [
      { title: "Дилерам — оптовые поставки | Органик Опт" },
      { name: "description", content: "Приглашаем дилеров и дистрибьюторов: орехи, сухофрукты, крупы, специи и закуски к пиву в прозрачных банках. Оптовые цены, отгрузка по всей России." },
      { property: "og:title", content: "Дилерам — оптовые поставки | Органик Опт" },
      { property: "og:description", content: "Приглашаем дилеров и дистрибьюторов к сотрудничеству: широкий ассортимент, оптовые цены, отгрузка по всей России." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const BENEFITS: { i: LucideIcon; t: string; d: string }[] = [
  { i: Store, t: "Ходовой товар", d: "Продукт в прозрачной банке виден целиком — хорошо продаётся с полки магазина" },
  { i: Percent, t: "Оптовые цены", d: "Цена зависит от объёма партии — рассчитаем под ваш регион и канал продаж" },
  { i: PackageCheck, t: "Ассортимент", d: "Орехи, сухофрукты, крупы, специи и закуски к пиву — вся матрица в одной отгрузке" },
  { i: Truck, t: "Логистика", d: "Отгрузка со склада и РЦ Москва, доставка по всей России" },
  { i: ClipboardList, t: "Документы", d: "Декларация ЕАС, протоколы испытаний и паспорт качества к каждой партии" },
  { i: Handshake, t: "Поддержка", d: "Поможем с ассортиментной матрицей и подбором граммовок под ваш формат" },
];

const STEPS: { n: string; t: string; d: string }[] = [
  { n: "1", t: "Заявка", d: "Оставьте телефон — обсудим ваш регион, канал продаж и объёмы." },
  { n: "2", t: "Расчёт", d: "Пришлём прайс и посчитаем цену под вашу партию." },
  { n: "3", t: "Договор", d: "Фиксируем цены, сроки и график отгрузок." },
  { n: "4", t: "Отгрузка", d: "Первая партия со склада, дальше — по согласованному графику." },
];

const FACTS: { t: string; d: string }[] = [
  { t: "География", d: "поставки по всей России" },
  { t: "Отгрузка", d: "со склада и РЦ Москва" },
  { t: "Партия", d: "объём обсуждаем под ваш канал" },
  { t: "Оплата", d: "условия фиксируем в договоре" },
];

const DISTRICTS = [
  "Центральный",
  "Северо-Западный",
  "Южный",
  "Северо-Кавказский",
  "Приволжский",
  "Уральский",
  "Сибирский",
  "Дальневосточный",
];

function Page() {
  return (
    <PageShell title="Дилерам" lead="Приглашаем дилеров и дистрибьюторов к сотрудничеству — поставляем продукцию оптом по всей России.">
      <section className="overflow-hidden rounded-3xl border bg-cream">
        <div className="grid items-stretch md:grid-cols-[minmax(0,1fr)_460px]">
          <div className="space-y-4 p-6 text-foreground/85 md:p-9">
            <p>Мы производственная компания: выпускаем орехи, семечки, сухофрукты, крупы, сахар, специи и закуски к пиву в прозрачных ПЭТ-банках с лёгким вскрытием Easy-Open.</p>
            <p>Для дилеров и дистрибьюторов это готовый ходовой ассортимент в удобной таре: продукт виден покупателю целиком, банки штабелируются и долго хранятся.</p>
            <div className="pt-1">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Отгружаем во все федеральные округа</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {DISTRICTS.map((d) => (
                  <li key={d} className="rounded-xl border bg-card px-3 py-1.5 text-xs font-medium">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative min-h-[260px]">
            <img src={map} alt="Карта России с федеральными округами — отгрузка по всей стране" loading="lazy" width={1200} height={912} className="h-full w-full object-contain" />
          </div>
        </div>
      </section>

      <section className="rounded-3xl border bg-cream p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Почему с нами удобно</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Что получает дилер</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ i: I, t, d }) => (
            <div key={t} className="flex h-full flex-col rounded-2xl border bg-card p-5 transition hover:shadow-soft">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <I className="h-5 w-5" />
              </span>
              <p className="mt-4 font-bold">{t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Как начать</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Как стать дилером</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ n, t, d }) => (
            <div key={t} className="h-full rounded-2xl border bg-card p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">{n}</span>
              <p className="mt-4 font-bold">{t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border bg-cream p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Условия сотрудничества</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Работаем по понятным правилам</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(({ t, d }) => (
            <div key={t} className="h-full rounded-2xl border bg-card p-5">
              <p className="font-bold">{t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Есть вопросы? Позвоните: <a href={COMPANY.phoneHref} className="font-semibold text-primary">{COMPANY.phones[0]}</a> или напишите на <a href={`mailto:${COMPANY.email}`} className="font-semibold text-primary">{COMPANY.email}</a>.
        </p>
      </section>

      <div className="rounded-3xl bg-secondary p-6 md:p-8">
        <LeadForm title="Стать дилером" subtitle="Оставьте телефон — расскажем об условиях и пришлём прайс." />
      </div>
    </PageShell>
  );
}
