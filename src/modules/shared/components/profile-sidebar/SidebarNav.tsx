"use client";

import { useEffect, useState } from "react";
import { BriefcaseBusiness, Code2, Grid2X2, Mail, UserRound } from "lucide-react";
import { content } from "@/config/content";
import { usePathname } from "next/navigation";

const sections = [
  { id: "home", number: "01", Icon: UserRound },
  { id: "skills", number: "02", Icon: Code2 },
  { id: "experience", number: "03", Icon: BriefcaseBusiness },
  { id: "projects", number: "04", Icon: Grid2X2 },
  { id: "contact", number: "05", Icon: Mail },
];

export const SidebarNav = () => {
  const pathname = usePathname();
  const [active, setActive] = useState(pathname === "/me" ? "" : "home");

  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) {
          setActive(visible.target.id);
          window.dispatchEvent(new CustomEvent("sidebar-section-change", { detail: visible.target.id }));
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    window.dispatchEvent(new CustomEvent("sidebar-section-change", { detail: "home" }));
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="profile-sidebar-nav" aria-label={content.sidebar.navLabel}>
      {sections.map(({ id, number, Icon }, index) => (
        <a key={id} href={pathname === "/me" ? `/#${id}` : `#${id}`} className="profile-sidebar-nav-link" aria-current={active === id ? "location" : undefined}>
          <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
          <span>{content.sidebar.navItems[index]}</span>
          <em>{number}</em>
        </a>
      ))}
    </nav>
  );
};
