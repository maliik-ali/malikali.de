import { SiteImage } from "@/components/site/site-image";
import { Star } from "lucide-react";
import { NumberTicker } from "@/components/site/number-ticker";
import { Reveal } from "@/components/site/reveal";
import { featuredTestimonial, testimonials } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";
import { ReviewColumns, Stars } from "./review-columns";
import { Head, Sheet } from "./sheet";

/**
 * The numbers, then what clients say. Every figure comes from the site's own case studies or stats.
 * The reviews are real, from testimonials.json; the big one is two sentences of Andreas's, with his photo, all others drift in columns below it.
 */
type Lead = { name: string; title: string; text: string; photo?: boolean };
const andreas: Lead = {
  name: "Andreas Schneider",
  title: "I have no idea how someone can come up with so many good ideas in such a short amount of time.",
  text: "This was the second time I hired Malik and it wasn’t the last time.",
  photo: true,
};

/** `lead`: the review shown big. Its words must match testimonials.json. */
export async function Proof({ lead: big = andreas }: { lead?: Lead }) {
  const t = await getT();
  const stats = [
    { value: "10+", text: t("Years designing SaaS and AI platforms", "Jahre Design für SaaS- und KI-Plattformen") },
    { value: "132+", text: t("Projects delivered", "Abgeschlossene Projekte") },
    { value: "1M+", text: t("Users reached by products I’ve designed", "Nutzer von Produkten, die ich gestaltet habe") },
    { value: t("5.0", "5,0"), star: true, text: t("Client rating", "Kundenbewertung") },
  ];
  const reviews = testimonials(t);
  const lead = reviews.find((r) => r.name === big.name);
  // Long and short reviews take turns, so the columns end up about the same height.
  const order = [big === andreas ? "Andrew Bennet" : "Andreas Schneider", "Ismail Metaich", "Daniel Pantuso", "Torsten Daerr", "John Figueiredo", "Alexander Mueller"];
  const more = reviews
    .filter((r) => r !== lead)
    .map((r) => ({ ...r, role: r.role.replace("🚀 ", "") }))
    .sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));
  const rating = t("5 out of 5 stars", "5 von 5 Sternen");
  return (
    <Sheet tone="dark">
      <div className="container-site">
        <Head label={t("Proof", "Nachweis")} title={t("Real products.", "Echte Produkte.")} tone={t("Measurable results.", "Messbare Ergebnisse.")} />
        <Reveal>
          <dl className="grid grid-cols-2 border-t border-foreground/15 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.text} className="flex flex-col-reverse justify-end pr-4 pt-8">
                <dt className="mt-4 max-w-[230px] font-sans text-base leading-relaxed text-foreground/70">{s.text}</dt>
                <dd className="t-h1 font-medium! flex items-start whitespace-nowrap">
                  <NumberTicker value={s.value} delay={0.12 * i} shadow />
                  {s.star && <Star aria-hidden className="ml-2 mt-[0.12em] size-[0.4em] fill-primary text-primary" strokeWidth={0} />}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <figure className={cn("mt-24 grid items-center gap-12 md:mt-36 md:gap-14 lg:gap-20", big.photo ? "md:grid-cols-[1fr_auto]" : "mx-auto max-w-[1080px]")}>
            <div>
              <span aria-hidden className="block h-[60px] font-display text-[130px] font-medium leading-none text-primary md:h-[76px] md:text-[160px]">“</span>
              <blockquote lang="en">
                <p className="t-h2 text-balance">{big.title}</p>
                <p className="t-lead mt-6 text-pretty text-foreground/70">{big.text}</p>
              </blockquote>
              <figcaption className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 font-sans text-foreground/70">
                <Stars label={rating} />
                <span><span className="font-semibold text-foreground">{lead?.name}</span>, {lead?.role}</span>
              </figcaption>
            </div>
            {big.photo && <SiteImage src={featuredTestimonial(t).image} alt={big.name} sizes="250px" loading="lazy" className="r-card order-first ml-2 size-[170px] rotate-[6deg] border-[6px] border-white object-cover shadow-2xl md:order-none md:ml-0 md:mr-6 md:size-[200px] lg:size-[250px]" />}
          </figure>
        </Reveal>

        <ul className="sr-only">{more.map((r) => <li key={r.name} lang="en">{r.quote} {r.name}, {r.role}</li>)}</ul>
        <Reveal className="mt-14 md:mt-20">
          <ReviewColumns reviews={more} rating={rating} />
        </Reveal>
      </div>
    </Sheet>
  );
}
