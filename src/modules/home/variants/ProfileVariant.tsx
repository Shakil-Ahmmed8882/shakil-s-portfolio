"use client";

import { useRef } from "react";
import Image from "next/image";
import { Download, Mail, MapPin } from "lucide-react";
import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { ParallaxGalleryBackground } from "@/modules/home/HeroSection/ParallaxGalleryBackground";
import { ScrollHint } from "@/modules/home/HeroSection/ScrollHint";
import { SpotlightCursor } from "@/modules/home/HeroSection/SpotlightCursor";
import { MagneticButton } from "@/modules/home/HeroSection/MagneticButton";

type Mode = "v1" | "v2" | "v3";
const t = content.hero;
const a = content.about;

const Actions = () => (
  <div className="flex flex-wrap gap-3">
    <MagneticButton href={t.secondaryCtaHref} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"><Download size={15} />{t.secondaryCtaLabel}</MagneticButton>
    <MagneticButton href={t.primaryCtaHref} className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"><Mail size={15} />{t.primaryCtaLabel}</MagneticButton>
  </div>
);

const Stats = ({ mode }: { mode: Mode }) => (
  <div className={mode === "v1" ? "grid grid-cols-2 gap-3" : "flex flex-wrap gap-3"}>
    {[[t.yearsValue, t.yearsLabel], [t.projectsValue, t.projectsLabel]].map(([value, label]) => (
      <div key={label} className="glass-card min-w-[8.5rem] flex-1 rounded-2xl p-4">
        <b className="font-display text-3xl tabular-nums">{value}</b><p className="text-xs text-muted-foreground">{label}</p>
      </div>
    ))}
  </div>
);

const Hero = ({ mode }: { mode: Mode }) => {
  const heroRef = useRef<HTMLElement>(null);
  return (
    <section id="home" ref={heroRef} className="relative flex min-h-[85vh] items-center scroll-mt-24 overflow-hidden py-28">
      <ParallaxGalleryBackground heroRef={heroRef} />
      <SpotlightCursor />
      <ScrollHint heroRef={heroRef} />
      <div className="relative z-10 w-full px-3 md:px-6">
        {mode === "v1" && <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_0.7fr]">
          <div className="space-y-7"><p className="text-sm font-medium text-primary">{content.site.name}</p><h1 className="max-w-[12ch] font-display text-[clamp(2.7rem,6vw,5.6rem)] font-semibold leading-[1.02] tracking-tight">{t.title}</h1><p className="max-w-[65ch] leading-relaxed text-foreground/75">{t.description}</p><Actions /></div>
          <div className="space-y-3"><p className="flex items-center gap-2 text-xs text-muted-foreground"><MapPin size={14} />{t.location}</p><Stats mode={mode} /><p className="text-sm text-muted-foreground">{t.stackValue}</p></div>
        </div>}
        {mode === "v2" && <div className="mx-auto max-w-4xl space-y-8 text-center"><p className="text-sm text-primary">{t.location}</p><h1 className="font-display text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-[1.04] tracking-tight">{t.title}</h1><p className="mx-auto max-w-[65ch] leading-relaxed text-foreground/75">{t.description}</p><div className="flex justify-center"><Actions /></div><div className="mx-auto max-w-lg"><Stats mode={mode} /></div></div>}
        {mode === "v3" && <div className="grid items-center gap-10 lg:grid-cols-[0.72fr_1.28fr]"><div className="relative mx-auto aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-[2rem] border border-border/50"><Image src="/me/me.jpeg" alt={content.site.name} fill sizes="(max-width: 1024px) 300px, 25vw" priority className="object-cover" /></div><div className="space-y-7"><p className="text-sm text-primary">{t.location}</p><h1 className="font-display text-[clamp(2.7rem,6vw,5.3rem)] font-semibold leading-[1.02] tracking-tight">{t.title}</h1><p className="max-w-[65ch] leading-relaxed text-foreground/75">{t.description}</p><Actions /><Stats mode={mode} /></div></div>}
      </div>
    </section>
  );
};

const About = ({ mode }: { mode: Mode }) => {
  const points = [
    { title: a.qualificationOneLabel, body: a.qualificationOne },
    { title: a.qualificationTwoLabel, body: a.qualificationTwo },
    { title: a.qualificationThreeLabel, body: a.qualificationThree },
  ];
  return (
    <ParallaxSection id="about" ghostTitle={content.ghost.about}>
      <div className={mode === "v1" ? "grid gap-10 lg:grid-cols-[0.65fr_1fr]" : "space-y-9"}>
        <div><p className="text-xs uppercase tracking-widest text-primary">{a.eyebrow}</p><h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">{a.title} <span className="text-primary">{a.titleAccent}</span> {a.titleSuffix}</h2></div>
        <div className={mode === "v2" ? "grid gap-4 md:grid-cols-3" : mode === "v3" ? "space-y-4 border-l border-primary/40 pl-5" : "space-y-4"}>
          {points.map((point, i) => <article key={point.title} className="glass-card rounded-2xl p-5"><span className="text-xs tabular-nums text-primary">0{i + 1}</span><h3 className="mt-2 font-display text-lg font-semibold">{point.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{point.body}</p>{i === 2 && <ul className="mt-3 space-y-1 text-xs text-muted-foreground"><li>{a.learningBootcamp}</li><li>{a.learningDatabase}</li><li>{a.learningFocus}</li><li>{a.learningFinished}</li></ul>}</article>)}
        </div>
      </div>
    </ParallaxSection>
  );
};

export const ProfileVariant = ({ mode }: { mode: Mode }) => <><Hero mode={mode} /><About mode={mode} /></>;
