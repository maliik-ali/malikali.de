import Link from "next/link";
import { Reveal } from "@/components/site/reveal";
import { projects, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

export function PortfolioCard({ project, className }: { project: Project; className?: string }) {
  return (
    <Link
      href={`/${project.slug}`}
      className={cn("group relative block aspect-[584/660] overflow-hidden bg-card", className)}
      aria-label={project.card}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${project.cover}?scale-down-to=1024`}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
      />
      <span aria-hidden className="absolute inset-0 bg-background/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:none)]:opacity-40" />
      <span className="absolute inset-x-0 bottom-8 flex justify-center px-6 md:bottom-12">
        <span className="t-h3 w-full max-w-[412px] translate-y-[calc(100%+60px)] bg-primary px-3 py-3 text-center text-primary-foreground transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0">
          {project.card}
        </span>
      </span>
    </Link>
  );
}

/** Two staggered columns of project cards (right column starts 96px lower). */
export function PortfolioGrid({ slugs }: { slugs?: string[] }) {
  const list = slugs ? slugs.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean) : projects;
  const left = list.filter((_, i) => i % 2 === 0);
  const right = list.filter((_, i) => i % 2 === 1);
  return (
    <div className="grid gap-14 md:grid-cols-2 md:gap-14">
      <div className="flex flex-col gap-14">
        {left.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <PortfolioCard project={p} />
          </Reveal>
        ))}
      </div>
      <div className="flex flex-col gap-14 md:pt-24">
        {right.map((p, i) => (
          <Reveal key={p.slug} delay={0.1 + i * 0.05}>
            <PortfolioCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
