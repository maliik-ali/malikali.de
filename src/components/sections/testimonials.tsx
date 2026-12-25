import { SiteImage } from "@/components/site/site-image";
import { Star } from "lucide-react";
import { QuoteMark } from "@/components/site/icons";
import { Reveal } from "@/components/site/reveal";
import { SectionTag } from "@/components/site/section-tag";
import { featuredTestimonial, testimonials } from "@/content/site";
import { getT } from "@/lib/i18n-server";
import { cn } from "@/lib/utils";

/** Single big testimonial with the client photo (home + projects). */
export async function FeaturedTestimonial({ className, tag }: { className?: string; tag?: string }) {
  const tx = await getT();
  const t = featuredTestimonial(tx);
  return (
    <section className={cn("relative overflow-hidden bg-muted/20 py-24 md:py-40", className)}>
      <div aria-hidden className="glow -right-[96px] top-[146px] size-[192px]" />
      <div className="container-site">
        <Reveal>
          <SectionTag>{tag ?? tx("Testimonials", "Kundenstimmen")}</SectionTag>
          <h2 className="t-h2 mt-4 text-foreground">{tx("What My Clients Say", "Was meine Kunden sagen")}</h2>
        </Reveal>
        <div className="mt-12 grid items-start gap-10 md:mt-20 lg:grid-cols-[1fr_318px] lg:gap-12">
          <Reveal>
            <figure>
              <QuoteMark className="h-[94px] w-[131px]" />
              <blockquote lang="en" className="t-h3 mt-10 text-muted-foreground">{t.quote}</blockquote>
              <figcaption className="mt-12">
                <p className="t-h4 text-foreground">{t.name}</p>
                <p className="mt-1 font-sans text-base uppercase text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.1} className="hidden place-items-center lg:grid lg:size-[318px]">
            <SiteImage
              src={t.image}
              sizes="201px"
              alt={`${t.name}, ${t.role}`}
              loading="lazy"
              className="r-card size-[201px] rotate-[8deg] border-[6px] border-foreground object-cover shadow-2xl transition-transform duration-500 hover:rotate-0"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Scrolling testimonial ticker (about page). */
export async function TestimonialTicker() {
  const t = await getT();
  const row = (
    <div className="flex shrink-0 gap-20 pr-20">
      {testimonials(t).map((q, i) => (
        <figure key={i} className="w-[min(808px,85vw)] shrink-0 text-center">
          <QuoteMark className="mx-auto h-[99px] w-[129px]" />
          <p className="mt-8 flex items-center justify-center gap-1 text-primary" aria-label={t(`Rated ${q.rating} out of 5`, `Bewertet mit ${q.rating} von 5`)}>
            {Array.from({ length: q.rating }, (_, s) => (
              <Star key={s} aria-hidden className="size-5 fill-current" />
            ))}
          </p>
          <blockquote lang="en" className="t-h4 mt-6 text-muted-foreground">{q.quote}</blockquote>
          <figcaption className="mt-8 flex items-center justify-center gap-4 text-left">
            <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-display text-base font-semibold text-primary-foreground">
              {q.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </span>
            <span>
              <span className="t-h4 block text-foreground">{q.name}</span>
              <span className="block font-sans text-base text-muted-foreground">{q.role}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
  return (
    <section className="overflow-hidden bg-background py-24 md:py-40">
      <div className="container-site">
        <Reveal>
          <SectionTag>{t("Testimonial", "Kundenstimmen")}</SectionTag>
          <h2 className="t-h2 mt-4 text-foreground">{t("What My Clients Say", "Was meine Kunden sagen")}</h2>
        </Reveal>
      </div>
      <div className="mt-16 [mask-image:linear-gradient(to_right,transparent,#000_20%,#000_80%,transparent)]">
        <div className="flex w-max animate-[marquee_160s_linear_infinite] hover:[animation-play-state:paused]">
          {row}
          <div aria-hidden className="flex">{row}</div>
        </div>
      </div>
    </section>
  );
}
