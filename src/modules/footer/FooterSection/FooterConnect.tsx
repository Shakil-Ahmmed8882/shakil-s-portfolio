"use client";

import { openEmailCompose } from "@/modules/shared/lib/email";
import { Github, Linkedin, Facebook, Mail, X } from "lucide-react";
import { socialLinks } from "@/modules/shared/data/socials";
import { content } from "@/config/content";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
  email: Mail,
  x: X,
} as const;

export const FooterConnect = () => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
        {content.footer.connectLabel}
      </p>
      <div className="flex flex-wrap gap-2">
        {socialLinks.filter((s) => s.href).map((s) => {
          const Icon = iconMap[s.id];
          return (
            <a
              key={s.id}
              href={s.href}
              onClick={s.id === "email" ? openEmailCompose : undefined}
              target={s.id === "email" ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={s.label}
              className="group inline-flex h-9 w-9 items-center justify-center rounded-xl glass transition-all hover:scale-110"
              style={{}}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "hsl(var(--accent-primary)/0.6)";
                (e.currentTarget as HTMLElement).style.color =
                  "hsl(var(--accent-primary))";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 14px hsl(var(--accent-primary)/0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "";
                (e.currentTarget as HTMLElement).style.color = "";
                (e.currentTarget as HTMLElement).style.boxShadow = "";
              }}
            >
              <Icon size={14} strokeWidth={1.6} />
            </a>
          );
        })}
      </div>
    </div>
  );
};
