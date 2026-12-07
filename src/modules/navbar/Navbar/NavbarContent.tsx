"use client";

import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "@/modules/shared/components/Logo";
import { content } from "@/config/content";
import { usePathname } from "next/navigation";

export const NavbarContent = () => {
  const pathname = usePathname();
  const { links } = content.navbar;
  const { secondaryCtaLabel, secondaryCtaHref } = content.hero;

  return (
    <header className="fixed inset-x-0 top-0 z-40 py-2 xl:sticky xl:inset-x-auto xl:top-0 xl:w-full">
      <div className="mx-auto px-4 md:px-6 xl:max-w-[1440px]">
        <div className="flex h-[46px] items-center justify-between rounded-2xl border border-white/[0.12] bg-white/[0.06] px-3 shadow-[0_10px_30px_-12px_rgba(0,0,0,.6)] backdrop-blur-[20px]">
          <a
            href={pathname === "/me" ? "/#home" : "#home"}
            aria-label="Home"
            className="mr-3 inline-flex h-7 w-7 shrink-0 items-center justify-center"
          >
            <Logo size={26} />
          </a>

          {/* desktop nav */}
          <nav className="mr-auto hidden lg:flex items-center gap-0.5">
            {links.map((l) => (
              <NavLink key={l.id} id={l.id} label={l.label} />
            ))}
            <a href="/me" className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{content.navbar.meLabel}</a>
          </nav>

          {/* right controls */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href={secondaryCtaHref}
              download
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-slate-950 transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[.96]"
              style={{
                background: "hsl(var(--accent-primary))",
                boxShadow: "0 4px 16px -4px hsl(var(--accent-primary)/0.5)",
              }}
            >
              {secondaryCtaLabel}
            </a>
          </div>

          <div className="ml-auto lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
};
