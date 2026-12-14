"use client";

import { motion, useReducedMotion } from "motion/react";

/** Fade-up on scroll — matches the Framer "appear" effect (opacity 0→1, y 40→0, 0.6s). */
export function Reveal({ children, delay = 0, className, y = 40 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
