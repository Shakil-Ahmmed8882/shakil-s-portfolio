"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TCommonProps } from "@/types/global.type";

export const SmoothScrollProvider = (props: TCommonProps) => {
  const { children } = props;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const lenis = new Lenis({
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1,
      lerp: 0.12,
      overscroll: false,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const onModalScroll = (event: Event) => {
      if ((event as CustomEvent<"stop" | "start">).detail === "stop") lenis.stop();
      else lenis.start();
    };
    window.addEventListener("portfolio-modal-scroll", onModalScroll);

    let raf = 0;
    const updateLenis = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(updateLenis);
    };
    raf = requestAnimationFrame(updateLenis);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href")?.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -80, duration: 1.4 });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("portfolio-modal-scroll", onModalScroll);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};
