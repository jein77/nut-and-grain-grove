import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Beer, Leaf, ShieldCheck, Factory, PackageCheck, Package, Tag, Truck, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-rmk-jars.png.asset.json";
import beerHome from "@/assets/beer-snacks-home-v3.png.asset.json";
import { CATEGORIES } from "@/lib/site";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Органик Опт — орехи, семечки, крупы в прозрачных банках оптом" },
      { name: "description", content: "Любая сыпучка в банках: орехи, семечки, крупы, сахар, специи и закуски к пиву. Опт и СТМ." },
      { property: "og:title", content: "Органик Опт — фасовка в прозрачные банки" },
      { property: "og:description", content: "Орехи, семечки, крупы, специи и закуски к пиву оптом в прозрачной таре." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PERKS: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: ShieldCheck, t: "Качество", d: "Проверяем каждую партию товара" },
  { icon: Factory, t: "Производство", d: "Фасовка на собственных линиях" },
  { icon: PackageCheck, t: "Продукция", d: "9 групп: от специй до закусок" },
  { icon: Package, t: "Упаковка", d: "ПЭТ-банки 225–1550 мл с Easy-Open" },
  { icon: Tag, t: "Торговая марка", d: "Выпустим продукцию под вашей торговой маркой" },
  { icon: Truck, t: "Доставка", d: "Отгружаем по России и в регионы. Работаем с сетями" },
];

function Index() {
  return (
    <>
      <section className="bg-cream">
        <div className="container-site grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
              <Leaf className="h-3.5 w-3.5" /> Сыпучка в банках
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
              Производственная <span className="text-primary">компания</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Орехи, семечки, сухофрукты, крупы, сахар, специи и закуски к пиву. Оптом — для магазинов, сетей и маркетплейсов.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/price">Получить прайс <ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7">
                <Link to="/produkciya">Смотреть каталог</Link>
              </Button>
            </div>
          </div>
          <img src={hero.url} alt="Банки RMK Organic с чаем, грибами, курагой, солью, миндалём, орзо и курицей" width={698} height={559} className="w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </section>

      <section className="container-site grid grid-cols-2 gap-4 py-12 sm:grid-cols-3 lg:grid-cols-6">
        {PERKS.map(({ icon: I, t, d }) => (
          <div key={t} className="flex min-h-[148px] flex-col items-center justify-center rounded-2xl border bg-card p-5 text-center">
            <I className="h-6 w-6 text-primary" />
            <p className="mt-3 font-bold leading-snug">{t}</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="container-site py-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold md:text-4xl">Наша продукция</h2>
          <Link to="/produkciya" className="font-semibold text-primary">Весь каталог →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link key={c.id} to="/produkciya" className="group overflow-hidden rounded-2xl border bg-card transition hover:shadow-soft">
              <img src={c.image} alt={c.title} loading="lazy" width={816} height={816} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="p-4">
                <p className="font-display text-lg font-semibold">{c.title}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.text}</p>
              </div>
            </Link>
          ))}
          <div className="flex flex-col justify-between rounded-2xl bg-brown p-6 text-brown-foreground">
            <p className="font-display text-2xl font-semibold">Нужна своя упаковка?</p>
            <Link to="/stm" className="mt-6 font-semibold underline underline-offset-4">Узнать про СТМ →</Link>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="container-site grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <img src={beerHome.url} alt="Закуски к пиву — сырая фисташка, жареный солёный арахис и вяленая курица ломтиками в прозрачных банках RMK Organic" loading="lazy" width={1920} height={1084} className="w-full rounded-3xl object-cover shadow-soft" />
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
              <Beer className="h-3.5 w-3.5" /> Закуски к пиву
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
              Хиты продаж к пиву — <span className="text-primary">в прозрачных банках</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Солёные орехи и фисташки, ржаные сухарики, сушёная рыбка. Покупатель видит продукт сквозь прозрачную тару — такие баночки отлично берут с полки.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {CATEGORIES.find((c) => c.id === "beer")!.items.map((i) => (
                <li key={i} className="rounded-full bg-card px-3 py-1 text-sm border">{i}</li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 font-semibold text-primary">Банки разного объёма</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="rounded-full px-6">
                <Link to="/price">Запросить цены <ArrowRight /></Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-6">
                <Link to="/produkciya">Весь каталог</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <div className="rounded-3xl bg-secondary p-6 md:p-12">
          <LeadForm title="Подберём ассортимент под ваш магазин" />
        </div>
      </section>
    </>
  );
}
