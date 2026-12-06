import Image from "next/image";
import Link from "next/link";
import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";

type Mode = "base" | "v1" | "v2" | "v3";
const t = content.me;
const Proof = () => <div className="grid grid-cols-2 gap-3"><div className="glass-card rounded-xl p-4"><b className="font-display text-2xl">{content.hero.yearsValue}</b><p className="text-xs text-muted-foreground">{content.hero.yearsLabel}</p></div><div className="glass-card rounded-xl p-4"><b className="font-display text-2xl">{content.hero.projectsValue}</b><p className="text-xs text-muted-foreground">{content.hero.projectsLabel}</p></div></div>;
const Portrait = () => <div className="relative aspect-[4/5] w-full max-w-[330px] overflow-hidden rounded-[2rem] border border-border/60"><Image src="/me/me.jpeg" alt={content.site.name} fill sizes="(max-width: 768px) 80vw, 330px" className="object-cover" priority /></div>;
export const MeContent = ({ mode }: { mode: Mode }) => (
  <ParallaxSection id="me" ghostTitle={content.ghost.me}>
    <div className={mode === "v1" || mode === "v3" ? "grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr]" : "grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]"}>
      {(mode === "v1" || mode === "v3") && <div className="order-2 md:order-1"><Portrait /></div>}
      <div className="order-1 space-y-6 md:order-2"><p className="text-xs uppercase tracking-widest text-primary">{t.eyebrow}</p><h1 className="font-display text-[clamp(2.6rem,5vw,4.8rem)] font-semibold leading-tight">{t.title}</h1><p className="max-w-[65ch] text-lg leading-relaxed text-muted-foreground">{t.intro}</p><Proof /></div>
      {(mode === "base" || mode === "v2") && <Portrait />}
    </div>
    <div className={mode === "v1" ? "mt-16 space-y-0 divide-y divide-border/60 border-y border-border/60" : mode === "v2" ? "mt-16 space-y-5" : mode === "v3" ? "mt-16 grid gap-5 md:grid-cols-3" : "mt-16 grid gap-5 md:grid-cols-2"}>
      {t.blocks.map((block, index) => <article key={block.id} className={mode === "v1" ? "grid gap-3 py-7 md:grid-cols-[10rem_1fr]" : mode === "v2" ? `glass-card rounded-2xl p-6 md:w-[78%] ${index % 2 ? "md:ml-auto" : ""}` : "glass-card rounded-2xl p-6"}>
        <span className="text-xs tabular-nums text-primary">0{index + 1}</span><div><h2 className="font-display text-xl font-semibold">{block.title}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{block.body}</p></div>
      </article>)}
    </div>
    <div className="mt-14 border-t border-border/60 pt-8"><Link href="/#contact" className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t.closing}</Link></div>
  </ParallaxSection>
);
