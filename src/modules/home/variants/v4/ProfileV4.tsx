"use client";

import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { content } from "@/config/content";

export const ProfileV4 = () => {
  const hero = content.hero;
  const accentWord = hero.titleAccent.split(" ")[0];
  const titlePrefix = hero.title.slice(0, hero.title.indexOf(hero.titleAccent)).trim();
  const titleSuffix = hero.titleAccent.slice(accentWord.length).trim();

  return (
    <section
      id="home"
      className="relative mt-[4.5px] scroll-mt-24 xl:min-h-[526px]"
    >
      <div className="absolute right-0 top-[56px] z-10 hidden h-[470px] w-[380px] overflow-hidden rounded-[24px] border border-white/[.12] xl:block">
        <Image
          src="/me/me.jpeg"
          alt={content.site.name}
          fill
          priority
          sizes="380px"
          className="object-cover object-top"
        />
      </div>

      <div className="relative z-20 pb-10 pt-[56px] xl:pl-[28px]">
        <div className="w-full max-w-[560px]">
          <p className="font-ui-mono text-[13px] leading-[normal] uppercase tracking-[.2em] text-[hsl(var(--accent-primary))]">
            {content.site.name} / Portfolio
          </p>

          <h1
            aria-label={hero.title}
            className="mt-[14px] font-display text-[clamp(26px,7vw,54px)] font-semibold leading-[1.12] tracking-[-.035em]"
          >
            <span className="block" aria-hidden="true">{titlePrefix}</span>
            <span className="block whitespace-nowrap" aria-hidden="true">
              <span className="text-[hsl(var(--accent-primary))]">{accentWord}</span> {titleSuffix}
            </span>
          </h1>

          <p className="mt-5 max-w-[520px] text-[17px] leading-[1.9] text-[rgba(244,244,245,0.68)]">
            {hero.description}
          </p>

          <div className="mt-[26px] flex flex-wrap gap-3">
            <a
              href={hero.secondaryCtaHref}
              download
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--accent-primary))] px-[32px] py-[16px] text-[16px] font-semibold leading-[normal] text-[#04181c] shadow-[0_6px_22px_-6px_hsl(var(--accent-primary)/0.6)] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowDownToLine size={18} aria-hidden="true" />
              {hero.secondaryCtaLabel}
            </a>
            <a
              href={hero.primaryCtaHref}
              className="inline-flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.06)] px-[26px] py-[16px] text-[15px] font-semibold leading-[normal] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {hero.primaryCtaLabel}
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
