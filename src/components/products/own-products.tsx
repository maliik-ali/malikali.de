import { ArrowUpRight } from "lucide-react";
import { LimeButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { products } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";

type Product = ReturnType<typeof products>[number];

function Screenshot({ p, alt }: { p: Product; alt: string }) {
  const dark = p.theme === "dark";
  return (
    <div
      className={cn(
        "rounded-[18px] p-4 sm:p-[22px]",
        dark
          ? "bg-[linear-gradient(135deg,#211142_0%,#5425a0_52%,#172347_100%)]"
          : "bg-[linear-gradient(135deg,#f2f3f5_0%,#e8ecf2_72%,#dae6f5_100%)]"
      )}
    >
      <div className={cn("overflow-hidden rounded-[14px] shadow-2xl transition-transform duration-700 group-hover:-translate-y-1", dark ? "bg-[#11111b]" : "bg-white")}>
        <div className="flex h-10 items-center justify-between px-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-[7px] rounded-full bg-[#ff6259]" />
            <span className="size-[7px] rounded-full bg-[#ffbd44]" />
            <span className="size-[7px] rounded-full bg-[#28c840]" />
          </span>
          <span className={cn("rounded-md bg-[#737b91]/12 px-9 py-1 font-sans text-[10px] font-medium", dark ? "text-[#cbd0df]" : "text-[#526071]")}>{p.domain}</span>
          <span className="w-[27px]" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.screenshot} alt={alt} loading="lazy" className="aspect-[612/317] w-full object-cover object-top" />
      </div>
    </div>
  );
}

/** Wide cards for Ali's own products (Deutli, WerkUI), used on the Work page and /products. */
export async function OwnProducts({ className }: { className?: string }) {
  const t = await getT();
  return (
    <div className={cn("space-y-7", className)}>
      {products(t).map((p, i) => (
        <Reveal key={p.name}>
          <article className={cn("group grid items-center gap-6 rounded-[18px] bg-card p-4 md:p-4 lg:grid-cols-[56%_1fr] lg:gap-6", i % 2 === 1 && "lg:grid-cols-[1fr_56%]")}>
            <div className={cn(i % 2 === 1 && "lg:order-2")}>
              <Screenshot p={p} alt={t(`${p.name} website screenshot`, `Screenshot der Website von ${p.name}`)} />
            </div>
            <div className="px-3 pb-6 lg:px-7 lg:py-8">
              <h3 className="t-h3 flex items-center gap-3 text-foreground">
                {p.name}
                <span aria-hidden className="grid size-9 place-items-center rounded-full bg-foreground/[0.08] transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="size-4.5" strokeWidth={2} />
                </span>
              </h3>
              <p className="mt-4 font-sans text-base font-medium text-foreground">{p.subtitle}</p>
              <div className="mt-4 space-y-4 font-sans text-lg leading-[1.75] text-muted-foreground">
                {p.body.map((b) => <p key={b}>{b}</p>)}
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1.5 font-sans text-[13px] font-medium text-muted-foreground">{tag}</li>
                ))}
              </ul>
              <LimeButton href={p.href} arrow={false} className="mt-5 normal-case">{p.cta}</LimeButton>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
