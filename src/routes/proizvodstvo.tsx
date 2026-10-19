import { createFileRoute } from "@tanstack/react-router";
import pack from "@/assets/packaging-easyopen.jpg";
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

function Block({ n, tag, title, items, image, alt, reverse }: { n: number; tag: string; title: string; items: string[]; image: string; alt: string; reverse?: boolean }) {
  return (
    <div className="grid items-center gap-8 rounded-3xl border bg-card p-6 md:grid-cols-2 md:p-8">
      <div className={reverse ? "md:order-2" : ""}>
        <div className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground text-primary">{n}</span>
          {tag}
        </div>
        <h2 className="mt-4 text-2xl font-extrabold md:text-3xl">{title}</h2>
        <ul className="mt-5 grid gap-3 text-foreground/85">
          {items.map((t) => (
            <li key={t} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-primary" />{t}</li>
          ))}
        </ul>
      </div>
      <img src={image} alt={alt} loading="lazy" width={1200} height={912} className={`w-full rounded-3xl object-cover shadow-soft ${reverse ? "md:order-1" : ""}`} />
    </div>
  );
}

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

function Page() {
  const [jar, setJar] = useState<Jar | null>(null);

  return (
    <PageShell title="Производство" lead="Упаковываем продукты бережно, аккуратно и с заботой о каждом грамме.">
      <div className="grid gap-8">
        <Block
          n={1}
          tag="Инновационная упаковка"
          title="Продающий внешний вид"
          image={pack}
          alt="Прозрачная ПЭТ-банка с мембраной Easy-Open"
          items={[
            "ПЭТ-банки (225–1550 мл / от 60 до 1000 г) — не бьются и идеальны для логистики.",
            "Easy-Open — герметичная мембрана и контроль первого вскрытия.",
            "Прозрачность — покупатель сразу видит качество.",
          ]}
        />
        <Block
          n={2}
          tag="Надёжность"
          title="Мощное производство"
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
          <h2 className="text-2xl font-extrabold md:text-3xl">Размеры банок</h2>
          <p className="mt-2 max-w-2xl text-foreground/75">
            Линейка ПЭТ-банок RMK Organic с лёгким вскрытием Easy-Open — от 225 до 1550 мл. Подберём формат под ваш продукт.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {JARS.map((j) => (
              <div
                key={j.name}
                className="flex flex-col items-center rounded-2xl border bg-background p-4 text-center transition hover:shadow-soft"
              >
                <img
                  src={j.img}
                  alt={`Банка «${j.name}» объёмом ${j.ml}: диаметр ${j.d} мм, высота ${j.h} мм`}
                  loading="lazy"
                  width={600}
                  height={500}
                  className="h-auto w-full"
                />
                <span className="mt-1 text-2xl font-extrabold text-primary">{j.ml}</span>
                <span className="mt-1 text-sm font-semibold text-foreground/80">{j.size}</span>
                <span className="mt-2 text-xs text-muted-foreground">{j.name}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
