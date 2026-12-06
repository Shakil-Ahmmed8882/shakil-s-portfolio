"use client";

import Image from "next/image";
import { content } from "@/config/content";
import { useBleedRight } from "./useBleedRight";

const tools = ["Claude Code", "Codex", "Figma", "Git & GitHub"] as const;
const chipClass = "inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(20,20,22,0.88)] px-[14px] py-2 text-[14px] leading-[16px]";

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="shrink-0">
    <b className="block font-display text-[38px] font-semibold leading-none tracking-[-.03em] text-[hsl(var(--accent-primary))]">
      {value}
    </b>
    <span className="mt-[6px] block text-[13px] leading-[normal] text-[rgba(244,244,245,0.62)]">
      {label}
    </span>
  </div>
);

export const ProfileV4 = () => {
  const sectionRef = useBleedRight();
  const hero = content.hero;
  const accentWord = hero.titleAccent.split(" ")[0];
  const titlePrefix = hero.title.slice(0, hero.title.indexOf(hero.titleAccent)).trim();
  const titleSuffix = hero.titleAccent.slice(accentWord.length).trim();

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative mt-[4.5px] min-h-[calc(100vh-64px)] scroll-mt-24"
    >
      <div
        className="absolute inset-y-0 z-10 hidden w-[700px] xl:block"
        style={{
          right: "calc(-1 * var(--bleed-right, calc(max(0px, (100vw - 1440px) / 2) + 32px)))",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            maskImage: "linear-gradient(to right, transparent 0, #000 30%), linear-gradient(to bottom, transparent 0, #000 14%)",
            maskComposite: "intersect",
            WebkitMaskImage: "linear-gradient(to right, transparent 0, #000 30%), linear-gradient(to bottom, transparent 0, #000 14%)",
            WebkitMaskComposite: "source-in",
          }}
        >
          <Image
            src="/me/me.jpeg"
            alt={content.site.name}
            fill
            priority
            sizes="700px"
            className="object-cover object-[60%_18%]"
          />
        </div>
        <div className={`${chipClass} absolute bottom-8 right-7 text-white`}>
          <span
            className="h-[7px] w-[7px] shrink-0 rounded-full bg-[hsl(var(--accent-primary))]"
            aria-hidden="true"
          />
          {content.sidebar.currentValue} at {content.sidebar.currentCompany}
        </div>
      </div>

      <div className="relative z-20 pb-16 pt-[56px] xl:pl-[28px]">
        <div className="w-full max-w-[560px]">
          <p className="font-ui-mono text-[13px] leading-[normal] uppercase tracking-[.2em] text-[hsl(var(--accent-primary))]">
            {content.site.name} / Portfolio
          </p>

          <h1
            aria-label={hero.title}
            className="mt-[14px] font-display text-[clamp(40px,4vw,60px)] font-semibold leading-none tracking-[-.035em]"
          >
            <span className="block" aria-hidden="true">{titlePrefix}</span>
            <span className="block whitespace-nowrap text-[hsl(var(--accent-primary))]" aria-hidden="true">{accentWord}</span>
            <span className="block" aria-hidden="true">{titleSuffix}</span>
          </h1>

          <p className="mt-5 max-w-[520px] text-[17px] leading-[1.65] text-[rgba(244,244,245,0.68)]">
            {hero.description}
          </p>

          <div className="mt-[26px] flex flex-wrap gap-3">
            <a
              href={hero.secondaryCtaHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[hsl(var(--accent-primary))] px-[26px] py-[14px] text-[15px] font-semibold leading-[normal] text-[#04181c] shadow-[0_8px_30px_-8px_hsl(var(--accent-primary)/0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {hero.secondaryCtaLabel}
            </a>
            <a
              href={hero.primaryCtaHref}
              className="inline-flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.06)] px-[26px] py-[14px] text-[15px] font-semibold leading-[normal] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {hero.primaryCtaLabel}
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-[10px]">
            {tools.map((tool) => <span key={tool} className={chipClass}>{tool}</span>)}
          </div>

          <div className="mt-[30px] flex flex-wrap items-end gap-x-[44px] gap-y-5 border-t border-[rgba(255,255,255,0.1)] pt-[22px]">
            <Stat value={hero.yearsValue} label={hero.yearsLabel} />
            <Stat value={hero.projectsValue} label={hero.projectsLabel} />
            <span className="border-l-2 border-[hsl(var(--accent-primary))] pl-3 font-ui-mono text-[12px] leading-[normal] uppercase tracking-[.14em] text-[rgba(244,244,245,0.62)]">
              {hero.stackValue}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
