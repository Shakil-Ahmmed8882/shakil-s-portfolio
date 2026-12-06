"use client";

import { useEffect, useRef } from "react";

export const useBleedRight = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateBleed = () => {
      const bleed = window.innerWidth - section.getBoundingClientRect().right;
      section.style.setProperty("--bleed-right", `${bleed}px`);
    };

    updateBleed();
    const observer = new ResizeObserver(updateBleed);
    observer.observe(section);
    window.addEventListener("resize", updateBleed);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateBleed);
      section.style.removeProperty("--bleed-right");
    };
  }, []);

  return sectionRef;
};
