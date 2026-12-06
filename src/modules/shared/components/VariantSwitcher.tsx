"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { variantAreas, type VariantSelection, type VariantName } from "@/config/variants";

export const VariantSwitcher = ({ selection }: { selection: VariantSelection }) => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const areas = variantAreas.filter((area) => pathname === "/me" ? area === "me" : area !== "me");
  const changed = areas.filter((area) => selection[area] !== "base").length;

  if (process.env.NODE_ENV === "production") return null;

  const update = (area: string, value: VariantName) => {
    const url = new URL(window.location.href);
    if (value === "base") url.searchParams.delete(area);
    else url.searchParams.set(area, value);
    url.hash = area === "profile" ? "home" : area;
    window.location.assign(url.toString());
  };

  return (
    <aside className={`fixed bottom-3 right-3 z-[90] max-w-[calc(100vw-1.5rem)] rounded-2xl glass p-2 shadow-xl backdrop-blur-md ${open ? "w-72" : ""}`} aria-label="Layout variants">
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}
        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <SlidersHorizontal size={16} aria-hidden="true" className="text-primary" />
        <span>Compare layouts</span>
        {changed > 0 && <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] text-primary">{changed} selected</span>}
        <ChevronDown size={15} aria-hidden="true" className={`ml-auto transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="mt-2 max-h-[min(65vh,30rem)] space-y-2 overflow-y-auto border-t border-border/60 px-2 pt-3">
        <p className="text-xs leading-relaxed text-muted-foreground">Choose a section to preview its layout.</p>
        {areas.map((area) => (
          <label key={area} className="flex items-center justify-between gap-4 text-sm capitalize">
            <span>{area === "me" ? "About me" : area}</span>
            <select aria-label={`${area} layout`} value={selection[area]} onChange={(event) => update(area, event.target.value as VariantName)}
              className="min-h-10 min-w-24 rounded-lg border border-border bg-background px-2 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
              <option value="base">Base</option><option value="v1">Version 1</option><option value="v2">Version 2</option><option value="v3">Version 3</option>
            </select>
          </label>
        ))}
        <Link href={pathname === "/me" ? "/" : "/me"} className="block rounded-lg py-2 text-xs font-medium text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          {pathname === "/me" ? "Compare portfolio sections" : "Compare About me layouts"}
        </Link>
      </div>}
    </aside>
  );
};
