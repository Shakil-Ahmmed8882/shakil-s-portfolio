"use client";

import { openEmailCompose } from "@/modules/shared/lib/email";
import { Facebook, Github, Linkedin, Mail, X } from "lucide-react";
import { CONTACT_EMAIL, socialLinks } from "@/modules/shared/data/socials";

const icons = { linkedin: Linkedin, email: Mail, facebook: Facebook, github: Github, x: X };
export const ContactLinks = ({ layout = "tiles" }: { layout?: "tiles" | "inline" | "list" }) => (
  <div className={layout === "inline" ? "flex flex-wrap gap-2" : layout === "list" ? "divide-y divide-border/60 border-y border-border/60" : "grid gap-2 sm:grid-cols-2"}>
    {socialLinks.filter((item) => item.href).map((item) => {
      const Icon = icons[item.id];
      return <a key={item.id} href={item.href} onClick={item.id === "email" ? openEmailCompose : undefined} target={item.id === "email" ? undefined : "_blank"} rel={item.id === "email" ? undefined : "noopener noreferrer"}
        className={`group flex items-center gap-3 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${layout === "inline" ? "glass-card rounded-full px-4 py-2" : layout === "list" ? "py-4" : "glass-card rounded-xl px-4 py-3"}`}>
        <Icon size={17} strokeWidth={1.8} aria-hidden="true" className="text-primary" />
        <span>{item.label}{item.id === "email" && <small className="block font-normal text-muted-foreground">{CONTACT_EMAIL}</small>}</span><span className="ml-auto text-xs text-muted-foreground" aria-hidden="true">↗</span>
      </a>;
    })}
  </div>
);
