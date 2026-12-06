"use client";

import { useEffect, useRef } from "react";

export const useBleedRight = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const update = () => {
      const bleed = window.innerWidth - section.getBoundingClientRect().right;
      section.style.setProperty("--bleed-right", `${bleed}px`);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(section);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      section.style.removeProperty("--bleed-right");
    };
  }, []);

  return sectionRef;
};
