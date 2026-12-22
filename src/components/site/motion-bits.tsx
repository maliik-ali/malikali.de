"use client";

import { useRef } from "react";
import { gsap, MOTION_DESKTOP, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Props = { children: React.ReactNode; className?: string };

/** Moves its content slightly against the scroll (desktop only). `from`/`to` are percent of its own height. */
export function ScrollDrift({ children, className, from, to, start = "top bottom", end = "bottom top" }: Props & { from: number; to: number; start?: string; end?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_DESKTOP, () => {
      gsap.fromTo(
        ref.current,
        { yPercent: from },
        // The parent is the trigger, because the element itself moves
        { yPercent: to, ease: "none", scrollTrigger: { trigger: ref.current!.parentElement, start, end, scrub: true } }
      );
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Content leans a few pixels towards the cursor and settles back (mouse only). */
export function Magnetic({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    gsap.matchMedia().add(`${MOTION_OK} and (hover: hover) and (pointer: fine)`, () => {
      const inner = el.firstElementChild;
      const x = gsap.quickTo(inner, "x", { duration: 0.6, ease: "power3.out" });
      const y = gsap.quickTo(inner, "y", { duration: 0.6, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.18);
        y((e.clientY - r.top - r.height / 2) * 0.18);
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Speeds up the CSS marquee inside a little while the page scrolls, then eases back to normal. */
export function ScrollBoost({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const marquee = ref.current!.getAnimations()[0];
      if (!marquee) return;
      let tl: gsap.core.Timeline | undefined;
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const rate = 1 + Math.min(Math.abs(self.getVelocity()) / 800, 2.5);
          tl?.kill();
          tl = gsap.timeline().to(marquee, { playbackRate: rate, duration: 0.3 }).to(marquee, { playbackRate: 1, duration: 1.2 });
        },
      });
      return () => {
        tl?.kill();
        marquee.playbackRate = 1;
      };
    });
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Counts a figure such as "132+" or "5.0" up from zero once, when it scrolls into view. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useGSAP((_, contextSafe) => {
    const el = ref.current;
    const [, digits, suffix] = value.match(/^(\d+(?:\.\d+)?)(.*)$/) ?? [];
    if (!el || !contextSafe || !digits || done.current || !window.matchMedia(MOTION_OK).matches) return;
    const decimals = digits.split(".")[1]?.length ?? 0;
    const n = { v: 0 };
    const play = contextSafe(() => {
      gsap.to(n, {
        v: Number(digits),
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = n.v.toFixed(decimals) + suffix;
        },
        onComplete: () => {
          done.current = true;
        },
      });
    });
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      play();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      el.textContent = value;
    };
  });
  return <span ref={ref}>{value}</span>;
}
