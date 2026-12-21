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
        {selectedWork.map(({ id, category, status }) => {
          const project = projects.find((item) => item.id === id);
          if (!project) return null;
          return (
            <article key={id} className="foam-card flex min-w-0 flex-col gap-3 p-[20px]">
              <p className="font-ui-mono text-[11px] leading-relaxed uppercase tracking-[.08em] text-[hsl(var(--accent-primary))]">{category}</p>
              <h3 className="font-display text-[21px] font-semibold leading-[1.25] tracking-tight">{project.title}</h3>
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
      <a href="#projects" className="mt-6 inline-flex items-center rounded-full border border-[rgba(255,255,255,0.14)] px-5 py-3 text-[14px] font-semibold text-[hsl(var(--accent-primary))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        {content.selectedWork.exploreLabel}
      </a>
    </div>
  </ParallaxSection>
);
