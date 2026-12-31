"use client";

import { useEffect, useState } from "react";

const SECTIONS = ["home", "about", "skills", "experience", "projects", "case-studies", "contact"] as const;
export type TSectionId = (typeof SECTIONS)[number];

const TOP_AREA = 80; // always visible this close to the top of the page
const MIN_MOVE = 8; // ignore tiny scroll movements, so the bar doesn't flicker

export const useNavbarContextHelper = () => {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<TSectionId>("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Scrolling down hides the bar, scrolling up brings it back.
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > TOP_AREA && Math.abs(y - lastY) < MIN_MOVE) return;
      setHidden(y > TOP_AREA && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTIONS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActive(visible.target.id as TSectionId);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return {
    hidden,
    active,
    open,
    setOpen,
    sections: SECTIONS,
  };
};
