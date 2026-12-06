import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";

export const AboutVariant = ({ mode }: { mode: "v1" | "v2" | "v3" }) => {
  const a = content.about;
  const points = [
    { title: a.qualificationOneLabel, body: a.qualificationOne },
    { title: a.qualificationTwoLabel, body: a.qualificationTwo },
    { title: a.qualificationThreeLabel, body: a.qualificationThree },
  ];
  return (
    <ParallaxSection id="about" ghostTitle={content.ghost.about}>
      <div className={mode === "v1" ? "grid gap-10 lg:grid-cols-[0.65fr_1fr]" : "space-y-9"}>
        <div><p className="text-xs uppercase tracking-widest text-primary">{a.eyebrow}</p><h2 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">{a.title} <span className="text-primary">{a.titleAccent}</span> {a.titleSuffix}</h2><p className="mt-5 max-w-[44ch] text-sm leading-relaxed text-muted-foreground">{content.site.headline}</p>{mode === "v1" && <ul className="mt-8 space-y-3 border-l border-border/60 pl-4">{a.profileFacts.map((fact) => <li key={fact} className="text-xs leading-relaxed text-foreground/75">{fact}</li>)}</ul>}</div>
        <div className={mode === "v2" ? "grid gap-4 md:grid-cols-3" : mode === "v3" ? "space-y-4 border-l border-primary/40 pl-5" : "space-y-4"}>
          {points.map((point, i) => <article key={point.title} className="glass-card rounded-2xl p-5"><span className="text-xs tabular-nums text-primary">0{i + 1}</span><h3 className="mt-2 font-display text-lg font-semibold">{point.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{point.body}</p>{i === 2 && <ul className="mt-3 space-y-1 text-xs text-muted-foreground"><li>{a.learningBootcamp}</li><li>{a.learningDatabase}</li><li>{a.learningFocus}</li><li>{a.learningFinished}</li></ul>}</article>)}
        </div>
      </div>
      {mode !== "v1" && <ul className="mt-8 flex flex-wrap gap-2">{a.profileFacts.map((fact) => <li key={fact} className="rounded-full border border-border/60 px-3 py-1.5 text-xs text-muted-foreground">{fact}</li>)}</ul>}
    </ParallaxSection>
  );
};
