"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Plays once when the block scrolls into view.
 * - Plain content fades up.
 * - If the block has a big title (h1, .t-h2, .t-giant), the title rises line by line instead,
 *   the section tag's hairline draws in, and hero rings slide apart.
 * Before it plays, the block is hidden by the [data-reveal] rule in globals.css.
 */
export function Reveal({ children, delay = 0, className, y = 40 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || !contextSafe || el.dataset.reveal === "done") return;
      if (!window.matchMedia(MOTION_OK).matches) {
        el.dataset.reveal = "done";
        return;
      }

      const play = contextSafe(() => {
        const q = gsap.utils.selector(el);
        const title = el.querySelector<HTMLElement>("h1, .t-h2, .t-giant");
        const tl = gsap.timeline({
          delay,
          defaults: { ease: "power3.out" },
          onComplete: () => {
            el.dataset.reveal = "done";
            gsap.set(el, { clearProps: "opacity,transform" });
          },
        });

        if (!title) {
          tl.fromTo(el, { opacity: 0, y }, { opacity: 1, y: 0, duration: 0.8 });
          return;
        }

        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" });
        tl.from(q("[data-hairline]"), { scaleX: 0, transformOrigin: "left", duration: 0.9 }, 0.1);

        // Titles with shapes in them mark their own lines; plain ones are split where the text wraps
        let lines: Element[] = q("[data-line]");
        if (!lines.length) {
          const split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "split-line" });
          lines = split.lines;
          // Put the original text back afterwards, so it wraps normally on resize
          tl.call(() => split.revert(), undefined, 0.9 + 0.1 * (lines.length - 1) + 0.05);
        }
        tl.from(lines, { yPercent: 110, duration: 0.9, stagger: 0.1, clearProps: "transform" }, 0);
        tl.from(q("[data-rings] circle"), { x: (i) => -48 * i, duration: 1.1, ease: "power3.inOut" }, 0.3);
        tl.from(q("[data-rings] path"), { scaleX: 0, transformOrigin: "left", duration: 1.1, ease: "power3.inOut" }, 0.3);
      });

      // IntersectionObserver rather than ScrollTrigger: stays right when lazy images change the page height
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          play();
        },
        { rootMargin: "-60px" }
      );
      io.observe(el);
      return () => io.disconnect();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} data-reveal="" className={className}>
      {children}
    </div>
  );
}
