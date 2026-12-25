"use client";

import { Link } from "@/components/site/lang";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ScrollDrift } from "@/components/site/motion-bits";
import { SiteImage } from "@/components/site/site-image";
import { Reveal } from "@/components/site/reveal";
import { useT } from "@/components/site/lang";
import { hoverVideos, type ProjectCard } from "@/content/projects";
import { MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Loop over the cover while `active`. Loads on the first hover, fades in once it really plays, rewinds after fading out. */
function HoverVideo({ src, active }: { src: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active && window.matchMedia(MOTION_OK).matches) {
      // Rejected when the pointer leaves before the video has loaded
      video.play().catch(() => {});
      return;
    }
    const stop = setTimeout(() => {
      video.pause();
      video.currentTime = 0;
      setPlaying(false);
    }, 350);
    return () => clearTimeout(stop);
  }, [active]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={cn("absolute inset-0 size-full object-cover transition-opacity duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)]", active && playing ? "opacity-100" : "opacity-0")}
    />
  );
}

/** Project card: on hover the lime title slides up and a lime "View" bubble follows the cursor (as on Framer). */
export function PortfolioCard({ project, className }: { project: ProjectCard; className?: string }) {
  const t = useT();
  const ref = useRef<HTMLAnchorElement>(null);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const video = hoverVideos[project.slug];
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 420, damping: 34 });
  const sy = useSpring(y, { stiffness: 420, damping: 34 });

  return (
    <Link
      ref={ref}
      href={`/${project.slug}`}
      aria-label={project.card}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={(e) => setFocus(e.currentTarget.matches(":focus-visible"))}
      onBlur={() => setFocus(false)}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      className={cn("r-card group relative block aspect-[584/660] overflow-hidden bg-card md:cursor-none", className)}
    >
      {/* A little taller than the card, so the drift never shows an edge */}
      <ScrollDrift from={-3.5} to={3.5} className="absolute inset-0 md:motion-safe:-inset-y-[4%]">
        <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
          <SiteImage
            src={project.cover}
            alt={t(`${project.card}: project screens`, `${project.card}: Screens aus dem Projekt`)}
            sizes="(min-width: 768px) min(45vw, 584px), 92vw"
            loading="lazy"
            className="absolute left-1/2 h-full w-auto min-w-full max-w-none -translate-x-1/2 object-cover"
          />
          {video && <HoverVideo src={video} active={hover || focus} />}
        </div>
      </ScrollDrift>
      <AnimatePresence>
        {hover && (
          <motion.span
            aria-hidden
            style={{ left: sx, top: sy }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="t-btn pointer-events-none absolute z-20 hidden size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-0.5 rounded-full bg-primary text-sm text-primary-foreground md:flex"
          >
            {t("View", "Ansehen")} <ArrowUpRight className="size-4" />
          </motion.span>
        )}
      </AnimatePresence>
      <span className="absolute inset-x-0 bottom-8 flex justify-center px-6 md:bottom-12">
        <span className="r-inner t-h3 w-full max-w-[412px] translate-y-[calc(100%+60px)] bg-primary px-3 py-3 text-center text-primary-foreground transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0">
          {project.card}
        </span>
      </span>
    </Link>
  );
}

/** Two staggered columns of project cards (right column starts 96px lower). */
export function PortfolioGrid({ list }: { list: ProjectCard[] }) {
  const items = list;
  const left = items.filter((_, i) => i % 2 === 0);
  const right = items.filter((_, i) => i % 2 === 1);
  return (
    <div className="grid gap-14 md:grid-cols-2">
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
