import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Review = { name: string; role: string; quote: string };

/** The part of each review that stands out. Must match the quote in testimonials.json word for word. */
const highlights: Record<string, string> = {
  "Andreas Schneider": "He is definitely my favorite UX/UI designer",
  "Andrew Bennet": "He identified critical conversion friction points that we hadn't noticed",
  "Alexander Mueller": "He was able what 5 designers could not do",
  "Ismail Metaich": "what I liked most working with Malik was his perfectionism",
  "John Figueiredo": "He always wants to learn and improve",
  "Daniel Pantuso": "His designs are neat and well organized",
  "Torsten Daerr": "excellent UI designer",
};

export const Stars = ({ label, className }: { label: string; className?: string }) => (
  <span role="img" aria-label={label} className={cn("flex gap-1 text-primary", className)}>
    {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="size-[18px] fill-current" strokeWidth={0} />)}
  </span>
);

function Card({ review, rating }: { review: Review; rating: string }) {
  const key = highlights[review.name];
  const at = key ? review.quote.indexOf(key) : -1;
  return (
    <figure className="r-card bg-[#161616] p-7 inset-ring inset-ring-white/10">
      <Stars label={rating} />
      <blockquote lang="en" className="mt-4 text-pretty font-sans text-base leading-relaxed text-foreground/65">
        “{at < 0 ? review.quote : <>{review.quote.slice(0, at)}<strong className="font-semibold text-foreground">{key}</strong>{review.quote.slice(at + key.length)}</>}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3.5 font-sans leading-snug">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground">
          {review.name.split(" ").map((w) => w[0]).join("")}
        </span>
        <span>
          <span className="block font-semibold text-foreground">{review.name}</span>
          <span className="block text-sm text-foreground/65">{review.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Reviews in columns that drift up and down in turns and stop on hover: one column on phones, two on tablets, three on desktop.
 * Decorative copies only, so the parent also gives screen readers a plain list. With reduced motion the columns stand still, uncropped.
 */
export function ReviewColumns({ reviews, rating }: { reviews: Review[]; rating: string }) {
  const layouts = [
    { count: 1, className: "grid md:hidden" },
    { count: 2, className: "hidden grid-cols-2 md:grid lg:hidden" },
    { count: 3, className: "hidden grid-cols-3 lg:grid" },
  ];
  return (
    <div aria-hidden>
      {layouts.map(({ count, className }) => (
        <div
          key={count}
          className={cn(
            "h-[600px] gap-4 overflow-hidden [mask-image:linear-gradient(transparent,#000_16%,#000_84%,transparent)] motion-reduce:h-auto motion-reduce:[mask-image:none]",
            className
          )}
        >
          {Array.from({ length: count }, (_, c) => {
            const column = reviews.filter((_, i) => i % count === c);
            return (
              <div
                key={c}
                className="h-max animate-marquee-y hover:[animation-play-state:paused] motion-reduce:animate-none"
                style={{ animationDuration: `${column.length * 16 + c * 5}s`, animationDirection: c % 2 ? "reverse" : undefined }}
              >
                {[0, 1].map((copy) => (
                  <div key={copy} className={cn("grid gap-4 pb-4", copy && "motion-reduce:hidden")}>
                    {column.map((r) => <Card key={r.name} review={r} rating={rating} />)}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
