import { content } from "@/config/content";
import { projects } from "../data/projects";
import { ProjectCard } from "../ProjectsSection/ProjectCard";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { SectionHeader } from "@/modules/shared/ui/SectionHeader";

type Mode = "v1" | "v2" | "v3";
export const ProjectsVariant = ({ mode }: { mode: Mode }) => (
  <ParallaxSection id="projects" ghostTitle={content.ghost.projects}>
    <SectionHeader eyebrow={content.projects.eyebrow} title={content.projects.title} subtitle={content.projects.subtitle} />
    {mode === "v1" && <div className="mt-10 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>}
    {mode === "v2" && <div className="mt-10 grid gap-5 md:grid-cols-2">{projects.map((project, index) => <div key={project.id} className={index === 0 ? "md:col-span-2" : ""}><ProjectCard project={project} index={index} layout={index === 0 ? "horizontal" : "vertical"} /></div>)}</div>}
    {mode === "v3" && <div className="mt-10 space-y-5">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} layout="horizontal" />)}</div>}
  </ParallaxSection>
);
