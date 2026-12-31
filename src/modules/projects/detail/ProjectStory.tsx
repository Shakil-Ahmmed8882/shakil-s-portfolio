import Image from "next/image";
import type { ReactNode } from "react";
import type { TProject } from "@/modules/projects/data/projects";
import { storySectionHref, type TProjectStory } from "@/modules/projects/data/projectStories";
import { ProofLinks, proofLinks } from "./ProofLinks";
import { TechIcon } from "./TechIcon";

const card =
  "rounded-[20px] border border-[rgba(255,255,255,0.09)] bg-[rgba(18,19,21,0.95)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";
const stepCard = `${card} group block min-w-0 transition-colors hover:border-[rgba(23,201,240,0.55)] hover:bg-[rgba(16,32,37,0.95)] focus-visible:border-[hsl(var(--accent-primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-primary))]`;
const answer = "text-[16px] leading-[1.65] text-[rgba(244,244,245,0.82)] md:text-[17px]";
const list = "flex flex-col gap-[4px] text-[16px] leading-[1.6] text-[rgba(244,244,245,0.82)]";

const Question = ({ start, accent, hint, children }: { start: string; accent: string; hint?: string; children: ReactNode }) => (
  <section>
    <div className="mb-[10px] flex flex-wrap items-baseline justify-between gap-x-[20px] gap-y-[6px]">
      <h3 className="font-display text-[24px] font-semibold leading-[1.2] tracking-[-.03em] md:text-[28px]">
        {start} <span className="text-[hsl(var(--accent-primary))]">{accent}</span>
      </h3>
      {hint ? <p className="text-[14px] text-[rgba(244,244,245,0.6)]">{hint}</p> : null}
    </div>
    {children}
  </section>
);

/* One sentence per line on desktop, normal text wrapping on smaller screens. */
const Lines = ({ lines }: { lines: string[] }) => (
  <p className={answer}>
    {lines.map((line) => (
      <span key={line} className="lg:block">
        {line}{" "}
      </span>
    ))}
  </p>
);

const ReadPart = ({ className = "" }: { className?: string }) => (
  <span className={`whitespace-nowrap text-[13px] font-semibold text-[hsl(var(--accent-primary))] group-hover:underline group-hover:underline-offset-4 ${className}`}>
    Read this part <span aria-hidden="true">↗</span>
  </span>
);

const Flow = ({ label, steps, removed }: { label: string; steps: string[]; removed?: string }) => (
  <div>
    <span className="mb-[5px] block text-[10px] font-semibold text-[#5d5f64]">{label}</span>
    <div className="flex items-center gap-[5px] text-[11px] font-semibold">
      {steps.map((step, index) => (
        <span key={step} className="flex items-center gap-[5px]">
          {index > 0 ? <span aria-hidden="true">→</span> : null}
          <span className={`whitespace-nowrap rounded-[4px] border px-[7px] py-[4px] ${step === removed ? "border-[#d90000] bg-[#d90000] text-white" : "border-[#1b1c1e] bg-white"}`}>{step}</span>
        </span>
      ))}
    </div>
  </div>
);

const StepPicture = ({ step }: { step: TProjectStory["steps"][number] }) => (
  <div className="relative aspect-video overflow-hidden rounded-[13px] border border-[rgba(255,255,255,0.08)] bg-[#f0f2e9]">
    {step.flow ? (
      <div className="flex h-full flex-col justify-center gap-[12px] px-[12px] text-[#1b1c1e] max-md:items-center">
        <Flow label="Before" steps={step.flow.before} removed={step.flow.removed} />
        <Flow label="After" steps={step.flow.after} />
      </div>
    ) : step.image ? (
      <Image src={step.image} alt="" fill sizes="(min-width: 768px) 240px, 90vw" className="object-cover" />
    ) : null}
  </div>
);

/* Each item draws its own piece of the line, so it always starts at the first dot and ends at the last one. */
const PathItem = ({ mark, children }: { mark: ReactNode; children: ReactNode }) => (
  <li className="relative grid grid-cols-[26px_minmax(0,1fr)] items-center gap-[12px] before:absolute before:-bottom-[11px] before:left-[12px] before:top-0 before:w-[2px] before:bg-[rgba(23,201,240,0.55)] first:before:top-1/2 last:before:bottom-1/2 md:grid-cols-[28px_minmax(0,1fr)] md:gap-[18px] md:before:left-[13px]">
    <span aria-hidden="true" className="relative grid place-items-center">{mark}</span>
    {children}
  </li>
);

