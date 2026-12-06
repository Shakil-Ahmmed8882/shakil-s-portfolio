"use client";

import { cn } from "@/lib/utils";
import { useNavbarSelector } from "./NavbarContext";
import type { TSectionId } from "./useNavbarContextHelper";
import { usePathname } from "next/navigation";

type Props = { id: TSectionId; label: string };

export const NavLink = (props: Props) => {
  const { id, label } = props;
  const { active } = useNavbarSelector();
  const pathname = usePathname();
  const isActive = pathname !== "/me" && active === id;

  return (
    <a
      href={pathname === "/me" ? `/#${id}` : `#${id}`}
      className={cn(
        "relative px-3 py-1.5 text-sm font-medium transition-colors duration-200 rounded-full",
        isActive
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {label}
      {isActive && (
        <span
          className="absolute left-1/2 -bottom-0.5 h-1 w-1 -translate-x-1/2 rounded-full"
          style={{
            background: "hsl(var(--accent-primary))",
            boxShadow: "0 0 8px hsl(var(--accent-primary))",
          }}
        />
      )}
    </a>
  );
};
