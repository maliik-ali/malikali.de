import type { Metadata } from "next";
import { LimeButton } from "@/components/site/buttons";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { products } from "@/content/site";
import { cn } from "@/lib/utils";
import { getT, pageMeta } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta("/products", {
    title: t("Products", "Produkte"),
    description: t("Tools Malik Ali designed and launched for learners and builders: Deutli and WerkUI.", "Tools, die Malik Ali für Lernende und Entwickler gestaltet und gelauncht hat: Deutli und WerkUI."),
  });
}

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

export default async function ProductsPage() {
  const t = await getT();
  return (
    <section className="py-20 md:pt-[150px] md:pb-[150px]">
      <div className="container-site">
        <Reveal>
          <SectionTag>{t("PRODUCTS", "PRODUKTE")}</SectionTag>
          <h1 className="t-h2 mt-4 text-foreground">{t("Products I’ve built", "Meine eigenen Produkte")}</h1>
          <p className="mt-4 font-sans text-lg text-muted-foreground">{t("Tools I designed and launched for learners and builders.", "Tools, die ich für Lernende und Entwickler gestaltet und gelauncht habe.")}</p>
        </Reveal>
        <div className="mt-14 space-y-7">
          {products(t).map((p, i) => (
            <Reveal key={p.name}>
              <article className={cn("group grid items-center gap-6 rounded-[18px] bg-card p-4 md:p-4 lg:grid-cols-[656px_1fr] lg:gap-6", i % 2 === 1 && "lg:grid-cols-[1fr_656px]")}>
                <div className={cn(i % 2 === 1 && "lg:order-2")}>
                  <Screenshot p={p} alt={t(`${p.name} website screenshot`, `Screenshot der Website von ${p.name}`)} />
                </div>
                <div className="px-3 pb-6 lg:px-7 lg:py-8">
                  <h2 className="t-h3 text-foreground">{p.name}</h2>
                  <p className="mt-4 font-sans text-base font-medium text-foreground">{p.subtitle}</p>
                  <div className="mt-4 space-y-4 font-sans text-lg leading-[1.75] text-muted-foreground">
                    {p.body.map((b) => <p key={b}>{b}</p>)}
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1.5 font-sans text-[13px] font-medium text-muted-foreground">{t}</li>
                    ))}
                  </ul>
                  <LimeButton href={p.href} arrow={false} className="mt-5 normal-case">{p.cta}</LimeButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
