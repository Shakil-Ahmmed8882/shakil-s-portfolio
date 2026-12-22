import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { projects, selectedWork } from "@/modules/projects/data/projects";

export const SelectedWorkV4 = () => (
  <ParallaxSection id="selected-work" className="py-10 md:py-10">
    <div>
      <h2 className="font-display text-[clamp(34px,7vw,54px)] font-semibold leading-[1.12] tracking-[-.035em]">
        {content.selectedWork.title} <span className="text-[hsl(var(--accent-primary))]">{content.selectedWork.titleAccent}</span>
      </h2>
      <p className="mt-3 max-w-[620px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
        {content.selectedWork.description}
      </p>
      <div className="mt-[28px] grid grid-cols-1 gap-[16px] md:grid-cols-2">
        {selectedWork.map(({ id, status }) => {
          const project = projects.find((item) => item.id === id);
          if (!project) return null;
          return (
            <article key={id} className="flex min-w-0 flex-col gap-3 rounded-[24px] border border-[rgba(255,255,255,0.09)] bg-[rgba(16,17,19,0.9)] p-[26px] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <h3 className="font-display text-[23px] font-semibold leading-[1.25] tracking-tight">{project.title}</h3>
              <p className="text-[14px] leading-[1.65] text-[rgba(244,244,245,0.68)]">{project.description}</p>
              {status ? <p className="mt-auto text-[12px] leading-relaxed text-[rgba(244,244,245,0.6)]">{status}</p> : null}
              {project.repo ? (
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <a href={`#project-${project.id}`} className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.14)] px-[12px] py-[7px] text-[12px] font-semibold text-[rgba(244,244,245,0.85)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                    {content.selectedWork.detailsLabel}
                  </a>
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-[hsl(var(--accent-primary))] px-[12px] py-[7px] text-[12px] font-semibold text-[hsl(var(--accent-primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                    {content.selectedWork.githubLabel}{project.serverRepo ? " (frontend)" : ""}
                  </a>
                  {project.serverRepo ? (
                    <a href={project.serverRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full border border-[hsl(var(--accent-primary))] px-[12px] py-[7px] text-[12px] font-semibold text-[hsl(var(--accent-primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                      {content.selectedWork.githubLabel} (backend)
                    </a>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
      <div className="mt-7 flex justify-center">
        <a href="#projects" className="inline-flex items-center rounded-full border border-[rgba(255,255,255,0.14)] px-[22px] py-3 text-[14px] font-semibold text-[hsl(var(--accent-primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          {content.selectedWork.exploreLabel}
        </a>
      </div>
    </div>
  </ParallaxSection>
);
