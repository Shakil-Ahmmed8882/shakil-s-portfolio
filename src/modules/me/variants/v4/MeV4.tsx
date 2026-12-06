import Image from "next/image";
import Link from "next/link";
import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";

const t = content.me;
const titleWords = t.title.split(" ");
const titleLead = titleWords.slice(0, -2).join(" ");
const titleAccent = titleWords.slice(-2).join(" ");

const ProofTile = ({ value, label }: { value: string; label: string }) => (
  <div className="foam-card flex min-w-[136px] flex-col rounded-[14px] px-[18px] py-[14px]">
    <span className="font-display text-[30px] font-semibold leading-none">
      {value}
    </span>
    <span className="font-ui-mono mt-[6px] text-[11px] leading-[normal] uppercase tracking-[.14em] text-foreground/50">
      {label}
    </span>
  </div>
);

export const MeV4 = () => (
  <ParallaxSection
    id="me"
    ghostTitle={content.ghost.me}
    className="mt-[4.5px] py-[40px] md:py-[40px]"
  >
    <div className="grid grid-cols-1 items-center gap-[40px] xl:grid-cols-[1.25fr_1fr]">
      <div className="order-2 xl:order-1">
        <div className="foam-eyebrow">{t.eyebrow}</div>
        <h1 className="mt-[16px] max-w-[760px] font-display text-[54px] font-semibold leading-[1.02] tracking-[-.035em]">
          {titleLead} <span className="text-primary">{titleAccent}</span>
        </h1>
        <p className="mt-[16px] max-w-[600px] text-[17px] leading-[1.6] text-foreground/70">
          {t.intro}
        </p>
        <div className="mt-[26px] flex flex-wrap gap-[12px]">
          <ProofTile
            value={content.hero.yearsValue}
            label={content.hero.yearsLabel}
          />
          <ProofTile
            value={content.hero.projectsValue}
            label={content.hero.projectsLabel}
          />
        </div>
      </div>

      <div className="order-1 flex w-full justify-center xl:order-2 xl:justify-end">
        <div className="relative h-[470px] w-full max-w-[380px] flex-none overflow-hidden rounded-[24px] border border-white/[.12]">
          <Image
            src="/me/me.jpeg"
            alt={content.site.name}
            fill
            sizes="(max-width: 1279px) 100vw, 380px"
            className="object-cover object-top"
            priority
          />
        </div>
      </div>
    </div>

    <div className="mt-[44px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 xl:grid-cols-3">
      {t.blocks.map((block, index) => (
        <article
          key={block.id}
          className="foam-card p-[20px]"
        >
          <div className="font-ui-mono text-[11px] leading-[normal] text-primary">
            {String(index + 1).padStart(2, "0")}
          </div>
          <h2 className="mt-[10px] font-display text-[20px] font-semibold leading-[normal] tracking-[-.01em]">
            {block.title}
          </h2>
          <p className="mt-[10px] text-[13.5px] leading-[1.6] text-foreground/70">
            {block.body}
          </p>
        </article>
      ))}
    </div>

    <div className="mt-[34px] flex flex-col items-start justify-between gap-5 border-t border-white/[.08] pt-[26px] sm:flex-row sm:items-center">
      <span className="font-ui-mono text-[11px] leading-[normal] uppercase tracking-[.14em] text-foreground/50">
        Let&apos;s build something useful
      </span>
      <Link
        href="/#contact"
        className="inline-flex h-[44px] items-center gap-[8px] rounded-full bg-primary px-[24px] text-[14px] font-semibold text-slate-950 shadow-[0_4px_20px_-4px_hsl(var(--accent-primary)/.45)] transition-[filter,transform] hover:brightness-110 active:scale-[.98]"
      >
        {t.closing} <span aria-hidden="true">↗</span>
      </Link>
    </div>
  </ParallaxSection>
);
