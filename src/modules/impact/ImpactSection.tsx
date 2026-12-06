"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { cases } from "./data/cases";

const accent = "#17c9f0";
const muted = "rgba(244,244,245,.68)";

export const ImpactSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedCase = cases[selectedIndex] ?? cases[0];
  const tabId = `impact-tab-${selectedCase.id}`;
  const panelId = `impact-panel-${selectedCase.id}`;

  const moveSelection = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (cases.length < 2 || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + cases.length) % cases.length;
    setSelectedIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  if (!selectedCase) return null;

  return (
    <ParallaxSection id="impact" ghostTitle="Impact" className="!py-[40px] md:!py-[40px]">
      <div className="w-full">
        <header>
          <p className="foam-eyebrow">05 — Impact</p>
          <h2 id="impact-heading" className="mt-[16px] font-display text-[54px] font-semibold leading-[1.02] tracking-[-.035em]">
            Project <span className="text-[hsl(var(--accent-primary))]">turnaround.</span>
          </h2>
          <p className="mt-[12px] max-w-[640px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
            How a stalled hotel operations platform reached release in two months.
          </p>
        </header>

        {cases.length > 1 && (
          <div
            role="tablist"
            aria-labelledby="impact-heading"
            aria-orientation="horizontal"
            className="mt-[30px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-3"
          >
            {cases.map((item, index) => {
              const active = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  ref={(element) => { tabRefs.current[index] = element; }}
                  id={`impact-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`impact-panel-${item.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedIndex(index)}
                  onKeyDown={(event) => moveSelection(event, index)}
                  className="foam-card min-w-0 p-[14px_16px] text-left"
                  style={{
                    borderColor: active ? "rgba(23,201,240,.4)" : undefined,
                    boxShadow: active ? "0 0 0 1px rgba(23,201,240,.15)" : undefined,
                    color: "inherit",
                    cursor: "pointer",
                  }}
                >
                  <span aria-hidden="true" className="flex h-[34px] gap-[4px]">
                    <span className="flex-1 rounded-[8px]" style={{ background: "repeating-linear-gradient(135deg, rgba(255,255,255,.07) 0 6px, rgba(255,255,255,.02) 6px 12px)" }} />
                    <span className="flex-1 rounded-[8px]" style={{ background: "linear-gradient(90deg, rgba(23,201,240,.25), #17c9f0)" }} />
                  </span>
                  <span className="mt-[12px] flex items-baseline justify-between gap-2">
                    <span className="min-w-0 font-display text-[15px] font-semibold leading-[1.2]">{item.title}</span>
                    <span className="font-ui-mono shrink-0 text-[11px] uppercase tracking-[.14em]" style={{ color: accent }}>{item.id}</span>
                  </span>
                  <span className="font-ui-mono mt-[5px] block text-[9.5px] uppercase tracking-[.14em] text-[rgba(244,244,245,.5)]">{item.summary}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-[14px]">
          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={cases.length > 1 ? tabId : "impact-heading"}
            aria-label={selectedCase.context}
            className="foam-card relative grid min-h-0 grid-cols-1 overflow-hidden p-0 md:min-h-[310px] md:grid-cols-2"
          >
            <div
              className="min-h-[260px] p-[28px] md:min-h-0"
              style={{
                background: "repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 10px, transparent 10px 20px)",
                filter: "saturate(0)",
              }}
            >
              <span className="font-ui-mono inline-block rounded-full border px-[11px] py-[4px] text-[10px] uppercase tracking-[.14em]" style={{ color: "#8a8f98", borderColor: "rgba(138,143,152,.18)", background: "rgba(138,143,152,.18)" }}>Before</span>
              <div className="mt-[20px]">
                <div className="font-display text-[44px] font-semibold leading-none tracking-[-.03em]" style={{ color: "rgba(244,244,245,.8)" }}>{selectedCase.before.big}</div>
                <p className="mt-[8px] text-[12.5px] leading-[1.4]" style={{ color: muted }}>{selectedCase.before.label}</p>
              </div>
              <ul className="mt-[20px] flex flex-col gap-[10px] text-[14px] leading-[1.5]" style={{ color: "rgba(244,244,245,.78)" }}>
                {selectedCase.before.bullets.map((bullet) => <Bullet key={bullet} text={bullet} color="#8a8f98" />)}
              </ul>
            </div>

            <div
              className="min-h-[260px] p-[28px] md:min-h-0 md:pl-[42px]"
              style={{ background: "radial-gradient(90% 90% at 100% 0%, rgba(23,201,240,.14), transparent 70%)" }}
            >
              <span className="font-ui-mono inline-block rounded-full border px-[11px] py-[4px] text-[10px] uppercase tracking-[.14em]" style={{ color: accent, borderColor: "rgba(23,201,240,.18)", background: "rgba(23,201,240,.18)" }}>After</span>
              <div className="mt-[20px] flex gap-[30px]">
                {selectedCase.after.stats.map((stat) => (
                  <div key={stat.value} className="min-w-0">
                    <div className="font-display text-[44px] font-semibold leading-none tracking-[-.03em]" style={{ color: accent }}>{stat.value}</div>
                    <p className="mt-[8px] text-[12.5px] leading-[1.4]" style={{ color: muted }}>{stat.label}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-[20px] flex flex-col gap-[10px] text-[14px] leading-[1.5]" style={{ color: "rgba(244,244,245,.78)" }}>
                {selectedCase.after.bullets.map((bullet) => <Bullet key={bullet} text={bullet} color={accent} />)}
              </ul>
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-[2px] -translate-x-1/2 md:block" style={{ background: accent, boxShadow: "0 0 14px #17c9f0" }} />
            <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 md:hidden" style={{ background: accent, boxShadow: "0 0 14px #17c9f0" }} />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-bold md:flex" style={{ background: "#0d0e11", borderColor: accent, color: accent }}>⇆</div>
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 flex h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-bold md:hidden" style={{ background: "#0d0e11", borderColor: accent, color: accent }}>⇆</div>
          </div>

          <div className="mt-[14px] grid grid-cols-1 gap-[14px] md:grid-cols-3">
            {selectedCase.how.map((item, index) => (
              <article key={`${item.title}-${index}`} className="foam-card p-[18px_20px]">
                <div className="font-ui-mono text-[11px] uppercase tracking-[.14em]" style={{ color: accent }}>{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-[8px] font-display text-[16px] font-semibold leading-[1.25]">{item.title}</h3>
                <p className="mt-[6px] text-[13px] leading-[1.6]" style={{ color: muted }}>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </ParallaxSection>
  );
};

function Bullet({ text, color }: { text: string; color: string }) {
  return (
    <li className="flex items-baseline gap-[10px]">
      <span aria-hidden="true" className="h-[6px] w-[6px] flex-none translate-y-[-2px] rounded-full" style={{ background: color }} />
      <span>{text}</span>
    </li>
  );
}
