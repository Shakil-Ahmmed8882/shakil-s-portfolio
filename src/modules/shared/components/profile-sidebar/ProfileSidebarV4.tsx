"use client";

import { openEmailCompose } from "@/modules/shared/lib/email";
import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FileText,
  Grid2X2,
  Mail,
  MapPin,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { content } from "@/config/content";
import { FacebookLogo, GitHubLogo, GmailLogo, LinkedInLogo } from "@/modules/shared/components/SocialLogos";
import { sidebarSocialLinks, type TSocialId } from "@/modules/shared/data/socials";

const sections = [
  { id: "home", number: "01", Icon: UserRound },
  { id: "about", number: "02", Icon: Sparkles },
  { id: "skills", number: "03", Icon: Code2 },
  { id: "experience", number: "04", Icon: BriefcaseBusiness },
  { id: "projects", number: "05", Icon: Grid2X2 },
  { id: "case-studies", number: "06", Icon: FileText },
  { id: "contact", number: "07", Icon: Mail },
];

const socialLogos: Partial<Record<TSocialId, () => JSX.Element>> = {
  linkedin: LinkedInLogo,
  email: GmailLogo,
  facebook: FacebookLogo,
  github: GitHubLogo,
};

export const ProfileSidebarV4 = ({ isMe }: { isMe: boolean }) => {
  const pathname = usePathname();
  const [active, setActive] = useState(pathname === "/me" ? "" : "home");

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
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    window.dispatchEvent(new CustomEvent("sidebar-section-change", { detail: "home" }));
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const contactHref = isMe ? "/#contact" : content.navbar.ctaHref;

  return (
    <div className="profile-sidebar profile-sidebar-v4 sidebar-photo-visible">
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

          <div role="group" aria-label="Social links" className="mt-[18px] flex flex-none justify-center gap-[14px]">
            {sidebarSocialLinks.filter((item) => item.href).map((item) => {
              const Logo = socialLogos[item.id];
              if (!Logo) return null;
              const isEmail = item.href.startsWith("mailto:");
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={isEmail ? openEmailCompose : undefined}
                  aria-label={item.label}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  className="grid h-[42px] w-[42px] place-items-center rounded-full border border-white/10 bg-white/[.05] transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Logo />
                </a>
              );
            })}
          </div>

          <nav aria-label={content.sidebar.navLabel} style={{ display: "flex", flex: "1 1 auto", flexDirection: "column", justifyContent: "flex-start", gap: "clamp(0px, calc((100vh - 640px) / 26), 9px)", minHeight: 0, margin: "clamp(12px, calc((100vh - 560px) / 11), 26px) 0 14px", borderTop: "1px solid rgba(255,255,255,.16)", paddingTop: "clamp(8px, calc((100vh - 560px) / 12), 22px)" }}>
            {sections.map(({ id, number, Icon }, index) => (
              <SidebarNavLink key={id} href={pathname === "/me" ? `/#${id}` : `#${id}`} label={content.sidebar.navItems[index]} number={number} Icon={Icon} active={active === id} />
            ))}
          </nav>

          <div style={{ display: "flex", flex: "0 0 auto", flexDirection: "column", gap: 10, marginTop: 0 }}>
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
      aria-current={active ? "location" : undefined}
      style={{
        display: "flex",
        minHeight: 30,
        maxHeight: 44,
        flex: "0 1 44px",
        alignItems: "center",
        gap: 12,
        padding: "0 14px",
        borderRadius: 14,
        border: `1px solid ${active ? "rgba(23,201,240,.35)" : "transparent"}`,
        background: active ? "linear-gradient(90deg, rgba(23,201,240,.24), rgba(23,201,240,.06) 70%, rgba(23,201,240,.02))" : "transparent",
        boxShadow: active ? "inset 0 1px 0 rgba(255,255,255,.06)" : "none",
        color: active ? "#fff" : "rgba(244,244,245,.7)",
        fontSize: 14,
        fontWeight: active ? 600 : 400,
        textDecoration: "none",
        transition: "background .2s ease, color .2s ease, border-color .2s ease",
      }}
    >
      <Icon size={17} strokeWidth={1.8} color={active ? "#17c9f0" : "currentColor"} aria-hidden="true" />
      <span>{label}</span>
      <span className="font-ui-mono" aria-hidden="true" style={{ marginLeft: "auto", color: active ? "#17c9f0" : "rgba(244,244,245,.5)", fontSize: 9.5, lineHeight: 1 }}>{number}</span>
    </a>
  );
}
