import { createFileRoute } from "@tanstack/react-router";
import line from "@/assets/production-line.jpg";
import jar225 from "@/assets/jar-225.png";
import jar300 from "@/assets/jar-300.png";
import jar400a from "@/assets/jar-400a.png";
import jar400 from "@/assets/jar-400.png";
import jar500 from "@/assets/jar-500.png";
import jar500w from "@/assets/jar-500w.png";
import jar1000 from "@/assets/jar-1000.png";
import jar1550 from "@/assets/jar-1550.png";
import { useState } from "react";
import { CheckCircle2, Maximize2 } from "lucide-react";
import { PageShell } from "@/components/site/SiteChrome";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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

function Block({ tag, title, items, image, alt, reverse }: { tag: string; title: string; items: string[]; image: string; alt: string; reverse?: boolean }) {
  return (
    <div className="grid items-center gap-8 rounded-3xl border bg-card p-6 md:grid-cols-2 md:p-8">
      <div className={reverse ? "md:order-2" : ""}>
        <div className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">
          {tag}
        </div>
        <h2 className="mt-4 text-2xl font-extrabold md:text-3xl">{title}</h2>
        <ul className="mt-5 grid gap-3 text-foreground/85">
          {items.map((t) => (
            <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-green-deep" />{t}</li>
          ))}
        </ul>
      </div>
      <img src={image} alt={alt} loading="lazy" width={1200} height={912} className={`w-full rounded-3xl object-cover shadow-soft ${reverse ? "md:order-1" : ""}`} />
    </div>
  );
}

const STEPS = [
  { t: "Заявка и расчёт", d: "Подбираем граммовку, формат банки и объём партии." },
  { t: "Приёмка продукта", d: "Принимаем продукт от проверенных поставщиков." },
  { t: "Фасовка", d: "Наполняем банки на автоматических линиях." },
  { t: "Контроль качества", d: "Мембрана Easy-Open и крышка — контроль первого вскрытия." },
  { t: "Этикетирование", d: "Печатаем и наносим этикетку: вашу или нашу." },
  { t: "Отгрузка", d: "Собираем партию и отправляем по всей России." },
];

const FACTS = [
  { t: "Форматы банок", v: "225–1550 мл" },
  { t: "Срок изготовления", v: "10–20 рабочих дней" },
  { t: "Минимальная партия", v: "от 500 кг" },
  { t: "Документы", v: "декларация ЕАС" },
];

const JARS: { ml: string; size: string; name: string; img: string; d: number; h: number }[] = [
  { ml: "225 мл", size: "ø70 × 83 мм", name: "Банка №7", img: jar225, d: 70, h: 83 },
  { ml: "300 мл", size: "ø88 × 68 мм", name: "Банка №1", img: jar300, d: 88, h: 68 },
  { ml: "400 мл", size: "ø70 × 125 мм", name: "Автобанка №0", img: jar400a, d: 70, h: 125 },
  { ml: "400 мл", size: "ø88 × 86 мм", name: "Банка №2", img: jar400, d: 88, h: 86 },
  { ml: "500 мл", size: "ø88 × 106 мм", name: "Банка №3", img: jar500, d: 88, h: 106 },
  { ml: "500 мл", size: "ø104 × 87 мм", name: "Банка №4", img: jar500w, d: 104, h: 87 },
  { ml: "1000 мл", size: "ø104 × 143 мм", name: "Банка №5", img: jar1000, d: 104, h: 143 },
  { ml: "1550 мл", size: "ø104 × 208 мм", name: "Банка №6", img: jar1550, d: 104, h: 208 },
];

type Jar = (typeof JARS)[number];

const LINES = [
  { label: "Линия 1", title: "Мелкодисперсные продукты", d: "Молотые специи и приправы", icon: "powder" as const },
  { label: "Линия 2", title: "Сыпучие продукты, орехи, семена", d: "Крупы, орехи, семена, сухофрукты", icon: "seeds" as const },
  { label: "Линия 3", title: "Ручная фасовка", d: "Точная упаковка вручную", icon: "hand" as const },
];

function LineIcon({ kind }: { kind: (typeof LINES)[number]["icon"] }) {
  if (kind === "hand") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 11.5c0-1 .8-1.8 1.8-1.8h2.7" />
        <path d="M9.5 9.7V4.8a1.5 1.5 0 0 1 3 0v4.9" />
        <path d="M12.5 9.7V5.6a1.5 1.5 0 0 1 3 0v4.1" />
        <path d="M15.5 9.7V7.4a1.5 1.5 0 0 1 3 0v5.1c0 3.6-2.4 6.3-6 6.3-3 0-4.6-1.5-5.6-3.4L5 12.9c-.5-.9-.2-1.9.7-2.3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="7" y="3" width="10" height="3" rx="1" />
      <path d="M6.5 7.5h11v9.5a2.5 2.5 0 0 1-2.5 2.5h-6a2.5 2.5 0 0 1-2.5-2.5Z" />
      {kind === "powder" ? (
        <g fill="currentColor" stroke="none">
          <circle cx="9.5" cy="11" r="0.7" />
          <circle cx="12.5" cy="12.5" r="0.7" />
          <circle cx="14.5" cy="10.5" r="0.7" />
          <circle cx="10.5" cy="14.5" r="0.7" />
          <circle cx="13.5" cy="16" r="0.7" />
          <circle cx="9" cy="16.5" r="0.7" />
        </g>
      ) : (
        <g fill="currentColor" stroke="none">
          <circle cx="9.5" cy="15.5" r="1" />
          <circle cx="12" cy="14" r="1" />
          <circle cx="14" cy="16" r="1" />
          <circle cx="11" cy="17.5" r="1" />
          <circle cx="13.5" cy="11.5" r="1" />
          <circle cx="9.5" cy="12" r="1" />
        </g>
      )}
    </svg>
  );
}

