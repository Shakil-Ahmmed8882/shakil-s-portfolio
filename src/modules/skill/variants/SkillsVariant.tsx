import { content } from "@/config/content";
import { skills, skillGroups } from "@/modules/skill/data/skills";
import { SkillCard } from "@/modules/skill/SkillSection/SkillCard";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { SectionHeader } from "@/modules/shared/ui/SectionHeader";

type Mode = "v1" | "v2" | "v3";
export const SkillsVariant = ({ mode }: { mode: Mode }) => {
  const groups = skillGroups.map((name) => ({ name, items: skills.filter((skill) => skill.group === name) }));
  return (
    <ParallaxSection id="skills" ghostTitle={content.ghost.skills}>
      <SectionHeader eyebrow={content.skills.eyebrow} title={`${content.skills.title} ${content.skills.titleAccent}`} subtitle={content.skills.description} />
      {mode === "v1" && <div className="mt-10 grid gap-4 md:grid-cols-2">
        {groups.map((group) => <section key={group.name} className="glass-card rounded-2xl p-6"><h3 className="font-display text-xl font-semibold">{group.name}</h3><ul className="mt-5 flex flex-wrap gap-2">{group.items.map((skill) => <li key={skill.name} className="rounded-full border border-border/70 px-3 py-1.5 text-sm">{skill.name}{skill.note && <span className="ml-1 text-xs text-muted-foreground">· {skill.note}</span>}</li>)}</ul></section>)}
      </div>}
      {mode === "v2" && <div className="mt-10 divide-y divide-border/60 border-y border-border/60">
        {groups.map((group, index) => <section key={group.name} className="grid gap-4 py-6 md:grid-cols-[3rem_11rem_1fr]"><span className="text-xs tabular-nums text-primary">0{index + 1}</span><h3 className="font-display text-lg font-semibold">{group.name}</h3><ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">{group.items.map((skill) => <li key={skill.name} className="rounded-lg glass-soft px-3 py-2 text-sm">{skill.name}{skill.note && <small className="block text-muted-foreground">{skill.note}</small>}</li>)}</ul></section>)}
      </div>}
      {mode === "v3" && <div className="mt-10 space-y-8">
        {groups.map((group) => <section key={group.name}><h3 className="mb-4 border-l-2 border-primary pl-3 font-display text-xl font-semibold">{group.name}</h3><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">{group.items.map((skill, index) => <div key={skill.name}><SkillCard skill={skill} index={index} />{skill.note && <p className="mt-1 text-center text-xs text-muted-foreground">{skill.note}</p>}</div>)}</div></section>)}
      </div>}
    </ParallaxSection>
  );
};
