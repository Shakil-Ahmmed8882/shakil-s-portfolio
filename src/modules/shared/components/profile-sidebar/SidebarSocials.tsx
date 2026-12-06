import { Facebook, Github, Linkedin, Mail, MessageCircle, X } from "lucide-react";
import { sidebarSocialLinks } from "@/modules/shared/data/socials";
import { ThemeToggle } from "../ThemeToggle";

const icons = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  whatsapp: MessageCircle,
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
          aria-label={item.label}
          target={isEmail ? undefined : "_blank"}
          rel={isEmail ? undefined : "noopener noreferrer"}
        >
          <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>
      );
    })}
    <ThemeToggle />
  </div>
);
