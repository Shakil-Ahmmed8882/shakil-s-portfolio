"use client";

import { openEmailCompose } from "@/modules/shared/lib/email";
import Image from "next/image";
import { content } from "@/config/content";
import { socialLinks, type TSocial } from "@/modules/shared/data/socials";
import { Logo } from "@/modules/shared/components/Logo";

const socialIconSources: Partial<Record<TSocial["id"], string>> = {
  linkedin: "/social-icons/linkedIn.png",
  facebook: "/social-icons/facebook.svg",
  github: "/social-icons/github.svg",
};

const quickLinks = [
  ...content.navbar.links
    .filter((item) => item.id !== "home")
    .map((item) => ({ ...item, href: `#${item.id}` })),
  {
    id: "contact",
    label: content.navbar.ctaLabel,
    href: content.navbar.ctaHref,
  },
  { id: "me", label: content.navbar.meLabel, href: "/me" },
];

const footerSocials = socialLinks.filter((item) => item.href);

const FooterSocialIcon = ({ item }: { item: TSocial }) => {
  const iconSrc = socialIconSources[item.id];

  if (item.id === "email") {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  if (!iconSrc) return null;

  return (
    <Image
      src={iconSrc}
      alt=""
      width={16}
      height={16}
      unoptimized={iconSrc.endsWith(".svg")}
    />
  );
};

export const FooterV4 = () => (
  <footer className="w-full">
    <div className="foam-card min-h-[135px] px-[26px] py-[20px]">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-none items-center gap-[10px] font-display font-semibold">
          <Logo size={32} />
          <span className="text-[20px] tracking-[-.02em]">{content.site.name}</span>
        </div>

        <nav
          aria-label={content.footer.quickLinksLabel}
          className="flex flex-wrap items-center gap-x-[20px] gap-y-2 text-[13.5px] text-foreground/75"
        >
          {quickLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-[8px]">
          {footerSocials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={item.id === "email" ? openEmailCompose : undefined}
              target={item.id === "email" ? undefined : "_blank"}
              rel={item.id === "email" ? undefined : "noreferrer"}
              aria-label={item.label}
              className="flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/[.08] bg-white/[.04] transition-colors hover:border-[hsl(var(--accent-primary)/.45)] hover:text-primary"
            >
              <FooterSocialIcon item={item} />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-[22px] flex flex-col items-start justify-between gap-3 border-t border-white/[.08] pt-[18px] font-ui-mono text-[11px] leading-[normal] uppercase tracking-[.14em] text-foreground/50 sm:flex-row sm:items-center">
        <span>
          © {new Date().getFullYear()} {content.site.name}. {content.footer.rightsSuffix}
        </span>
      </div>
    </div>
  </footer>
);
