"use client";

import { useEffect, useRef } from "react";

/**
 * Background of the home hero (dark theme only). The still image is there at once; the video loads after the page
 * is ready, so it never slows down the first view, and fades in over the same picture.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const root = document.documentElement;
    const start = () => {
      if (video.src || root.dataset.theme === "light") return;
      video.src = window.matchMedia("(max-width: 559px)").matches ? "/videos/hero-phone.mp4" : "/videos/hero.mp4";
      // Rejected when the browser saves power; the still image stays
      video.play().catch(() => {});
    };
    // Someone can switch from light to dark later
    const theme = new MutationObserver(start);
    const ready = () => {
      start();
      theme.observe(root, { attributeFilter: ["data-theme"] });
    };
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    return () => {
      window.removeEventListener("load", ready);
      theme.disconnect();
    };
  }, []);

  return (
    <div className="absolute inset-0 opacity-90">
      <picture>
        <source media="(max-width: 559px)" srcSet="/images/hero-phone.webp" />
        <img src="/images/hero.webp" alt="" width={1920} height={1080} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      </picture>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        onPlaying={(e) => (e.currentTarget.style.opacity = "1")}
        className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700"
      />
    </div>
  );
}