const PathText = ({ label, text, href }: { label: string; text: string; href: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`${stepCard} p-[18px_20px] md:flex md:items-end md:justify-between md:gap-[24px]`}>
    <span className="block">
      <span className="mb-[8px] block font-ui-mono text-[11px] uppercase tracking-[.13em] text-[hsl(var(--accent-primary))]">{label}</span>
      <span className="block text-balance text-[15.5px] leading-[1.55] text-[rgba(244,244,245,0.88)]">{text}</span>
    </span>
    <ReadPart className="mt-[10px] inline-block md:mt-0" />
  </a>
);

export const ProjectStory = ({ project, story }: { project: TProject; story: TProjectStory }) => (
  <div className="mt-[10px] grid items-start gap-[28px] lg:grid-cols-[270px_minmax(0,1fr)]">
    <aside className={`${card} p-[22px] lg:top-[32px] lg:[@media(min-height:800px)]:sticky`}>
      <h2 className="font-display text-[40px] font-semibold leading-[1.05] tracking-[-.035em]">{project.title}</h2>
      <dl className="my-[20px] grid grid-cols-2 gap-[14px] lg:grid-cols-1">
        {story.facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[12.5px] text-[rgba(244,244,245,0.55)]">{label}</dt>
            <dd className="mt-[2px] text-[15px] font-medium leading-[1.4]">{value}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mb-[10px] text-[12.5px] text-[rgba(244,244,245,0.55)]">Technologies</h3>
      <ul className="mb-[22px] grid grid-cols-2 gap-[11px] lg:grid-cols-1">
        {story.stack.map((name) => (
          <li key={name} className="flex items-center gap-[11px] text-[14.5px] font-medium">
            <TechIcon name={name} />
            {name}
          </li>
        ))}
      </ul>
      <ProofLinks links={proofLinks(project)} />
    </aside>

    <div className="flex min-w-0 flex-col gap-[28px]">
      <Question start="What is" accent={`${project.title}?`}>
        <Lines lines={story.what} />
      </Question>

      <div className="grid gap-[28px] md:grid-cols-2">
        <Question start="What can it" accent="do?">
          <ul className={list}>
            {story.features.map((feature) => (
              <li key={feature} className="grid grid-cols-[24px_minmax(0,1fr)] items-center">
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-[hsl(var(--accent-primary))]" />
                {feature}
              </li>
            ))}
          </ul>
        </Question>

        <Question start="Who" accent="uses it?">
          <ol className={list}>
            {story.users.map(({ role, does }, index) => (
              <li key={role} className={story.users.length > 1 ? "grid grid-cols-[24px_minmax(0,1fr)]" : ""}>
                {story.users.length > 1 ? <span aria-hidden="true" className="font-semibold text-[hsl(var(--accent-primary))]">{index + 1}.</span> : null}
                <span>
                  <strong className="font-semibold text-[#f4f4f5]">{role}</strong> {does}
                </span>
              </li>
            ))}
          </ol>
        </Question>
      </div>

      <Question start={story.solo ? "How did I" : "How did we"} accent="build it?" hint="Click any part to open it in the case study.">
        <ol className="flex flex-col gap-[11px]">
          {story.steps.map((step, index) => (
            <PathItem
              key={step.title}
              mark={
                <span className="grid h-[26px] w-[26px] place-items-center rounded-full border-[1.5px] border-[hsl(var(--accent-primary))] bg-[#0a0a0a] font-display text-[13px] font-semibold text-[hsl(var(--accent-primary))] md:h-[28px] md:w-[28px]">
                  {index + 1}
                </span>
              }
            >
              <a
                href={storySectionHref(story.id, step.section)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${stepCard} p-[10px] md:grid md:grid-cols-[232px_minmax(0,1fr)] md:items-center md:gap-[20px]`}
              >
                <StepPicture step={step} />
                <span className="block p-[14px_8px_8px] md:p-0 md:pr-[12px]">
                  <span className="block text-balance font-display text-[18px] font-semibold leading-[1.25] tracking-[-.012em]">{step.title}</span>
                  <span className="mb-[9px] mt-[6px] block text-balance text-[14px] leading-[1.5] text-[rgba(244,244,245,0.68)]">{step.text}</span>
                  <ReadPart />
                </span>
              </a>
            </PathItem>
          ))}
          <PathItem mark={<span className="h-[14px] w-[14px] rounded-full bg-[hsl(var(--accent-primary))]" />}>
            <PathText label="The result" text={story.result.text} href={storySectionHref(story.id, story.result.section)} />
          </PathItem>
        </ol>
      </Question>
    </div>
  </div>
);
