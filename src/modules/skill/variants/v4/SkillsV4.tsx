import Image from "next/image";
import { content } from "@/config/content";
import { skillGroupCaptions, skills } from "@/modules/skill/data/skills";
import type { skillGroups, TSkill } from "@/modules/skill/data/skills";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";

type TGroupName = (typeof skillGroups)[number];

const cardClass =
  "rounded-[20px] border border-[rgba(255,255,255,0.09)] bg-[rgba(18,19,21,0.9)] p-[18px_20px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";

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

const groupSkills = (group: TGroupName) => skills.filter((skill) => skill.group === group);

const GroupHeader = ({ name }: { name: TGroupName }) => (
  <header className="mb-[12px]">
    <h3 className="font-display text-[16px] font-semibold leading-[1.2] tracking-[-.01em]">{name}</h3>
    {skillGroupCaptions[name] && (
      <p className="mt-[4px] text-[11.5px] text-[rgba(244,244,245,0.5)]">{skillGroupCaptions[name]}</p>
    )}
  </header>
);

const LogoTile = ({ skill }: { skill: TSkill }) => (
  <div className="flex min-h-[92px] flex-col items-center justify-center gap-[8px] rounded-[14px] bg-[rgba(255,255,255,0.04)] px-[6px] py-[10px] text-center">
    <SkillIcon skill={skill} size={40} />
    <b className="text-[12px] font-semibold leading-[1.2]">{skill.name}</b>
    {skill.note && <em className="-mt-[4px] not-italic text-[10.5px] text-[rgba(244,244,245,0.5)]">{skill.note}</em>}
  </div>
);

const LogoCard = ({ name, columns }: { name: TGroupName; columns: string }) => (
  <section className={cardClass}>
    <GroupHeader name={name} />
    <div className={`grid gap-[10px] ${columns}`}>
      {groupSkills(name).map((skill) => (
        <LogoTile key={skill.name} skill={skill} />
      ))}
    </div>
  </section>
);

const MiniTile = ({ skill }: { skill: TSkill }) => (
  <div className="flex flex-col items-center gap-[7px] rounded-[12px] bg-[rgba(255,255,255,0.04)] px-[6px] py-[12px] text-center">
    <SkillIcon skill={skill} size={26} />
    <b className="text-[11.5px] font-semibold leading-[1.2]">{skill.name}</b>
    {skill.note && <em className="-mt-[3px] not-italic text-[10px] text-[rgba(244,244,245,0.5)]">{skill.note}</em>}
  </div>
);

const MiniCard = ({ name }: { name: TGroupName }) => (
  <section className={`${cardClass} !p-[16px_18px]`}>
    <GroupHeader name={name} />
    <div className="grid grid-cols-2 gap-[8px]">
      {groupSkills(name).map((skill) => (
        <MiniTile key={skill.name} skill={skill} />
      ))}
    </div>
  </section>
);

const ChipCard = ({ name }: { name: TGroupName }) => (
  <section className={`${cardClass} !p-[16px_18px]`}>
    <GroupHeader name={name} />
    <div className="flex flex-wrap gap-[7px]">
      {groupSkills(name).map((skill) => (
        <div
          key={skill.name}
          className="inline-flex items-center gap-[7px] rounded-full border border-[rgba(255,255,255,0.09)] bg-[rgba(255,255,255,0.04)] py-[6px] pr-[11px] pl-[8px]"
        >
          <SkillIcon skill={skill} size={18} />
          <b className="text-[12px] font-medium leading-[1.25]">{skill.name}</b>
        </div>
      ))}
    </div>
  </section>
);

export const SkillsV4 = () => (
  <ParallaxSection
    id="skills"
    className="py-[40px] md:py-[40px]"
  >
    <div>
      <h2 className="font-display text-[54px] font-semibold leading-[1.12] tracking-[-.035em]">
        {content.skills.title} {" "}
        <span className="text-[hsl(var(--accent-primary))]">
          {content.skills.titleAccent}
        </span>
      </h2>
      <p className="mt-[12px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
        {content.skills.description}
      </p>

      <div className="mt-[24px] grid items-start gap-[14px] lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="flex min-w-0 flex-col gap-[14px]">
          <LogoCard name="Frontend" columns="grid-cols-3 sm:grid-cols-4" />
          <LogoCard name="Backend" columns="grid-cols-3 sm:grid-cols-4" />
          <LogoCard name="Databases & ORM" columns="grid-cols-3" />
        </div>
        <aside className="flex min-w-0 flex-col gap-[14px]">
          <MiniCard name="AI-assisted engineering" />
          <MiniCard name="Tools & Testing" />
          <ChipCard name="Foundations" />
          <ChipCard name="Learning now" />
        </aside>
      </div>
    </div>
  </ParallaxSection>
);
