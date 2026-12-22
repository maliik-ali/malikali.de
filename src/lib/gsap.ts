import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/** Single place that registers the GSAP plugins; import gsap from here, not from "gsap". */
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
// Reveal looks for optional shapes (rings, hairline) that most blocks do not have
gsap.config({ nullTargetWarn: false });

/** Media queries for gsap.matchMedia(): every animation is opt-in, so reduced-motion visitors get a still page. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_DESKTOP = `${MOTION_OK} and (min-width: 768px)`;

export { gsap, ScrollTrigger, SplitText, useGSAP };
