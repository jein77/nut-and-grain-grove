import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { searchSite } from "@/lib/site";

export function SearchBox({ placeholder = "Поиск по сайту", onSelect }: { placeholder?: string; onSelect?: () => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const results = searchSite(q);
  return (
    <div className="relative w-full">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder={placeholder}
        aria-label="Поиск по сайту"
        className="h-11 w-full rounded-full border border-input bg-cream/60 pl-11 pr-4 text-sm outline-none transition focus:border-primary focus:bg-card"
      />
      {open && q.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border bg-popover shadow-soft">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-muted-foreground">Ничего не найдено</p>
          ) : (
            results.map((r, i) => (
              <Link key={i} to={r.to} {...(r.hash ? { hash: r.hash, hashScrollIntoView: false } : {})} onClick={() => {
                setQ("");
                setOpen(false);
                onSelect?.();
                if (r.hash) window.dispatchEvent(new CustomEvent("catalog-product-selected", { detail: r.hash }));
              }} className="block px-4 py-2.5 hover:bg-accent">
                <span className="block text-sm font-semibold">{r.title}</span>
                <span className="block truncate text-xs text-muted-foreground">{r.hint}</span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
