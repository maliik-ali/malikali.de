"use client";

import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Link, useT } from "@/components/site/lang";
import type { Project } from "@/content/projects";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Project covers drop onto one pile, faster and faster, then the pile opens like a hand of cards.
 * The open fan is plain CSS (--open: 1), so it also stands without JavaScript or with reduced motion.
 * Idea: shot "card-stack" from video-shotcraft, rebuilt with GSAP.
 */
export function CardFan({ list }: { list: Project[] }) {
  const t = useT();
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);
  const [active, setActive] = useState<string>();

  useGSAP(
    () => {
      if (!window.matchMedia(MOTION_OK).matches) return;
      const fan = root.current!.querySelector("[data-fan]")!;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root.current);
      const line = gsap.timeline({ paused: true });
      line.set(fan, { "--open": 0 }, 0);

      let at = 0.1;
      cards.forEach((card, i) => {
        const side = i % 2 ? 1 : -1;
        line
          .fromTo(card, { y: () => window.innerHeight * 0.8, rotation: side * 9 }, { y: 0, rotation: side * 2.4, duration: 0.7, ease: "back.out(1.2)" }, at)
          // The pile gives way a little under each card
          .fromTo(fan, { y: 0 }, { y: 6, duration: 0.09, yoyo: true, repeat: 1, ease: "sine.out", immediateRender: false }, at + 0.32);
        at += 0.34 - i * 0.07;
      });
      const open = at + 0.75;
      line
        .to(fan, { scale: 0.97, duration: 0.22, ease: "sine.inOut" }, open - 0.22)
        .to(fan, { scale: 1, duration: 0.7, ease: "power3.out" }, open)
        .to(fan, { "--open": 1, duration: 1.1, ease: "back.out(1.3)" }, open)
        .to(cards, { rotation: 0, duration: 0.8, ease: "power3.out" }, open);
      tl.current = line;

      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          line.play();
        },
        { threshold: 0.45 }
      );
      io.observe(root.current!);
      return () => io.disconnect();
    },
    { scope: root }
  );

  const name = list.find((p) => p.slug === active)?.card;
  return (
    <div ref={root} className="@container">
      <div
        data-fan
        className="relative mx-auto h-[calc(var(--w)*1.13+72px)] [--w:min(42cqw,290px)]"
        style={{ "--open": 1, "--step": `min(var(--w) * 0.84, (100cqw - var(--w) * 1.22) / ${list.length - 1})` } as React.CSSProperties}
      >
        {list.map((p, i) => {
          const k = i - (list.length - 1) / 2;
          return (
            <div
              key={p.slug}
              className="absolute left-1/2 top-8 -ml-[calc(var(--w)/2)] w-(--w) origin-[50%_150%] hover:z-10 has-focus-visible:z-10"
              style={{ transform: `translateX(calc(${k} * var(--step) * var(--open))) rotate(calc(${k * 4}deg * var(--open)))` }}
            >
              <div data-card>
                <Link
                  href={`/${p.slug}`}
                  aria-label={p.card}
                  onMouseEnter={() => setActive(p.slug)}
                  onMouseLeave={() => setActive(undefined)}
                  onFocus={() => setActive(p.slug)}
                  onBlur={() => setActive(undefined)}
                  className={cn("r-card block aspect-[584/660] overflow-hidden bg-card shadow-[0_24px_60px_rgb(0_0_0/0.45)] ring-1 ring-white/10 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-6 focus-visible:-translate-y-6")}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover} alt="" width={584} height={660} className="size-full object-cover" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-10 flex items-center justify-center gap-4 md:mt-14">
        <p aria-hidden className={cn("r-inner t-h4 px-5 py-2 text-center transition-colors", name ? "bg-primary text-ink" : "text-foreground/70")}>
          {name ?? t("Pick a Project", "Projekt auswählen")}
        </p>
        <button type="button" onClick={() => tl.current?.restart()} aria-label={t("Play again", "Noch einmal abspielen")} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-foreground/10 transition-colors hover:bg-primary hover:text-ink motion-reduce:hidden">
          <RotateCcw className="size-4" />
        </button>
      </div>
    </div>
  );
}
