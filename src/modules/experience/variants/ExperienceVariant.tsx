import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { SectionHeader } from "@/modules/shared/ui/SectionHeader";
import { experiences, certificates, platformStats, totalProblemsSolved } from "../data/experiences";
import { TimelineItem } from "../ExperienceTimelineSection/TimelineItem";
import { CertificateCard } from "../ExperienceTimelineSection/CertificateCard";
import { PlatformStat } from "../ExperienceTimelineSection/PlatformStat";

type Mode = "v1" | "v2" | "v3";
const t = content.experience;
const Certificates = () => <div><h3 className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">{t.certificates.label}</h3><div className="grid gap-3">{certificates.map((item, index) => <CertificateCard key={item.id} certificate={item} index={index} />)}</div></div>;
const Problems = () => <div><h3 className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">{t.cp.label} · <span className="font-display text-lg font-semibold text-primary">{totalProblemsSolved}</span> {t.cp.solvedSuffix}</h3><div className="grid gap-3 sm:grid-cols-3">{platformStats.map((item, index) => <PlatformStat key={item.id} stat={item} index={index} />)}</div></div>;

export const ExperienceVariant = ({ mode }: { mode: Mode }) => (
  <ParallaxSection id="experience" ghostTitle={content.ghost.experience}>
    <SectionHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
    {mode === "v1" && <div className="mt-12 space-y-12"><div className="max-w-3xl"><h3 className="mb-5 text-xs uppercase tracking-widest text-muted-foreground">{t.timeline.label}</h3>{experiences.map((item, index) => <TimelineItem key={item.id} experience={item} index={index} isLast={index === experiences.length - 1} />)}</div><div className="grid gap-10 lg:grid-cols-2"><Certificates /><Problems /></div></div>}
    {mode === "v2" && <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_0.85fr]"><div className="space-y-4">{experiences.map((item, index) => <article key={item.id} className="glass-card rounded-2xl p-6"><span className="text-xs text-primary">0{index + 1} · {item.period}</span><h3 className="mt-3 font-display text-xl font-semibold">{item.role}</h3><p className="text-sm font-medium text-primary">{item.company}</p><ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground">{item.highlights.map((line) => <li key={line}>{line}</li>)}</ul></article>)}</div><div className="space-y-10"><Certificates /><Problems /></div></div>}
    {mode === "v3" && <div className="mt-12 space-y-12"><div className="divide-y divide-border/60 border-y border-border/60">{experiences.map((item) => <article key={item.id} className="grid gap-4 py-7 md:grid-cols-[11rem_1fr]"><p className="text-xs leading-relaxed text-muted-foreground">{item.period}</p><div><h3 className="font-display text-xl font-semibold">{item.role}</h3><p className="text-sm text-primary">{item.company}</p><ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">{item.highlights.map((line) => <li key={line}>{line}</li>)}</ul></div></article>)}</div><Problems /><Certificates /></div>}
  </ParallaxSection>
);
