"use client";

import { cn } from "@/lib/utils";
import { useNavbarSelector } from "./NavbarContext";
import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "@/modules/shared/components/ThemeToggle";
import { Logo } from "@/modules/shared/components/Logo";
import { content } from "@/config/content";
import { usePathname } from "next/navigation";

export const NavbarContent = () => {
  const { scrolled } = useNavbarSelector();
  const pathname = usePathname();
  const { logoLabel, ctaLabel, ctaHref, links } = content.navbar;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[padding] duration-300 xl:sticky xl:inset-x-auto xl:top-0 xl:w-full xl:py-0",
        scrolled ? "py-0" : "py-4"
      )}
    >
      <div
        className={cn(
          "xl:max-w-[1440px] mx-auto px-4 md:px-6 transition-all duration-300"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            scrolled
              ? "h-12 rounded-none border-b border-border/40 bg-background/85 backdrop-blur-md"
              : "h-14 rounded-full bg-transparent border border-transparent"
          )}
        >
          {/* logo */}
          <a
            href={pathname === "/me" ? "/#home" : "#home"}
            className="flex items-center gap-2 font-display text-base font-bold tracking-tight"
          >
            <div className="inline-flex h-7 w-7 items-center justify-center">
              <Logo size={26} glow={false} />
            </div>
            {logoLabel}
          </a>

          {/* desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {links.map((l) => (
              <NavLink key={l.id} id={l.id} label={l.label} />
            ))}
            <a href="/me" className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{content.navbar.meLabel}</a>
          </nav>

          {/* right controls */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <a
              href={pathname === "/me" ? `/${ctaHref}` : ctaHref}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition-all hover:scale-105"
              style={{
                background: "hsl(var(--accent-primary))",
                boxShadow: "0 4px 16px -4px hsl(var(--accent-primary)/0.5)",
              }}
            >
              {ctaLabel}
            </a>
          </div>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
};
