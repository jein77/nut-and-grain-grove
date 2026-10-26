import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { COMPANY } from "@/lib/site";
import { PageShell } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/politika-konfidensialnosti")({
  head: () => ({
    meta: [
      { title: "Политика конфиденциальности — Органик Опт" },
      {
        name: "description",
        content:
          "Как ООО «РусМитКонсерв» собирает, использует и защищает персональные данные посетителей сайта и клиентов.",
      },
      { property: "og:title", content: "Политика конфиденциальности — Органик Опт" },
      {
        property: "og:description",
        content: "Обработка персональных данных на сайте «Органик Опт».",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Section({ t, children }: { t: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border bg-card p-6 md:p-8">
      <h2 className="text-xl font-extrabold md:text-2xl">{t}</h2>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/85 [&>p+p]:mt-2">{children}</div>
    </section>
  );
}

function Page() {
  return (
    <PageShell
      title="Политика конфиденциальности"
      lead="Настоящая политика описывает, какие персональные данные собирает и как обрабатывает оператор сайта «Органик Опт»."
    >
      <Section t="1. Оператор персональных данных">
        <p>
          {COMPANY.legalName}, ИНН {COMPANY.inn}, ОГРН {COMPANY.ogrn}. Адрес: {COMPANY.legalAddress}.
        </p>
        <p>
          Вопросы по обработке персональных данных:{" "}
          <a href={`mailto:${COMPANY.email}`} className="font-bold text-primary hover:underline">
            {COMPANY.email}
          </a>
          .
        </p>
      </Section>
      <Section t="2. Какие данные мы собираем">
        <p>
          Имя, номер телефона и адрес электронной почты, которые вы указываете в формах заявки на сайте, а также
          данные о посещении сайта (cookie, IP-адрес, тип браузера и устройства) — в объёме, который настраивается в
          браузере.
        </p>
      </Section>
      <Section t="3. Зачем мы обрабатываем данные">
        <p>
          Чтобы связаться с вами по заявке, подобрать ассортимент и условия, направить прайс-лист и коммерческое
          предложение, оформить заказ и отгрузку, а также отвечать на ваши обращения.
        </p>
      </Section>
      <Section t="4. Правовые основания">
        <p>
          Обработка выполняется на основании вашего согласия на обработку персональных данных, которое вы подтверждаете
          отметкой в форме заявки, а также на основании Федерального закона № 152-ФЗ «О персональных данных».
        </p>
      </Section>
      <Section t="5. Передача данных третьим лицам">
        <p>
          Мы не продаём и не передаём ваши данные третьим лицам. Доступ к ним возможен только уполномоченным
          государственным органам по установленному закону, а также подрядчикам, которые помогают нам связаться с
          вами или доставить заказ, — в объёме, необходимом для такой работы.
        </p>
      </Section>
      <Section t="6. Сроки хранения и отзыв согласия">
        <p>
          Данные храним не дольше, чем нужно для целей обработки, либо до отзыва согласия. Отозвать согласие можно
          письмом на{" "}
          <a href={`mailto:${COMPANY.email}`} className="font-bold text-primary hover:underline">
            {COMPANY.email}
          </a>{" "}
          с темой «Отзыв согласия на обработку персональных данных» — после этого мы прекращаем обработку и удаляем
          данные, если их хранение не требуется по закону.
        </p>
      </Section>
      <Section t="7. Защита данных">
        <p>
          Данные защищаем организационно и технически: ограничиваем доступ сотрудников, используем защищённые каналы
          передачи и храним сведения на контролируемых серверах.
        </p>
      </Section>
      <Section t="8. Ваши права">
        <p>
          Вы можете запросить информацию об обработке ваших данных, уточнить или удалить их, а также отозвать согласие.
          Достаточно написать нам на{" "}
          <a href={`mailto:${COMPANY.email}`} className="font-bold text-primary hover:underline">
            {COMPANY.email}
          </a>
          .
        </p>
      </Section>
      <Section t="9. Изменения политики">
        <p>
          Мы можем обновлять настоящую политику. Актуальная редакция всегда доступна на этой странице.
        </p>
      </Section>
      <p className="text-sm text-muted-foreground">
        Вернуться в раздел{" "}
        <Link to="/kontakty" className="font-bold text-primary hover:underline">
          «Контакты»
        </Link>
        .
      </p>
    </PageShell>
  );
}
