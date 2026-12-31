import { caseStudyHref } from "@/modules/case-studies/data/caseStudies";
import type { TProject } from "@/modules/projects/data/projects";

type TProof = { label: string; href: string };

export const proofLinks = (project: TProject): TProof[] =>
  (
    [
      { label: "Live application", href: project.live },
      { label: "Demo", href: project.demo },
      { label: "Walkthrough", href: project.video },
      { label: "GitHub frontend", href: project.repo },
      { label: "GitHub backend", href: project.serverRepo },
      { label: "API", href: project.api },
      { label: "Case study", href: caseStudyHref(project.id) },
    ] as { label: string; href?: string }[]
  ).filter((link): link is TProof => Boolean(link.href));

export const ProofLinks = ({ links }: { links: TProof[] }) => (
  <div className="flex flex-col gap-[8px]">
    {links.map((link, index) => (
      <a
        key={link.label}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-between gap-2 rounded-full border px-[16px] py-[10px] text-[13px] font-semibold transition-colors ${index === 0 ? "border-[hsl(var(--accent-primary))] bg-[hsl(var(--accent-primary))] text-[#04252d] hover:bg-[#5fe0f7]" : "border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.04)] hover:border-[rgba(23,201,240,0.5)] hover:bg-[rgba(23,201,240,0.08)]"}`}
      >
        {link.label} <span aria-hidden="true">↗</span>
      </a>
    ))}
  </div>
);
