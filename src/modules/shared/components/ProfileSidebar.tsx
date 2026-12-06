"use client";

import { useEffect, useState } from "react";
import { content } from "@/config/content";
import { SidebarNav } from "./profile-sidebar/SidebarNav";
import { SidebarSocials } from "./profile-sidebar/SidebarSocials";
import { ProfileSidebarV4 } from "./profile-sidebar/ProfileSidebarV4";
import Image from "next/image";
import { ArrowDownToLine, ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { VariantName } from "@/config/variants";

type ProfileSidebarProps = { variant?: VariantName; isMe?: boolean };

export const ProfileSidebar = (props: ProfileSidebarProps) => {
  if (props.variant === "v4") return <ProfileSidebarV4 isMe={props.isMe ?? false} />;
  return <ProfileSidebarBase {...props} />;
};

const ProfileSidebarBase = ({ variant = "base", isMe = false }: ProfileSidebarProps) => {
  const [showPhoto, setShowPhoto] = useState(isMe);

  useEffect(() => {
    if (isMe) return;
    const hero = document.getElementById("home");
    if (!hero) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setShowPhoto(hero.getBoundingClientRect().bottom <= 80));
    };
    update();
    const observer = new IntersectionObserver(update, { threshold: 0 });
    observer.observe(hero);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isMe]);

  return <div className={`profile-sidebar profile-sidebar-${variant} ${showPhoto ? "sidebar-photo-visible" : ""}`}>
    <aside aria-label="Profile sidebar" className="profile-sidebar-card">
      <div className="profile-sidebar-top">
        <p className="profile-sidebar-kicker"><span /> Digital portfolio / 2026</p>
        <div className="profile-sidebar-identity">
          <div className="profile-sidebar-photo-shell">
            <Image
              src="/me/me.jpeg"
              alt="Shakil Ahmmed"
              width={560}
              height={560}
              priority
              className="profile-sidebar-photo"
            />
          </div>
          <div className="profile-sidebar-identity-copy">
            <h2 className="profile-sidebar-name">{content.site.name}</h2>
            <p className="profile-sidebar-role">{content.sidebar.role}</p>
          </div>
        </div>
        <p className="profile-sidebar-location"><MapPin size={12} aria-hidden="true" />{content.hero.location}</p>
        <SidebarStats />
      </div>

      <SidebarNav />

      <div className="profile-sidebar-proof">
        <p className="profile-sidebar-proof-label">{content.sidebar.currentLabel}</p>
        <strong>{content.sidebar.currentValue}</strong>
        <span>{content.sidebar.currentCompany}</span>
        <div className="profile-sidebar-proof-divider" />
        <p className="profile-sidebar-proof-label">{content.sidebar.focusLabel}</p>
        <div className="profile-sidebar-steps">
          {content.sidebar.focusSteps.map((step, index) => <span key={step}><em>0{index + 1}</em>{step}</span>)}
        </div>
      </div>

      <div className="profile-sidebar-breadth">
        <p className="profile-sidebar-proof-label">{content.sidebar.breadthLabel}</p>
        <ul>{content.sidebar.breadth.map((item) => <li key={item}><span />{item}</li>)}</ul>
      </div>

      <SidebarActions contactHref={isMe ? "/#contact" : content.navbar.ctaHref} />

      <SidebarSocials />

    </aside>
  </div>;
};

const SidebarStats = () => (
  <div className="profile-sidebar-stats" aria-label={content.sidebar.statsLabel}>
    <div><b>{content.hero.yearsValue}</b><small>{content.hero.yearsLabel}</small></div>
    <div><b>{content.hero.projectsValue}</b><small>{content.hero.projectsLabel}</small></div>
  </div>
);

const SidebarActions = ({ contactHref }: { contactHref: string }) => (
  <div className="profile-sidebar-actions">
    <a className="profile-sidebar-button profile-sidebar-button-primary" href={content.hero.secondaryCtaHref} download>
      <ArrowDownToLine size={16} aria-hidden="true" />{content.hero.secondaryCtaLabel}
    </a>
    <a className="profile-sidebar-button profile-sidebar-button-secondary" href={contactHref}>
      <Mail size={16} aria-hidden="true" />{content.sidebar.contactLabel}<ArrowUpRight size={13} aria-hidden="true" />
    </a>
  </div>
);
