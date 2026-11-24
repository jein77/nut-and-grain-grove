import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { CATEGORIES, COMPANY, NAV } from "@/lib/site";
import { SearchBox } from "./SearchBox";
import { LeadForm } from "./LeadForm";
import { Button } from "@/components/ui/button";

const LOGO_TAGLINE = "фасовка в банках";

function JarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.4" y="3.8" width="19.2" height="4" rx="1.3" />
      <path d="M3.6 7.8h16.8v8.6a3.2 3.2 0 0 1-3.2 3.2H6.8a3.2 3.2 0 0 1-3.2-3.2Z" />
      <rect x="7" y="11" width="10" height="5.4" rx="1.2" />
    </svg>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <JarMark className="h-6 w-6" />
      </span>
      <span className="inline-block">
        <span className="block font-display text-xl font-semibold leading-none">Органик Опт</span>
        <span className="block pt-[3px] text-[11px] font-semibold uppercase leading-none text-muted-foreground">
          <span className="sr-only">{LOGO_TAGLINE}</span>
          <span aria-hidden="true" className="flex justify-between whitespace-pre">
            {LOGO_TAGLINE.split("").map((ch, i) => (
              <span key={i} className={ch === " " ? "-mx-[1.5px] flex-none" : "flex-none"}>
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </span>
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container-site flex items-center gap-4 py-3 md:gap-8">
        <Logo />
        <div className="hidden flex-1 md:block"><div className="mx-auto max-w-md"><SearchBox /></div></div>
        <a href={COMPANY.phoneHref} className="ml-auto hidden items-center gap-2 font-semibold md:ml-0 md:flex">
          <Phone className="h-4 w-4 text-primary" /> {COMPANY.phones[0]}
        </a>
        <a href={COMPANY.phoneHref} aria-label="Позвонить" className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground md:hidden">
          <Phone className="h-4 w-4" />
        </a>
        <Button variant="outline" size="icon" onClick={() => setOpen(!open)} aria-label="Меню" className="md:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>
      <nav className="hidden border-t md:block">
        <ul className="container-site flex justify-center gap-1 py-2">
          {NAV.map((n) => (
            <li key={n.to} className={n.to === "/produkciya" ? "group relative" : undefined}>
              <Link
                to={n.to}
                className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" }}
              >
                {n.label}
                {n.to === "/produkciya" && <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 transition group-hover:rotate-180" />}
              </Link>
              {n.to === "/produkciya" && (
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-1 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="w-60 rounded-2xl border bg-card p-2 shadow-soft">
                    {CATEGORIES.map((c) => (
                      <li key={c.id}>
                        <Link to="/produkciya" hash={c.id} className="block rounded-xl px-3 py-2 text-sm font-semibold hover:bg-accent">
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <div className="container-site space-y-3 border-t pb-4 pt-3 md:hidden">
          <SearchBox onSelect={() => setOpen(false)} />
          <ul className="grid gap-1">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 font-semibold hover:bg-accent" activeProps={{ className: "bg-accent text-accent-foreground" }}>{n.label}</Link>
                {n.to === "/produkciya" && (
                  <ul className="ml-3 mt-1 grid gap-0.5 border-l pl-2">
                    {CATEGORIES.map((c) => (
                      <li key={c.id}>
                        <Link to="/produkciya" hash={c.id} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent">
                          {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer-pattern mt-10 bg-ink text-ink-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2">
        <div className="space-y-5">
          <p className="font-display text-2xl font-semibold">Органик Опт</p>
          <p className="max-w-sm text-sm text-ink-foreground/70">Упаковка любых сыпучих пищевых продуктов. СТМ. Сырьё оптом. Фулфилмент.</p>
          <div className="space-y-2 text-sm">
            {COMPANY.phones.map((p) => (
              <a key={p} href={COMPANY.phoneHref} className="flex items-center gap-2 hover:text-cream"><Phone className="h-4 w-4" /> {p}</a>
            ))}
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-cream"><Mail className="h-4 w-4" /> {COMPANY.email}</a>
            <p className="text-ink-foreground/70">Офис продаж ЦФО: {COMPANY.office}</p>
            <p className="text-ink-foreground/70">Склад: {COMPANY.warehouse}</p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-foreground/70">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-cream">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="rounded-3xl border border-ink-foreground/10 bg-ink p-6 md:p-8">
          <LeadForm dark title="Обратная связь" subtitle="Оставьте телефон — подберём ассортимент и пришлём условия." />
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-5 text-center text-xs text-ink-foreground/50">
        © {new Date().getFullYear()} {COMPANY.name} · {COMPANY.legalName} · ИНН {COMPANY.inn} · ОГРН {COMPANY.ogrn}
        <span className="mx-2">·</span>
        <Link to="/politika-konfidensialnosti" className="underline-offset-4 hover:text-cream hover:underline">
          Политика конфиденциальности
        </Link>
      </div>
    </footer>
  );
}

/** Inner page shell: content on the left, sticky "site search" panel on the right. */
export function PageShell({ title, lead, children }: { title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <div className="container-site pb-6 pt-10 md:pb-8 md:pt-14">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold md:text-5xl">{title}</h1>
        {lead && <div className="mt-3 text-lg text-muted-foreground [&>p+p]:mt-2">{lead}</div>}
      </div>
      <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0 space-y-10">{children}</div>
        <aside className="order-first lg:order-none">
          <div className="space-y-3 rounded-2xl border bg-cream/50 p-5 lg:sticky lg:top-36">
            <p className="font-display text-lg font-semibold">Поиск по сайту</p>
            <SearchBox placeholder="Например, миндаль" />
            <a href={COMPANY.phoneHref} className="block pt-2 text-sm font-semibold text-primary">{COMPANY.phones[0]}</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
