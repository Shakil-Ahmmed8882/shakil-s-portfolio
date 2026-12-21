"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { projectPreviewIds } from "@/modules/projects/data/previews";
import { projects, selectedWork } from "@/modules/projects/data/projects";
import type { TProject } from "@/modules/projects/data/projects";

const projectSubtitle =
  "Company, client, personal and course work, each labelled honestly.";

const realProjectImage = (project: TProject) => {
  if (!project.image || project.image.endsWith("/preview-pending.svg")) {
    return undefined;
  }
  return project.image;
};

const ProjectPreview = ({ project, active }: { project: TProject; active: boolean }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [canAnimate, setCanAnimate] = useState(false);
  const [imageLayout, setImageLayout] = useState({ width: 0, height: 0, travel: 0 });
  const pagePreview = projectPreviewIds.includes(project.id)
    ? `/project-previews/${project.id}.png`
    : undefined;
  const fallbackImage = realProjectImage(project);
  const [imageSource, setImageSource] = useState<string | undefined>(
    () => pagePreview ?? fallbackImage,
  );

  const updateImageLayout = (image: HTMLImageElement) => {
    const frame = frameRef.current;
    if (!frame || !image.naturalWidth || !image.naturalHeight) return;

    const scale = Math.max(
      frame.clientWidth / image.naturalWidth,
      frame.clientHeight / image.naturalHeight,
    );
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    setImageLayout({
      width,
      height,
      travel: Math.max(0, height - frame.clientHeight),
    });
  };

  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanAnimate(hover.matches && !reducedMotion.matches);
    update();
    hover.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      hover.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new ResizeObserver(() => {
      const image = imageRef.current;
      if (image?.complete) updateImageLayout(image);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [imageSource]);

  const isScrolling = active && canAnimate && imageLayout.travel > 0;
  const initialLetters = project.title
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  const handleImageError = () => {
    setImageSource((current) =>
      current && current !== fallbackImage ? fallbackImage : undefined,
    );
    setImageLayout({ width: 0, height: 0, travel: 0 });
  };

  return (
    <div
      ref={frameRef}
      className="relative h-[190px] overflow-hidden rounded-[14px] border border-[rgba(255,255,255,0.08)] bg-[#111]"
    >
      {imageSource ? (
        <Image
          ref={imageRef}
          src={imageSource}
          alt=""
          aria-hidden="true"
          width={1200}
          height={3000}
          sizes="(max-width: 768px) 100vw, 50vw"
          loading="lazy"
          unoptimized
          onLoad={(event) => updateImageLayout(event.currentTarget)}
          onError={handleImageError}
          className="absolute top-0"
          style={{
            left: imageLayout.width ? "50%" : "0",
            width: imageLayout.width ? `${imageLayout.width}px` : "100%",
            height: imageLayout.height ? `${imageLayout.height}px` : "100%",
            transform: imageLayout.width
              ? `translateX(-50%) translateY(${isScrolling ? -imageLayout.travel : 0}px)`
              : "translateY(0px)",
            transition: canAnimate
              ? isScrolling
                ? "transform 8s cubic-bezier(0.4, 0, 0.2, 1)"
                : "transform 300ms ease-out"
              : "none",
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="relative flex h-full flex-col items-center justify-center gap-[8px] bg-[linear-gradient(135deg,rgba(23,201,240,0.1),rgba(255,255,255,0.02))]"
        >
          <span className="absolute left-[12px] top-[10px] flex gap-[5px]">
            <i className="h-[7px] w-[7px] rounded-full bg-[rgba(255,255,255,0.2)]" />
            <i className="h-[7px] w-[7px] rounded-full bg-[rgba(255,255,255,0.2)]" />
            <i className="h-[7px] w-[7px] rounded-full bg-[rgba(255,255,255,0.2)]" />
          </span>
          <span className="font-display text-[44px] font-semibold leading-none tracking-[-.02em] text-[rgba(23,201,240,0.8)]">
            {initialLetters}
          </span>
          <span className="font-ui-mono text-[10px] leading-[normal] tracking-[.14em] text-[rgba(244,244,245,0.4)] uppercase">
            {project.label === "In development"
              ? "In development"
              : "Preview coming soon"}
          </span>
        </div>
      )}
    </div>
  );
};

const projectLinks = (project: TProject) =>
  [
    { label: content.projects.liveLabel, href: project.live },
    { label: content.projects.demoLabel, href: project.demo },
    { label: content.projects.videoLabel, href: project.video },
    { label: content.projects.repoLabel, href: project.repo },
    { label: "Server", href: project.serverRepo },
    { label: content.projects.apiLabel, href: project.api },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

const ProjectCard = ({ project }: { project: TProject }) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const inDevelopment = project.label === "In development";
  const links = projectLinks(project);
  const isSelected = selectedWork.some(({ id }) => id === project.id);

  return (
    <article
      id={`project-${project.id}`}
      tabIndex={0}
      aria-label={project.title}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className={`foam-card scroll-mt-28 flex h-full min-w-0 flex-col gap-[14px] p-[14px] ${inDevelopment ? "foam-card--dashed" : ""}`}
    >
      <ProjectPreview project={project} active={hovered || focused} />
      <div className="flex min-w-0 flex-1 flex-col gap-[10px] px-[6px] pb-[6px]">
        <div className="flex items-center justify-between gap-[8px]">
          <h3 className="min-w-0 font-display text-[19px] font-semibold leading-[normal] tracking-[-.01em]">
            {project.title}
          </h3>
          <span
            className={`shrink-0 whitespace-nowrap rounded-full border px-[9px] py-[3px] font-ui-mono text-[9.5px] leading-[normal] tracking-[.1em] uppercase ${inDevelopment ? "border-[rgba(255,200,87,0.3)] bg-[rgba(255,200,87,0.1)] text-[#ffc857]" : "border-[rgba(23,201,240,0.3)] bg-[rgba(23,201,240,0.12)] text-[hsl(var(--accent-primary))]"}`}
          >
            {project.label}
          </span>
        </div>

        <p
          className="text-[13.5px] leading-[1.6] text-[rgba(244,244,245,0.68)]"
          style={isSelected ? undefined : { display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}
        >
          {project.description}
        </p>

        {project.contribution && (
          <p className="text-[12.5px] leading-[1.45] text-[hsl(var(--accent-primary))]">
            {project.contribution}
          </p>
        )}

        {project.tech.length > 0 && (
          <ul className="flex flex-wrap gap-[6px]">
            {project.tech.slice(0, 4).map((technology) => (
              <li
                key={technology}
                className="whitespace-nowrap rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.05)] px-[10px] py-[4px] text-[11px] leading-[normal] text-[rgba(244,244,245,0.75)]"
              >
                {technology}
              </li>
            ))}
            {project.tech.length > 4 && (
              <li className="whitespace-nowrap rounded-full border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.05)] px-[10px] py-[4px] text-[11px] leading-[normal] text-[rgba(244,244,245,0.75)]">
                +{project.tech.length - 4}
              </li>
            )}
          </ul>
        )}

        {links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-[8px]">
            {links.map((link, index) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-[4px] rounded-full border px-[12px] py-[6px] text-[12px] font-semibold leading-[normal] whitespace-nowrap ${index === 0 ? "border-[hsl(var(--accent-primary))] bg-[hsl(var(--accent-primary))] text-[#04181c]" : "border-[rgba(255,255,255,0.14)] text-[rgba(244,244,245,0.85)]"}`}
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export const ProjectsV4 = () => (
  <ParallaxSection
    id="projects"
    className="py-[40px] md:py-[40px]"
  >
    <div>
      <p className="foam-eyebrow">{content.projects.eyebrow}</p>
      <h2 className="mt-[16px] font-display text-[54px] font-semibold leading-[1.12] tracking-[-.035em]">
        Featured <span className="text-[hsl(var(--accent-primary))]">projects.</span>
      </h2>
      <p className="mt-[12px] max-w-[620px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
        {projectSubtitle}
      </p>

      <div className="mt-[34px] grid grid-cols-1 gap-[16px] md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  </ParallaxSection>
);
