"use client";

import { useState } from "react";
import { variantAreas, type VariantSelection, type VariantName } from "@/config/variants";

export const VariantSwitcher = ({ selection }: { selection: VariantSelection }) => {
  const [open, setOpen] = useState(false);
  if (process.env.NODE_ENV === "production") return null;
  const update = (area: string, value: string) => {
    const url = new URL(window.location.href);
    if (value === "base") url.searchParams.delete(area);
    else url.searchParams.set(area, value);
    window.location.assign(url.toString());
  };
  return (
    <aside className="fixed bottom-4 right-4 z-[90] max-w-[calc(100vw-2rem)] rounded-2xl glass p-3 shadow-xl" aria-label="Variant preview">
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} className="rounded-lg px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Variants {open ? "−" : "+"}</button>
      {open && <div className="mt-3 grid gap-2">
        {variantAreas.map((area) => (
          <label key={area} className="flex items-center justify-between gap-4 text-xs capitalize">
            {area}
            <select aria-label={`${area} variant`} value={selection[area]} onChange={(event) => update(area, event.target.value as VariantName)} className="rounded-lg border border-border bg-background p-1.5 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
              <option value="base">base</option><option value="v1">v1</option><option value="v2">v2</option><option value="v3">v3</option>
            </select>
          </label>
        ))}
      </div>}
    </aside>
  );
};
