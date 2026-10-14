import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Boxes, FileText, Palette, Scale, Timer, Truck, Wallet, type LucideIcon } from "lucide-react";
import img from "@/assets/stm-clean.jpg";
import partners from "@/assets/partners-mono.png";
import { LeadForm } from "@/components/site/LeadForm";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/stm")({
  head: () => ({
    meta: [
      { title: "СТМ — фасовка под вашу марку | Органик Опт" },
      { name: "description", content: "Производство под собственной торговой маркой: орехи, специи, крупы в прозрачных банках с вашей этикеткой." },
      { property: "og:title", content: "Собственная торговая марка — Органик Опт" },
      { property: "og:description", content: "Продукция под ваш бренд в прозрачных банках." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const ADV = [
  { i: Palette, t: "Дизайн этикетки", d: "Поможем с макетом или нанесём ваш" },
  { i: Boxes, t: "Гибкие объёмы", d: "Тара от 60 до 650 г, блоки по 6 и 12 шт." },
  { i: Timer, t: "Быстрый запуск", d: "Первая партия — от 2 недель" },
  { i: BadgeCheck, t: "Документы", d: "Декларации и маркировка «Честный знак»" },
];
const TERMS: { i: LucideIcon; t: string; d: string }[] = [
  { i: Scale, t: "Минимальная партия", d: "от 500 кг по позиции" },
  { i: Timer, t: "Срок производства", d: "10–20 рабочих дней" },
  { i: Palette, t: "Дизайн упаковки", d: "разрабатываем или адаптируем — входит в стоимость" },
  { i: FileText, t: "Документы", d: "декларация ЕАС, протоколы, паспорт качества" },
  { i: Truck, t: "География поставки", d: "вся РФ, отгрузка с РЦ Москва" },
  { i: Wallet, t: "Условия оплаты", d: "индивидуально, возможна отсрочка" },
];
const CLIENTS = ["Федеральные сети", "Региональные сети", "Распределительные центры", "Маркетплейсы", "HoReCa", "Магазины у дома"];

function Page() {
  return (
    <PageShell title="СТМ" lead="Выпускаем продукцию под вашей собственной торговой маркой.">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4 text-foreground/85">
          <p>Вы выбираете продукт, граммовку и дизайн — мы закупаем сырьё, упаковываем в прозрачные банки, клеим вашу этикетку и доставляем на склад или в РЦ.</p>
          <p>Прозрачная тара показывает качество продукта и помогает ему продаваться на полке.</p>
        </div>
        <img src={img} alt="Банки с орехами и этикетками под собственную марку" loading="lazy" width={1200} height={912} className="w-full rounded-3xl object-cover shadow-soft" />
      </div>
      <section>
        <h2 className="mb-6 text-3xl font-semibold">Наши преимущества</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {ADV.map(({ i: I, t, d }) => (
            <div key={t} className="rounded-2xl border bg-card p-5"><I className="h-6 w-6 text-primary" /><p className="mt-3 font-bold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-6 text-3xl font-semibold">С кем работаем</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {CLIENTS.map((c) => <div key={c} className="rounded-2xl bg-cream p-5 text-center font-semibold text-brown">{c}</div>)}
        </div>
      </section>
      <section className="rounded-3xl border bg-cream p-6 md:p-8">
        <h2 className="text-2xl font-extrabold md:text-3xl">Нам доверяют лидеры рынка</h2>
        <div className="mt-6 overflow-x-auto">
          <img src={partners} alt="Компании, с которыми мы работаем: Wildberries, Ozon, Адмиралъ, Черкизово, Магнит Маркет, Десяточка, Тесей, W’one Hotels, Экстра, Familia" width={1207} height={305} loading="lazy" className="w-full min-w-[700px]" />
        </div>
      </section>
      <section className="rounded-3xl border bg-cream p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Условия сотрудничества</p>
            <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Работаем прозрачно и предсказуемо</h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">Точные условия фиксируем в договоре и присылаем расчёт под ваш объём.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TERMS.map(({ i: I, t, d }) => (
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
      <div className="rounded-3xl bg-secondary p-6 md:p-8"><LeadForm title="Обсудить запуск СТМ" /></div>
    </PageShell>
  );
}
