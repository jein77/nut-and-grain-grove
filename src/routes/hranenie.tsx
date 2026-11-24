import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/storage-rmk.jpg";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LeadForm } from "@/components/site/LeadForm";
import { PageShell } from "@/components/site/SiteChrome";
import { CATEGORIES } from "@/lib/site";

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

const FAQ: { q: string; a: string }[] = [
  {
    q: "Какой минимальный объём заказа?",
    a: "Минимальный объём зависит от вида сырья, формата упаковки и условий поставки. Укажите интересующие позиции и предполагаемое количество — менеджер уточнит доступные варианты заказа.",
  },
  {
    q: "В какой упаковке поставляется сырьё?",
    a: "Формат упаковки зависит от конкретного продукта и доступных вариантов фасовки. При оформлении запроса укажите предпочтительный вес упаковки или формат поставки,возможно поставщика и мы уточним варианты.",
  },
  {
    q: "Можно ли запросить образцы продукции?",
    a: "Возможность получения образцов зависит от вида сырья и наличия продукта. Укажите интересующие позиции в запросе, чтобы уточнить доступность образцов и условия их предоставления.",
  },
  {
    q: "Как проверить качество сырья?",
    a: "Информация о качестве и характеристиках продукции уточняется для каждой позиции отдельно. При необходимости запросите доступные спецификации, сведения о производителе и сопроводительную документацию. Образцы продукта мы можем выслать вам.",
  },
  {
    q: "Предоставляются ли сертификаты и декларации соответствия?",
    a: "Наличие и перечень документов зависят от конкретного продукта и требований к его поставке. Сообщите, какие документы необходимы вашему предприятию, и менеджер уточнит возможность их предоставления. Все необходимые документы имеются.",
  },
  {
    q: "Можно ли заказать сырьё на регулярной основе?",
    a: "Да, можно обсудить регулярные поставки в соответствии с потребностями вашего производства.",
  },
  {
    q: "Какие способы доставки доступны?",
    a: "Варианты доставки зависят от ассортимента, объёма заказа и адреса получателя. Укажите город или регион доставки при отправке запроса, чтобы уточнить доступные способы и условия перевозки.",
  },
  {
    q: "Как узнать, есть ли товар в наличии?",
    a: "Актуальное наличие необходимо уточнять по конкретным позициям. Отправьте список интересующего сырья, и менеджер проверит доступность продукции и возможные сроки поставки.",
  },
  {
    q: "Можно ли получить индивидуальное коммерческое предложение?",
    a: "Да. Отправьте перечень необходимых товаров, объёмы и требования к продукции. На основании вашего запроса менеджер подготовит предложение с актуальными ценами и согласуемыми условиями поставки.",
  },
  {
    q: "Как оформить заказ после получения коммерческого предложения?",
    a: "После согласования ассортимента, количества, стоимости и условий поставки менеджер расскажет о дальнейших этапах оформления заказа. Порядок оплаты, сроки отгрузки и необходимые документы согласовываются перед подтверждением поставки.",
  },
  {
    q: "Можно ли заказать сырьё из разных категорий?",
    a: "Да. Добавьте в корзину орехи, сухофрукты, семена, муку и другие товары. Для каждой позиции можно указать отдельный объём и отправить единый запрос на коммерческое предложение.",
  },
  {
    q: "Что делать, если нужного сырья нет в каталоге?",
    a: "Воспользуйтесь поиском по ассортименту. Если нужный продукт не найден, укажите его название или опишите ваши требования в форме запроса. Мы поможем уточнить возможность поставки.",
  },
  {
    q: "Можно ли отправить запрос без указания точного объёма?",
    a: "Да. Выберите вариант «Объём уточню» и оставьте контактные данные. Менеджер свяжется с вами, чтобы обсудить необходимое количество и параметры поставки.",
  },
  {
    q: "Как узнать стоимость, наличие и условия поставки?",
    a: "Отправьте запрос с интересующими вас товарами. Менеджер уточнит актуальные цены, наличие, доступные документы и условия поставки с учётом характеристик и объёма вашей партии.",
  },
];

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
      <div className="grid items-stretch gap-8 md:grid-cols-2">
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl shadow-soft">
          <img src={img} alt="Склад хранения продукции" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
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
          <p>Собственный склад в Боголюбово (Владимирская обл.) с контролем температуры и влажности — орехи и сухофрукты сохраняют вкус и аромат.</p>
          <p>Предлагаем ответственное хранение, комплектацию заказов и отгрузку в распределительные центры сетей и на маркетплейсы.</p>
        </div>
      </div>

      <section className="rounded-3xl border bg-card p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-foreground">Фулфилмент</h2>
        <p className="mt-3 text-foreground/85">Принимаем товар на хранение, комплектуем и упаковываем заказы, отгружаем партиями в распределительные центры торговых сетей и на маркетплейсы. Продажами занимаетесь вы — складские операции берём на себя.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold text-foreground">Часто задаваемые вопросы и ответы</h2>
        <Accordion type="multiple" className="mt-2 rounded-3xl border bg-card px-6 md:px-8">
          {FAQ.map((item, i) => (
            <AccordionItem key={item.q} value={`q-${i}`} className={i === FAQ.length - 1 ? "border-b-0" : undefined}>
              <AccordionTrigger className="text-base font-semibold text-foreground hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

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
            categories={mode === "pick" ? CATEGORIES.map((c) => c.title) : []}
            onDone={() => setMode(null)}
          />
        </DialogContent>
      </Dialog>
    </PageShell>
  );
}
