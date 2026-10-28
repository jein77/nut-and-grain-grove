import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function ChipGroup({
  items,
  hint,
  note,
  onToggle,
}: {
  items: string[];
  hint: string;
  note: string;
  onToggle: (t: string) => void;
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">{hint}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((t) => {
          const on = note.includes(t);
          return (
            <button
              key={t}
              type="button"
              onClick={() => onToggle(t)}
              aria-pressed={on}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-xs font-medium transition",
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card text-foreground hover:border-primary/50 hover:bg-primary/10",
              )}
            >
              {t}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LeadForm({
  title = "Остались вопросы?",
  subtitle = "Перезвоним в течение рабочего дня и ответим на вопросы.",
  button = "Отправить заявку",
  onDone,
  dark = false,
  withComment = false,
  categories,
  regions,
}: {
  title?: string;
  subtitle?: string;
  button?: string;
  onDone?: () => void;
  dark?: boolean;
  withComment?: boolean;
  categories?: string[];
  regions?: string[];
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [agree, setAgree] = useState(false);
  const [note, setNote] = useState("");

  function toggleTag(t: string) {
    setNote((prev) => {
      const has = prev.includes(t);
      if (has) {
        const next = prev
          .split(t)
          .join("")
          .replace(/^[,\s]+|[,\s]+$/g, "")
          .replace(/,\s*,+/g, ", ")
          .replace(/\s{2,}/g, " ");
        return next;
      }
      const base = prev.replace(/[,\s]+$/, "");
      return base ? `${base}, ${t}` : t;
    });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, "").length < 10) {
      toast.error("Укажите имя и телефон");
      return;
    }
    if (!agree) {
      toast.error("Подтвердите согласие на обработку данных");
      return;
    }
    toast.success("Спасибо! Мы скоро свяжемся с вами.");
    setName(""); setPhone(""); setAgree(false); setNote("");
    onDone?.();
  }

  const field = cn(
    "h-12 w-full rounded-xl border px-4 text-sm outline-none transition focus:border-primary",
    dark ? "border-ink-foreground/20 bg-ink-foreground/10 text-ink-foreground placeholder:text-ink-foreground/50" : "border-input bg-card",
  );

  const area = cn(
    "min-h-[88px] w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-primary",
    dark ? "border-ink-foreground/20 bg-ink-foreground/10 text-ink-foreground placeholder:text-ink-foreground/50" : "border-input bg-card",
  );

  return (
    <form onSubmit={submit} className="space-y-4">
      {title && <h3 className="text-2xl font-semibold">{title}</h3>}
      {subtitle && <p className={cn("text-sm", dark ? "text-ink-foreground/70" : "text-muted-foreground")}>{subtitle}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <input className={field} placeholder="Ваше имя" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} aria-label="Имя" />
        <input className={field} placeholder="+7 (___) ___-__-__" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} aria-label="Телефон" />
      </div>
      {regions && regions.length > 0 && (
        <ChipGroup
          items={regions}
          hint="Выберите ваш федеральный округ — нажатие перенесёт его в комментарий."
          note={note}
          onToggle={toggleTag}
        />
      )}
      {categories && categories.length > 0 && (
        <ChipGroup
          items={categories}
          hint="Выберите категории товаров из предложенных — нажатие перенесёт их в комментарий."
          note={note}
          onToggle={toggleTag}
        />
      )}
      {withComment && (
        <textarea className={area} placeholder="Комментарии" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} aria-label="Комментарии" />
      )}
      <label className={cn("flex items-start gap-2 text-xs", dark ? "text-ink-foreground/70" : "text-muted-foreground")}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 accent-primary" />
        Я согласен на обработку и передачу персональных данных
      </label>
      <Button type="submit" size="lg" className="w-full rounded-xl sm:w-auto">{button}</Button>
    </form>
  );
}