function Page() {
  const [jar, setJar] = useState<Jar | null>(null);

  return (
    <PageShell
      title="Производство"
      lead={
        <p className="leading-relaxed">
          Упаковываем любую сыпучую пищевую продукцию бережно и с заботой о каждом грамме.
          ПЭТ-банки с лёгким вскрытием Easy-Open обеспечивают длительное хранение продукции.
        </p>
      }
    >
      <div className="grid gap-8">
        <Block
          tag="Надёжность"
          title="Мощности и объёмы"
          image={line}
          alt="Производственная линия с прозрачными банками"
          reverse
          items={[
            "Собственный завод полного цикла во Владимирской области.",
            "Выпускаем более 1 000 000 банок ежемесячно.",
            "Нам доверяют лидеры рынка.",
          ]}
        />
        <section className="rounded-3xl border bg-card p-6 md:p-8">
          <div className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">
            Этапы
          </div>
          <h2 className="mt-4 text-2xl font-extrabold md:text-3xl">Как устроено наше производство</h2>
          <p className="mt-2 max-w-2xl text-foreground/75">
            От заявки до отгрузки продукт проходит шесть этапов — сроки и объём партии фиксируем в договоре.
          </p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex h-full flex-col rounded-2xl border bg-background p-5 transition hover:shadow-soft">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-accent-foreground">
                  {i + 1}
                </span>
                <span className="mt-3 font-bold">{s.t}</span>
                <span className="mt-1 text-sm text-muted-foreground">{s.d}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 grid gap-4 rounded-2xl bg-cream p-5 sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.t}>
                <div className="text-xs uppercase tracking-wide text-muted-foreground">{f.t}</div>
                <div className="mt-1 font-bold text-primary">{f.v}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-3xl border bg-card p-6 md:p-8">
          <div className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">
            Упаковка
          </div>
          <h2 className="mt-4 text-2xl font-extrabold md:text-3xl">Размеры банок</h2>
          <p className="mt-2 max-w-2xl text-foreground/75">
            Линейка ПЭТ-банок RMK Organic с лёгким вскрытием Easy-Open — от 225 до 1550 мл. Подберём формат под ваш продукт.
          </p>
          <Dialog open={jar !== null} onOpenChange={(o) => { if (!o) setJar(null); }}>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {JARS.map((j) => (
              <div
                key={j.name}
                className="flex flex-col items-center rounded-2xl border bg-background p-4 text-center transition hover:shadow-soft"
              >
                <DialogTrigger asChild>
                  <button
                    type="button"
                    onClick={() => setJar(j)}
                    aria-label={`Увеличить фото: банка «${j.name}», ${j.ml}, ${j.size}`}
                    className="group relative block w-full cursor-zoom-in rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <img
                      src={j.img}
                      alt={`Банка «${j.name}» объёмом ${j.ml}: диаметр ${j.d} мм, высота ${j.h} мм`}
                      loading="lazy"
                      width={600}
                      height={500}
                      className="h-auto w-full"
                    />
                    <span className="pointer-events-none absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </DialogTrigger>
                <span className="mt-1 text-2xl font-extrabold text-primary">{j.ml}</span>
                <span className="mt-1 text-sm font-semibold text-foreground/80">{j.size}</span>
                <span className="mt-2 text-xs text-muted-foreground">{j.name}</span>
              </div>
            ))}
          </div>

            <DialogContent className="max-w-[600px] p-5 sm:p-6">
              {jar && (
                <>
                  <DialogHeader>
                    <DialogTitle className="text-xl font-extrabold">{jar.ml}</DialogTitle>
                    <DialogDescription>
                      {jar.name} · {jar.size}
                    </DialogDescription>
                  </DialogHeader>
                  <img
                    src={jar.img}
                    alt={`Банка «${jar.name}» объёмом ${jar.ml}: диаметр ${jar.d} мм, высота ${jar.h} мм`}
                    width={600}
                    height={500}
                    className="mx-auto max-h-[60vh] w-full object-contain"
                  />
                  <DialogClose asChild>
                    <Button variant="outline" className="mx-auto">
                      Закрыть
                    </Button>
                  </DialogClose>
                </>
              )}
            </DialogContent>
          </Dialog>
        </section>
        <section className="rounded-3xl bg-primary p-6 text-primary-foreground md:p-8">
          <div className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
            Линии
          </div>
          <h2 className="mt-4 text-2xl font-extrabold md:text-3xl">Собственное производство полного цикла</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LINES.map((l) => (
              <div key={l.label} className="flex flex-col rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5">
                <span className="text-primary-foreground/90">
                  <LineIcon kind={l.icon} />
                </span>
                <span className="mt-3 text-xs uppercase tracking-wide text-primary-foreground/60">{l.label}</span>
                <span className="mt-1 font-bold">{l.title}</span>
                <span className="mt-1 text-sm text-primary-foreground/70">{l.d}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-6 text-center text-accent-foreground sm:flex-row sm:gap-4">
            <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">1 000 000+</span>
            <span className="text-sm font-semibold sm:text-base">банок в месяц — мощность производства</span>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
