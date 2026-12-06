"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TCommonProps } from "@/types/global.type";

gsap.registerPlugin(ScrollTrigger);

export const SmoothScrollProvider = (props: TCommonProps) => {
  const { children } = props;

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      lerp: 0.08,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const onModalScroll = (event: Event) => {
      if ((event as CustomEvent<"stop" | "start">).detail === "stop") lenis.stop();
      else lenis.start();
    };
    window.addEventListener("portfolio-modal-scroll", onModalScroll);

    const updateLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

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
      gsap.ticker.remove(updateLenis);
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("portfolio-modal-scroll", onModalScroll);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};
