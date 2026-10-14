import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, Menu, Phone, X } from "lucide-react";
import { COMPANY, NAV } from "@/lib/site";
import { SearchBox } from "./SearchBox";
import { LeadForm } from "./LeadForm";
import { Button } from "@/components/ui/button";

const LOGO_TAGLINE = "фасовка в банки";

function JarMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.5 3.5h13a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z" />
      <path d="M6.2 7.5h11.6v10a3 3 0 0 1-3 3h-5.6a3 3 0 0 1-3-3Z" />
      <path d="M6.2 11.5h11.6M6.2 16.5h11.6" />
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
            <li key={n.to}>
              <Link to={n.to} className="rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-accent hover:text-accent-foreground" activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" }}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <div className="container-site space-y-3 border-t pb-4 pt-3 md:hidden">
          <SearchBox />
          <ul className="grid gap-1">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 font-semibold hover:bg-accent" activeProps={{ className: "bg-accent text-accent-foreground" }}>{n.label}</Link>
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
    <footer className="mt-20 bg-ink text-ink-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2">
        <div className="space-y-5">
          <p className="font-display text-2xl font-semibold">Органик Опт</p>
          <p className="max-w-sm text-sm text-ink-foreground/70">Фасуем орехи, семечки, крупы, сахар, специи и закуски к пиву в прозрачные банки. Опт, СТМ, хранение.</p>
          <p className="font-semibold">Предоставляем отсрочку платежа</p>
          <div className="space-y-2 text-sm">
            {COMPANY.phones.map((p) => (
              <a key={p} href={COMPANY.phoneHref} className="flex items-center gap-2 hover:text-cream"><Phone className="h-4 w-4" /> {p}</a>
            ))}
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-cream"><Mail className="h-4 w-4" /> {COMPANY.email}</a>
            <p className="text-ink-foreground/70">Склад: {COMPANY.warehouse}</p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-foreground/70">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-cream">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="rounded-3xl bg-ink-foreground/5 p-6 md:p-8">
          <LeadForm dark title="Обратная связь" subtitle="Оставьте телефон — подберём ассортимент и пришлём условия." />
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-5 text-center text-xs text-ink-foreground/50">© {new Date().getFullYear()} Органик Опт</div>
    </footer>
  );
}

/** Inner page shell: content on the left, sticky "site search" panel on the right. */
export function PageShell({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <div className="container-site py-10 md:py-14">
      <div className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-semibold md:text-5xl">{title}</h1>
        {lead && <p className="mt-3 text-lg text-muted-foreground">{lead}</p>}
      </div>
      <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="min-w-0 space-y-14">{children}</div>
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
