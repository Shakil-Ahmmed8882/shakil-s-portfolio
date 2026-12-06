import { content } from "@/config/content";
import { SidebarNav } from "./profile-sidebar/SidebarNav";
import { SidebarSocials } from "./profile-sidebar/SidebarSocials";
import Image from "next/image";
import { ArrowDownToLine, Mail } from "lucide-react";
import type { VariantName } from "@/config/variants";

export const ProfileSidebar = ({ variant = "base", isMe = false }: { variant?: VariantName; isMe?: boolean }) => (
  <div className={`profile-sidebar profile-sidebar-${variant}`}>
    <aside aria-label="Profile sidebar" className="profile-sidebar-card">
      <div className="profile-sidebar-top">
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
        <SidebarStats />
      </div>

      <SidebarNav />
      <a href="/me" className="profile-sidebar-nav-link mx-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{content.navbar.meLabel}</a>

      <SidebarActions contactHref={isMe ? "/#contact" : content.navbar.ctaHref} />

      <SidebarSocials />

    </aside>
  </div>
);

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
      <Mail size={16} aria-hidden="true" />{content.sidebar.contactLabel}
    </a>
  </div>
);
