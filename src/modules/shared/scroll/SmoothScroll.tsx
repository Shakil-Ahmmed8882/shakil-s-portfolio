"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

const WHEEL = {
  lerp: 0.12, // lower = longer, softer glide
  wheelMultiplier: 1.35, // distance per wheel click, so the soft glide never feels slow
};
// Link clicks: move at once, then land softly.
const LINK_SECONDS = 0.6;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/*
 * Soft scrolling for the mouse wheel and for clicks on in-page links (#projects).
 * Phones and reduced-motion visitors keep the browser's own scrolling and don't download the library.
 */
export const SmoothScroll = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lenis: Lenis | undefined;
    let cancelled = false;

    if (hasMouse && !reducedMotion) {
      import("lenis").then(({ default: LenisScroll }) => {
        if (cancelled) return;
        lenis = new LenisScroll({
          ...WHEEL,
          autoRaf: true,
          // Popups lock the page through <html>. Leave the wheel to them while they are open.
          virtualScroll: () => document.documentElement.style.overflow !== "hidden",
        });
      });
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[href^='#']");
      const id = anchor?.getAttribute("href")?.slice(1);
      const section = id ? document.getElementById(id) : null;
      if (!section) return;

      event.preventDefault();
      if (lenis) lenis.scrollTo(section, { duration: LINK_SECONDS, easing: easeOut });
      else section.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick);
      lenis?.destroy();
    };
  }, []);

  return null;
};
