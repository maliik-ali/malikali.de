"use client";

import { Link } from "@/components/site/lang";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "@/components/site/reveal";
import { useT } from "@/components/site/lang";
import { SectionTag } from "@/components/site/section-tag";
import { services } from "@/content/site";
import { cn } from "@/lib/utils";

/** "Expertise Solutions" list; hovering a row floats its image to the right. */
export function Services({ className }: { className?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const t = useT();
  return (
    <section className={cn("relative overflow-hidden py-24 md:py-40", className)}>
      <div aria-hidden className="glow -right-[75px] top-1/2 size-[150px]" />
      <div className="container-site">
        <Reveal>
          <SectionTag>{t("Services", "Leistungen")}</SectionTag>
          <h2 className="t-h2 mt-4 text-foreground">{t("Expertise Solutions", "Meine Expertise")}</h2>
        </Reveal>
        <ul className="relative mt-10 md:mt-16" onMouseLeave={() => setHover(null)}>
          {services(t).map((s, i) => (
            <li key={s.title} className="relative">
              <Link
                href="/contact"
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="t-h3 flex gap-4 border-b border-transparent py-6 text-foreground transition-colors duration-300 hover:border-foreground/40 focus-visible:border-foreground/40"
              >
                <span>{String(i + 1).padStart(2, "0")}.</span>
                <span>{s.title}</span>
              </Link>
              <AnimatePresence>
                {hover === i && (
                  <motion.div
                    aria-hidden
                    initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.9, rotate: 4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="pointer-events-none absolute right-[20%] top-1/2 z-10 hidden size-[269px] -translate-y-1/2 md:block"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt="" className="r-inner size-full object-cover" />
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
