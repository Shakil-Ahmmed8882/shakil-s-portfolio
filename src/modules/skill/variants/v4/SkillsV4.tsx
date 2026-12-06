import Image from "next/image";
import { content } from "@/config/content";
import { skillGroups, skills } from "@/modules/skill/data/skills";
import type { TSkill } from "@/modules/skill/data/skills";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";

const spanClasses = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

const SkillIcon = ({ skill, size }: { skill: TSkill; size: number }) => {
  const iconSrc = skill.darkIcon ?? skill.icon;
  if (!iconSrc) return null;

  return (
    <Image
      src={iconSrc}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      unoptimized={iconSrc.endsWith(".svg")}
      className="shrink-0 object-contain"
      style={{ width: `${size}px`, height: `${size}px` }}
    />
  );
};

const MediumTile = ({ skill }: { skill: TSkill }) => (
  <div className="flex flex-col items-start gap-[9px] rounded-[14px] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.04)] p-[11px]">
    <SkillIcon skill={skill} size={26} />
    <b className="text-[12.5px] font-semibold leading-[1.25]">{skill.name}</b>
    {skill.note && (
      <em className="-mt-1 not-italic text-[10.5px] leading-[normal] text-[rgba(244,244,245,0.5)]">
        {skill.note}
      </em>
    )}
  </div>
);

const CompactTile = ({ skill }: { skill: TSkill }) => (
  <div className="flex items-center gap-[9px] rounded-[12px] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.04)] py-[7px] pr-[12px] pl-[9px]">
    <SkillIcon skill={skill} size={20} />
    <span className="flex min-w-0 flex-col">
      <b className="whitespace-nowrap text-[12.5px] font-medium leading-[normal]">
        {skill.name}
      </b>
      {skill.note && (
        <em className="mt-[2px] whitespace-nowrap text-[10.5px] not-italic leading-[normal] text-[rgba(244,244,245,0.5)]">
          {skill.note}
        </em>
      )}
    </span>
  </div>
);

export const SkillsV4 = () => (
  <ParallaxSection
    id="skills"
    ghostTitle={content.ghost.skills}
    className="py-[40px] md:py-[40px]"
  >
    <div>
      <p className="foam-eyebrow">{content.skills.eyebrow}</p>
      <h2 className="mt-[16px] font-display text-[54px] font-semibold leading-none tracking-[-.035em]">
        {content.skills.title} {" "}
        <span className="text-[hsl(var(--accent-primary))]">
          {content.skills.titleAccent}
        </span>
      </h2>
      <p className="mt-[12px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
        {content.skills.description}
      </p>

      <div className="mt-[26px] grid grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-12">
        {skillGroups.map((name, index) => {
          const groupSkills = skills.filter((skill) => skill.group === name);
          const medium = index < 4;
          const tileColumns = ["grid-cols-2", "grid-cols-4", "grid-cols-4", "grid-cols-3"];
          const cardPadding = medium ? "p-[20px_22px]" : "p-[18px_20px]";
          const cardStyle = index === 6 ? "foam-card foam-card--dashed" : "foam-card";

          return (
            <section
              key={name}
              className={`relative ${spanClasses[index]} ${cardStyle} ${cardPadding} ${index === 0 ? "overflow-hidden" : ""}`}
            >
              {index === 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[60px] -top-[60px] h-[240px] w-[240px]"
                  style={{
                    background:
                      "radial-gradient(circle, hsl(var(--accent-primary)/.16), transparent 70%)",
                  }}
                />
              )}

              <div className="relative z-[1]">
                <header className="mb-[12px] flex items-center gap-[8px]">
                  <span className="font-ui-mono text-[11px] leading-[normal] text-[hsl(var(--accent-primary))]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[16px] font-semibold leading-[normal] tracking-[-.01em]">
                    {name}
                  </h3>
                  <span className="ml-auto font-ui-mono text-[11px] leading-[normal] text-[rgba(244,244,245,0.4)]">
                    {groupSkills.length}
                  </span>
                </header>

                {medium ? (
                  <div className={`grid gap-[8px] ${tileColumns[index]}`}>
                    {groupSkills.map((skill) => (
                      <MediumTile key={skill.name} skill={skill} />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-[8px]">
                    {groupSkills.map((skill) => (
                      <CompactTile key={skill.name} skill={skill} />
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  </ParallaxSection>
);
