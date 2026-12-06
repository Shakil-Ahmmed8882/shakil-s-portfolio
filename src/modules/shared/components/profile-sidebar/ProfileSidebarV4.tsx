"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BookOpenText,
  BriefcaseBusiness,
  Code2,
  Facebook,
  Github,
  Grid2X2,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { content } from "@/config/content";
import { sidebarSocialLinks } from "@/modules/shared/data/socials";

const sections = [
  { id: "home", number: "01", Icon: UserRound },
  { id: "about", number: "02", Icon: Sparkles },
  { id: "skills", number: "03", Icon: Code2 },
  { id: "experience", number: "04", Icon: BriefcaseBusiness },
  { id: "projects", number: "05", Icon: Grid2X2 },
  { id: "contact", number: "06", Icon: Mail },
];

const socialIcons: Record<string, LucideIcon> = {
  whatsapp: MessageCircle,
  linkedin: Linkedin,
  email: Mail,
  facebook: Facebook,
  github: Github,
};

export const ProfileSidebarV4 = ({ isMe }: { isMe: boolean }) => {
  const pathname = usePathname();
  const [showPhoto, setShowPhoto] = useState(isMe);
  const [active, setActive] = useState(pathname === "/me" ? "" : "home");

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

  useEffect(() => {
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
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

  const contactHref = isMe ? "/#contact" : content.navbar.ctaHref;

  return (
    <div className={`profile-sidebar profile-sidebar-v4${showPhoto ? " sidebar-photo-visible" : ""}`}>
      <aside
        aria-label="Profile sidebar"
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          minHeight: 0,
          flexDirection: "column",
          overflow: "hidden",
          borderLeft: "1px solid rgba(255,255,255,.05)",
          borderRight: "1px solid rgba(255,255,255,.05)",
          background: "#0d0e11",
          color: "#f4f4f5",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            height: 74,
            flex: "0 0 74px",
            borderBottom: "1px solid rgba(255,255,255,.07)",
            backgroundImage: 'linear-gradient(180deg, rgba(23,201,240,.14), transparent), url("/tile.svg")',
            backgroundRepeat: "repeat",
            backgroundSize: "auto, auto",
          }}
        />

        <div style={{ display: "flex", minHeight: 0, flex: 1, flexDirection: "column", padding: "0 22px 22px" }}>
          <div
            className="sidebar-v4-avatar"
            style={{
              position: "relative",
              width: 104,
              height: 104,
              flex: "0 0 104px",
              alignSelf: "center",
              marginTop: -52,
              borderRadius: "50%",
              background: "conic-gradient(from 200deg, #17c9f0, rgba(23,201,240,.15), #17c9f0)",
              padding: 3,
              opacity: showPhoto ? 1 : 0,
              transform: showPhoto ? "none" : "translateY(6px) scale(.96)",
              transition: "opacity 200ms ease, transform 200ms ease",
            }}
          >
            <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", border: "3px solid #0d0e11", borderRadius: "50%", background: "#0d0e11" }}>
              <Image src="/me/me.jpeg" alt="Shakil Ahmmed" fill priority sizes="104px" style={{ objectFit: "cover", objectPosition: "top" }} />
            </div>
          </div>

          <div style={{ marginTop: 12, textAlign: "center" }}>
            <h2 style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontSize: 24, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-.02em" }}>{content.site.name}</h2>
            <p style={{ marginTop: 3, color: "rgba(244,244,245,.68)", fontSize: 13.5, lineHeight: 1.4 }}>{content.sidebar.role}</p>
            <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5, marginTop: 9, color: "rgba(244,244,245,.6)", fontSize: 11.5, lineHeight: 1.4 }}>
              <MapPin size={12} color="#17c9f0" aria-hidden="true" />{content.hero.location}
            </p>
          </div>

          <div aria-label="Social links" style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", flex: "0 0 40px", marginTop: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)", borderRadius: 14, background: "rgba(255,255,255,.025)" }}>
            {sidebarSocialLinks.filter((item) => item.href).map((item, index, links) => {
              const Icon = socialIcons[item.id];
              if (!Icon) return null;
              const isEmail = item.href.startsWith("mailto:");
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  style={{ display: "grid", minWidth: 0, height: 40, placeItems: "center", borderRight: index < links.length - 1 ? "1px solid rgba(255,255,255,.08)" : 0, color: "#f4f4f5" }}
                >
                  <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
              );
            })}
          </div>

          <nav aria-label={content.sidebar.navLabel} style={{ display: "flex", flex: "0 0 auto", flexDirection: "column", marginTop: 16, borderTop: "1px solid rgba(255,255,255,.08)" }}>
            {sections.map(({ id, number, Icon }, index) => (
              <SidebarNavLink key={id} href={pathname === "/me" ? `/#${id}` : `#${id}`} label={content.sidebar.navItems[index]} number={number} Icon={Icon} active={active === id} />
            ))}
            <SidebarNavLink href="/me" label={content.navbar.meLabel} number="07" Icon={BookOpenText} active={pathname === "/me"} />
          </nav>

          <div style={{ marginTop: 18 }}>
            <p className="font-ui-mono" style={{ marginBottom: 8, color: "rgba(244,244,245,.56)", fontSize: 10, lineHeight: 1.2, letterSpacing: ".12em", textTransform: "uppercase" }}>{content.sidebar.breadthLabel}</p>
            <ul style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: 0, padding: 0, listStyle: "none" }}>
              {content.sidebar.breadth.map((item) => (
                <li key={item} style={{ border: "1px solid rgba(255,255,255,.1)", borderRadius: 999, background: "rgba(255,255,255,.04)", padding: "5px 10px", color: "rgba(244,244,245,.78)", fontSize: 11, lineHeight: 1.2 }}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={{ display: "flex", flex: "0 0 auto", flexDirection: "column", gap: 10, marginTop: "auto" }}>
            <a href={content.hero.secondaryCtaHref} download style={{ display: "flex", height: 44, flex: "0 0 44px", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 14, background: "#17c9f0", boxShadow: "0 6px 22px -6px rgba(23,201,240,.55)", color: "#04181c", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
              <ArrowDownToLine size={16} aria-hidden="true" />{content.hero.secondaryCtaLabel}
            </a>
            <a href={contactHref} style={{ display: "flex", height: 42, flex: "0 0 42px", alignItems: "center", justifyContent: "center", gap: 8, border: "1px solid rgba(255,255,255,.1)", borderRadius: 14, background: "rgba(255,255,255,.03)", color: "#f4f4f5", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
              <Mail size={16} aria-hidden="true" />{content.sidebar.contactLabel}<ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
};

function SidebarNavLink({ href, label, number, Icon, active }: { href: string; label: string; number: string; Icon: LucideIcon; active: boolean }) {
  return (
    <a
      href={href}
      aria-current={active ? (href === "/me" ? "page" : "location") : undefined}
      style={{ display: "flex", height: 41, flex: "0 0 41px", alignItems: "center", gap: 12, borderBottom: "1px solid rgba(255,255,255,.07)", color: active ? "#fff" : "rgba(244,244,245,.7)", fontSize: 14, fontWeight: active ? 600 : 400, textDecoration: "none" }}
    >
      <Icon size={17} strokeWidth={1.8} color={active ? "#17c9f0" : "currentColor"} aria-hidden="true" />
      <span>{label}</span>
      <span className="font-ui-mono" aria-hidden="true" style={{ marginLeft: "auto", color: active ? "#17c9f0" : "rgba(244,244,245,.5)", fontSize: active ? 14 : 9.5, lineHeight: 1 }}>{active ? "→" : number}</span>
    </a>
  );
}
