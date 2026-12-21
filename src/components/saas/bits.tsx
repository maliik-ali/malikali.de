import { Link } from "@/components/site/lang";
import { ArrowUpRight, ShieldCheck, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { getT } from "@/lib/i18n-server";
import type { T } from "@/lib/i18n";

/** Lime CTA with the guarantee line under it (repeated after sections). */
export async function BuyCta({ href, label, note, className, dark }: { href: string; label: string; note?: string; className?: string; dark?: boolean }) {
  const t = await getT();
  note ??= t("On time, or your money back", "Pünktlich, oder Geld zurück");
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <Link
        href={href}
        className={cn(
          "t-btn group inline-flex h-16 items-center gap-2 px-8 transition-colors",
          dark ? "bg-ink text-white hover:bg-black" : "bg-primary text-primary-foreground hover:bg-primary-hover hover:text-primary-hover-foreground"
        )}
      >
        {label}
        <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={2} />
      </Link>
      {note && (
        <p className={cn("flex items-center gap-2 font-sans text-sm", dark ? "opacity-75" : "text-foreground/70")}>
          <ShieldCheck className="size-4" /> {note}
        </p>
      )}
    </div>
  );
}

/** Thin bar with trust numbers. */
export async function TrustBar() {
  const t = await getT();
  return (
    <div className="border-b border-foreground/10 bg-card">
      <div className="container-site flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-3 font-sans text-sm text-foreground/70">
        <span className="flex items-center gap-1 text-accent">
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}
        </span>
        <span><strong className="text-foreground">132+</strong> {t("products designed", "gestaltete Produkte")}</span>
        <span><strong className="text-foreground">{t("1M+", "1 Mio.+")}</strong> {t("users reached", "erreichte Nutzer")}</span>
        <span><strong className="text-foreground">Top Rated Plus</strong> {t("on Upwork", "auf Upwork")}</span>
      </div>
    </div>
  );
}

/** Dashed box that says what real content goes here. */
export async function Placeholder({ title, text, className }: { title: string; text: string; className?: string }) {
  const t = await getT();
  return (
    <div className={cn("grid place-items-center border border-dashed border-accent/50 bg-primary/5 p-8 text-center", className)}>
      <div>
        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">{t("Placeholder", "Platzhalter")}</p>
        <p className="mt-2 font-display text-lg font-bold text-foreground">{title}</p>
        <p className="mt-1 max-w-[420px] font-sans text-sm text-foreground/60">{text}</p>
      </div>
    </div>
  );
}

export type Review = { quote: string; name: string; role: string; product: string; placeholder?: boolean };

export function ReviewWall({ reviews }: { reviews: Review[] }) {
  return (
    <div className="columns-1 gap-5 md:columns-2 lg:columns-3">
      {reviews.map((r, i) => (
        <figure key={i} className={cn("mb-5 break-inside-avoid border p-7", r.placeholder ? "border-dashed border-foreground/20" : "border-foreground/10 bg-card")}>
          <div className="flex items-center justify-between gap-3">
            <span className="flex text-accent">{[0, 1, 2, 3, 4].map((s) => <Star key={s} className="size-4 fill-current" />)}</span>
            <span className="bg-foreground/10 px-2 py-1 font-sans text-xs text-foreground/80">{r.product}</span>
          </div>
          <blockquote lang={r.placeholder ? undefined : "en"} className={cn("mt-4 font-sans text-base leading-relaxed", r.placeholder ? "text-foreground/40" : "text-foreground/85")}>“{r.quote}”</blockquote>
          <figcaption className="mt-4 font-sans text-sm">
            <span className="font-semibold text-foreground">{r.name}</span> <span className="text-foreground/50">· {r.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export const reviews = (t: T): Review[] => [
  {
    quote: "This was the second time I hired Malik and it wasn't the last time. He is definitely my favorite UX/UI designer. I am surprised by his speed: I have no idea how someone can come up with so many good ideas in such a short amount of time.",
    name: "Andreas",
    role: t("Founder, Mathebibel", "Gründer, Mathebibel"),
    product: t("Get More Paying Customers", "Mehr zahlende Kunden gewinnen"),
  },
  {
    quote: "Malik is a great designer. I worked with him over the course of a month and a half to come up with new UI for our app. His designs are neat and well organized, and I really like his creative style.",
    name: "Jhon Fig",
    role: t("Co-Founder & CEO", "Mitgründer & CEO"),
    product: t("Ship Features Faster", "Features schneller liefern"),
  },
  ...[t("Paste a real review from Upwork or Toptal here, ideally one that mentions a result.", "Hier eine echte Bewertung von Upwork oder Toptal einfügen, am besten eine, die ein Ergebnis nennt."), t("Paste a real review here.", "Hier eine echte Bewertung einfügen."), t("Paste a real review here.", "Hier eine echte Bewertung einfügen.")].map(
    (quote) => ({ quote, name: t("Client name", "Name des Kunden"), role: t("Company", "Firma"), product: t("Product name", "Produktname"), placeholder: true })
  ),
];
