/* Brand shapes from the Framer project, inlined so they never depend on a CDN. */
type P = React.SVGProps<SVGSVGElement>;

/** 16-point lime star ("Star Shape"); olive in light mode, thin rays vanish in lime on white */
export const StarBurst = (p: P) => (
  <svg viewBox="0 0 116 116" fill="none" aria-hidden {...p}>
    <path style={{ fill: "var(--shape-thin)" }} d="m58 0 1.865 53.499 39.147-36.511-36.51 39.148L116 58l-53.499 1.865 36.511 39.147-39.147-36.51L58 116l-1.864-53.499-39.148 36.511 36.51-39.147L0 58l53.499-1.864-36.511-39.148 39.148 36.51z" />
  </svg>
);

/** Three outlined circles + hairline ("hero-shape") */
export const Rings = (p: P) => (
  <svg viewBox="0 0 392 86" fill="none" aria-hidden {...p}>
    <circle cx="43" cy="43" r="42.5" style={{ stroke: "var(--accent)" }} />
    <circle cx="91" cy="43" r="42.5" style={{ stroke: "var(--accent)" }} />
    <circle cx="139" cy="43" r="42.5" style={{ stroke: "var(--accent)" }} />
    <path style={{ stroke: "var(--soft)" }} d="M27 42.5h365" opacity=".3" />
  </svg>
);

/** Lime double chevron ("Icon") */
export const ZMark = (p: P) => (
  <svg viewBox="0 0 100 100" fill="none" aria-hidden {...p}>
    <path fill="#C9F31D" fillRule="evenodd" d="M50 0H0l50 50H0l50 50h50L50 50h50z" clipRule="evenodd" />
  </svg>
);

/** Lime 4-point sparkle ("shape") */
export const Sparkle = (p: P) => (
  <svg viewBox="0 0 150 150" fill="none" aria-hidden {...p}>
    <path fill="#C9F31D" d="M75 0c2.546 40.32 34.68 72.454 75 75-40.32 2.546-72.454 34.68-75 75-2.546-40.32-34.68-72.454-75-75 40.32-2.546 72.454-34.68 75-75" />
  </svg>
);

/** Thin star (off-white, dark in light mode) used between marquee words */
export const ThinStar = (p: P) => (
  <svg viewBox="0 0 58 58" fill="none" aria-hidden {...p}>
    <path style={{ fill: "var(--soft)" }} d="M29 58C28.1604 30.526 27.474 29.8439 0 29C27.474 28.1604 28.1562 27.474 29 0C29.8396 27.474 30.526 28.1562 58 29C30.526 29.8439 29.8439 30.5176 29 58Z" />
  </svg>
);

/** Outlined quote marks with accent → background gradient */
export const QuoteMark = (p: P) => (
  <svg viewBox="0 0 136 103" fill="none" aria-hidden {...p}>
    <path stroke="url(#qa)" strokeWidth="2" d="M1.61 53.087v.32l.187.261 30.652 42.913 1.814 2.54V55.109h20.522a4 4 0 0 0 4-4V12c0-6.075-4.925-11-11-11H5.61a4 4 0 0 0-4 4z" />
    <path stroke="url(#qb)" strokeWidth="2" d="M77.216 53.087v.32l.186.261 30.652 42.913 1.814 2.54V55.109h20.522a4 4 0 0 0 4-4V12c0-6.075-4.925-11-11-11H81.216a4 4 0 0 0-4 4z" />
    <defs>
      <linearGradient id="qa" x1="25.838" x2="25.838" y1="8.497" y2="92.544" gradientUnits="userSpaceOnUse"><stop style={{ stopColor: "var(--accent)" }} /><stop offset=".84" style={{ stopColor: "var(--background)" }} /></linearGradient>
      <linearGradient id="qb" x1="101.443" x2="101.443" y1="8.497" y2="92.544" gradientUnits="userSpaceOnUse"><stop style={{ stopColor: "var(--accent)" }} /><stop offset=".84" style={{ stopColor: "var(--background)" }} /></linearGradient>
    </defs>
  </svg>
);

export const Check = (p: P) => (
  <svg viewBox="0 0 22 18" fill="none" aria-hidden {...p}>
    <path style={{ fill: "var(--accent)" }} d="M19.39.938c.235-.235.61-.235.797 0l1.36 1.312c.187.234.187.61 0 .797L7.484 17.109a.54.54 0 0 1-.796 0L.405 10.875c-.187-.234-.187-.61 0-.797l1.36-1.36c.187-.187.562-.187.796 0l4.5 4.548L19.392.937Z" />
  </svg>
);

export const Calendar = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
    <path style={{ fill: "var(--accent)" }} d="M9 2a1 1 0 0 1 1 1v1h4V3a1 1 0 1 1 2 0v1h3a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3V3a1 1 0 0 1 1-1M8 6H5v3h14V6h-3v1a1 1 0 1 1-2 0V6h-4v1a1 1 0 0 1-2 0zm11 5H5v8h14z" />
  </svg>
);

export const Mail = (p: P) => (
  <svg viewBox="0 0 20 18" fill="none" aria-hidden {...p}>
    <path fill="#0D0D0D" d="M15.833 0H4.167a4.2 4.2 0 0 0-2.945 1.2A4.06 4.06 0 0 0 0 4.09v9.82a4.06 4.06 0 0 0 1.222 2.89A4.2 4.2 0 0 0 4.167 18h11.666a4.2 4.2 0 0 0 2.945-1.2A4.06 4.06 0 0 0 20 13.91V4.09a4.06 4.06 0 0 0-1.222-2.89A4.2 4.2 0 0 0 15.833 0M4.167 1.636h11.666c.5.001.987.149 1.4.424s.732.665.917 1.12l-6.382 6.267a2.53 2.53 0 0 1-1.768.717 2.53 2.53 0 0 1-1.768-.717L1.85 3.18c.185-.455.505-.845.918-1.12.412-.275.9-.423 1.399-.424m11.666 14.728H4.167a2.52 2.52 0 0 1-1.768-.72 2.43 2.43 0 0 1-.732-1.735V5.32l5.386 5.285A4.2 4.2 0 0 0 10 11.8c1.105 0 2.165-.43 2.947-1.196l5.386-5.286v8.591c0 .651-.263 1.275-.732 1.736a2.52 2.52 0 0 1-1.768.719" />
  </svg>
);

/** Webflow "W" mark (white) */
export const WebflowMark = (p: P) => (
  <svg viewBox="0 0 130 81" fill="none" aria-hidden {...p}>
    <path fill="#fff" fillRule="evenodd" d="M129.9 0 88.4 81H49.5l17.3-33.6H66C51.8 66 30.4 78.2 0 81V47.9s19.5-1.1 30.9-13.2H0V0h34.7v28.6h.8L49.7 0H76v28.4h.8L91.4 0z" clipRule="evenodd" />
  </svg>
);
