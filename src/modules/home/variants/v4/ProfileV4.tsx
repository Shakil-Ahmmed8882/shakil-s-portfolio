"use client";

import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { content } from "@/config/content";

export const ProfileV4 = () => {
  const hero = content.hero;
  const [titleAccent, ...titleRest] = hero.title.split(" ");

  return (
    <section
      id="home"
      className="relative mt-[4.5px] scroll-mt-24 xl:min-h-[526px] xl:flex xl:items-start xl:gap-6 xl:pl-[28px] xl:pt-[56px]"
    >
      <div className="relative mx-auto mt-8 h-[150px] w-[150px] overflow-hidden rounded-[24px] border border-white/[.12] xl:order-2 xl:mx-0 xl:mt-0 xl:h-[470px] xl:w-[38%] xl:max-w-[380px] xl:shrink-0">
        <Image
          src="/me/me.jpeg"
          alt={content.site.name}
          fill
          priority
          sizes="(min-width: 1280px) 380px, 150px"
          className="object-cover object-top"
        />
      </div>

      <div className="relative z-20 min-w-0 flex-1 pb-10 pt-6 xl:order-1 xl:pt-0">
        <div className="w-full max-w-[560px]">
          <p className="font-ui-mono text-[13px] leading-[normal] uppercase tracking-[.2em] text-[hsl(var(--accent-primary))]">
            {content.site.name}
          </p>

          <h1 className="mt-[14px] font-display text-[clamp(26px,7vw,54px)] font-semibold leading-[1.12] tracking-[-.035em]">
            <span className="text-[hsl(var(--accent-primary))]">{titleAccent}</span> {titleRest.join(" ")}
          </h1>

          <p className="mt-4 text-[19px] font-semibold leading-[1.5] text-white">
            {hero.valueProposition}
          </p>
          <p className="mt-4 max-w-[520px] text-[17px] leading-[1.9] text-[rgba(244,244,245,0.68)]">
            {hero.description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Core technologies">
            {hero.technologyLabels.map((technology) => (
              <li key={technology} className="rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)] px-[12px] py-[5px] text-[12px] text-[rgba(244,244,245,0.75)]">
                {technology}
              </li>
            ))}
          </ul>

          <div className="mt-[26px] flex flex-wrap gap-3">
            <a
              href={hero.secondaryCtaHref}
              download="Shakil-Ahmmed-Full-Stack-Developer.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--accent-primary))] px-[24px] py-[14px] text-[15px] xl:px-[32px] xl:py-[16px] xl:text-[16px] font-semibold leading-[normal] text-[#04181c] shadow-[0_6px_22px_-6px_hsl(var(--accent-primary)/0.6)] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowDownToLine size={18} aria-hidden="true" />
              {hero.secondaryCtaLabel}
            </a>
            <a
              href={hero.primaryCtaHref}
              className="inline-flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.06)] px-[24px] py-[14px] xl:px-[26px] xl:py-[16px] text-[15px] font-semibold leading-[normal] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {hero.primaryCtaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
