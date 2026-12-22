"use client";

import { openEmailCompose } from "@/modules/shared/lib/email";
import { Facebook, Github, Linkedin, Mail, X } from "lucide-react";
import { sidebarSocialLinks } from "@/modules/shared/data/socials";

const icons = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  x: X,
  facebook: Facebook,
};

export const SidebarSocials = () => (
  <div className="profile-sidebar-socials" aria-label="Social links">
    {sidebarSocialLinks.filter((item) => item.href).map((item) => {
      const Icon = icons[item.id];
      const isEmail = item.href.startsWith("mailto:");
      return (
        <a
          key={item.id}
          href={item.href}
          onClick={isEmail ? openEmailCompose : undefined}
          aria-label={item.label}
          target={isEmail ? undefined : "_blank"}
          rel={isEmail ? undefined : "noopener noreferrer"}
        >
          <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>
      );
    })}
  </div>
);
