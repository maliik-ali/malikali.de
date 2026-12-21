"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Case-study screens that pin and stack on scroll; each one shrinks a little as the next slides over it (Framer "Bottom" stack). */
function StackItem({ src, alt, index, total }: { src: string; alt: string; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 50px", "end 50px"] });
  const end = 1 - (total - index) * 0.012;
  const scale = useTransform(scrollYProgress, [0, 1], [1, Math.max(end, 0.9)]);
  return (
    <div ref={ref} className="sticky top-[50px]">
      <motion.div style={reduce ? undefined : { scale }} className="origin-top overflow-hidden rounded-[20px] will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading={index < 2 ? "eager" : "lazy"} className="w-full" />
      </motion.div>
    </div>
  );
}

export function StackGallery({ images, title, screenLabel = "screen" }: { images: string[]; title: string; screenLabel?: string }) {
  return (
    <div className="flex flex-col gap-10">
      {images.map((src, i) => (
        <StackItem key={src} src={src} alt={`${title} ${screenLabel} ${i + 1}`} index={i} total={images.length} />
      ))}
    </div>
  );
}
