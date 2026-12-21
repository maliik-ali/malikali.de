import { Link } from "@/components/site/lang";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { offers } from "@/content/offers";
import { cn } from "@/lib/utils";
import { getT } from "@/lib/i18n-server";

/** Three productized services shown like product cards. */
export async function ProductCards({ className }: { className?: string }) {
  const t = await getT();
  return (
    <section
      id="products"
      className={cn("relative overflow-hidden py-24 md:py-40", className)}
    >
      <div aria-hidden className="glow -right-[75px] top-1/3 size-[150px]" />
      <div className="container-site">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionTag>{t("For SaaS founders", "Für SaaS-Gründer")}</SectionTag>
            <h2 className="t-h2 mt-4 max-w-[900px] text-foreground">
              {t("Pick the result you want. Fixed price. No sales calls.", "Wählen Sie Ihr Ergebnis. Festpreis. Keine Verkaufsgespräche.")}
            </h2>
          </div>
          <p className="t-body max-w-[380px]">
            {t("Pick a result. Pay online. Get it in days, not months.", "Ergebnis wählen. Online bezahlen. In Tagen statt Monaten geliefert.")}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:mt-20 lg:grid-cols-3 lg:grid-rows-[repeat(4,auto)] lg:gap-y-0">
          {offers(t).map((o, i) => (
            <Reveal
              key={o.slug}
              delay={0.08 * i}
              className="h-full lg:row-span-4 lg:grid lg:grid-rows-subgrid"
            >
              <article
                className={cn(
                  "flex h-full flex-col border p-8 md:p-10 lg:row-span-4 lg:grid lg:grid-rows-subgrid",
                  o.highlight
                    ? "border-accent bg-primary text-primary-foreground"
                    : "border-foreground/10 bg-card text-foreground",
                )}
              >
                <div>
                  <div className="flex min-h-7 items-center justify-between">
                    <span
                      className={cn(
                        "font-display text-sm font-semibold uppercase tracking-[0.2em]",
                        o.highlight ? "opacity-70" : "text-accent",
                      )}
                    >
                      {o.label}
                    </span>
                    {o.badge && (
                      <span
                        className={cn(
                          "px-3 py-1 font-display text-xs font-semibold uppercase tracking-[0.15em]",
                          o.highlight
                            ? "bg-ink text-primary"
                            : "bg-primary text-primary-foreground",
                        )}
                      >
                        {o.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="t-h3 mt-6">{o.name}</h3>
                  <p
                    className={cn(
                      "mt-1 font-sans text-sm font-semibold uppercase tracking-[0.08em]",
                      o.highlight ? "opacity-70" : "text-foreground/50",
                    )}
                  >
                    {o.what}
                  </p>
                  <p
                    className={cn(
                      "mt-4 font-sans text-lg leading-snug",
                      o.highlight ? "" : "text-foreground/80",
                    )}
                  >
                    {o.outcome}
                  </p>
                </div>
                <div
                  className={cn(
                    "mt-8 border-t pt-6",
                    o.highlight ? "border-black/15" : "border-foreground/10",
                  )}
                >
                  <p className="font-display text-[44px] font-bold leading-none">
                    {o.price}
                  </p>
                  {o.time && (
                    <p
                      className={cn(
                        "mt-2 font-sans text-sm",
                        o.highlight ? "opacity-70" : "text-foreground/60",
                      )}
                    >
                      {o.time}
                    </p>
                  )}
                  {o.save && (
                    <p className={cn("mt-3 inline-block px-3 py-1 font-sans text-sm font-semibold", o.highlight ? "bg-ink text-primary" : "bg-background text-accent light:bg-primary/25")}>
                      {o.save}
                    </p>
                  )}
                </div>
                <div className="mt-8 flex-1">
                  {o.listTitle && (
                    <p
                      className={cn(
                        "mb-3 font-display text-base font-semibold",
                        o.highlight ? "" : "text-foreground",
                      )}
                    >
                      {o.listTitle}
                    </p>
                  )}
                  <ul className="space-y-3">
                    {o.bullets.map((b, bi) => (
                      <li
                        key={b}
                        className={cn(
                          "flex gap-3 font-sans text-base",
                          o.highlight ? "" : "text-foreground/85",
                        )}
                      >
                        <Check
                          className={cn(
                            "mt-1 size-4 shrink-0",
                            o.highlight ? "" : "text-accent",
                          )}
                          strokeWidth={3}
                        />
                        <span className="flex-1">{b}</span>
                        {o.bulletPrices && (
                          <span className="shrink-0 font-display font-semibold">
                            {o.bulletPrices[bi]}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={o.href}
                  className={cn(
                    "t-btn group mt-10 inline-flex h-14 items-center justify-center gap-1 px-6 transition-colors",
                    o.highlight
                      ? "bg-ink text-white hover:bg-black"
                      : "border border-foreground/20 text-foreground hover:border-accent hover:text-accent",
                  )}
                >
                  {o.cta}
                  <ArrowUpRight
                    className="size-5 transition-transform duration-300 group-hover:rotate-45"
                    strokeWidth={2}
                  />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
