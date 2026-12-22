"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { projectPreviewIds } from "@/modules/projects/data/previews";
import { projects } from "@/modules/projects/data/projects";
import type { TProject } from "@/modules/projects/data/projects";
import { projectDetailById } from "@/modules/projects/data/projectDetails";
import { ProjectDrawer } from "@/modules/projects/detail/ProjectDrawer";

const projectSubtitle =
  "Company, client, personal and course work, each labelled honestly.";

const realProjectImage = (project: TProject) => {
  if (!project.image || project.image.endsWith("/preview-pending.svg")) {
    return undefined;
  }
  return project.image;
};

const ProjectPreview = ({ project, active, className = "h-[190px]" }: { project: TProject; active: boolean; className?: string }) => {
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
    .filter((word) => /^[A-Za-z0-9]/.test(word))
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
      className={`relative shrink-0 overflow-hidden rounded-[14px] border border-[rgba(255,255,255,0.08)] bg-[#111] ${className}`}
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
            maxWidth: "none",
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
            {project.inDevelopment ? "In development" : "Preview coming soon"}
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

type TCardSize = "large" | "side" | "grid";

const cardClass =
  "scroll-mt-28 flex min-w-0 flex-col rounded-[22px] border border-[rgba(255,255,255,0.09)] bg-[rgba(18,19,21,0.9)] p-[14px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";

const previewClass: Record<TCardSize, string> = {
  large: "h-[220px] md:h-[300px]",
  side: "h-[200px] md:h-[250px]",
  grid: "h-[140px]",
};

const ProjectCard = ({ project, size, onOpen }: { project: TProject; size: TCardSize; onOpen: (id: string) => void }) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const links = projectLinks(project);
  const canOpen = projectDetailById(project.id)?.published === true;
  const pillText = project.sub ? `${project.label} · ${project.sub}` : project.label;
  const titleClass = size === "large" ? "text-[24px]" : size === "side" ? "text-[20px]" : "text-[17px]";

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
      onClick={(event) => {
        if (canOpen && !(event.target as HTMLElement).closest("a, button")) onOpen(project.id);
      }}
      onKeyDown={(event) => {
        if (canOpen && event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onOpen(project.id);
        }
      }}
      className={`${cardClass} ${canOpen ? "cursor-pointer transition-colors hover:border-[rgba(23,201,240,0.28)]" : ""} h-full gap-[12px]`}
    >
      <ProjectPreview project={project} active={hovered || focused} className={previewClass[size]} />
      <div className={`flex min-w-0 flex-1 flex-col gap-[9px] px-[6px] pb-[4px]`}>
        <h3 className={`font-display font-semibold leading-[1.25] tracking-[-.01em] ${titleClass}`}>{project.title}</h3>
        <span
          className={`self-start whitespace-nowrap rounded-full border px-[9px] py-[3px] font-ui-mono text-[9.5px] leading-[normal] tracking-[.07em] uppercase ${project.inDevelopment ? "border-[rgba(255,200,87,0.3)] bg-[rgba(255,200,87,0.08)] text-[#ffc857]" : "border-[rgba(23,201,240,0.4)] text-[hsl(var(--accent-primary))]"}`}
        >
          {pillText}
        </span>
        <p className="text-[13px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
          {project.description}
        </p>
        {links.length === 0 && project.note && (
          <p className="mt-auto pt-[4px] text-[12px] text-[rgba(244,244,245,0.55)]">{project.note}</p>
        )}
        {(links.length > 0 || canOpen) && (
          <div className={`${links.length === 0 && project.note ? "" : "mt-auto"} flex flex-wrap gap-[8px] pt-[4px]`}>
            {links.map((link, index) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-[4px] whitespace-nowrap rounded-full border px-[12px] py-[6px] text-[12px] font-semibold leading-[normal] ${index === 0 ? "border-[hsl(var(--accent-primary))] bg-[hsl(var(--accent-primary))] text-[#04252d]" : "border-[rgba(255,255,255,0.16)] bg-[rgba(255,255,255,0.04)] text-[rgba(244,244,245,0.9)]"}`}
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
            {canOpen && (
              <button
                type="button"
                onClick={() => onOpen(project.id)}
                className="inline-flex items-center gap-[4px] whitespace-nowrap rounded-full border border-[rgba(23,201,240,0.4)] px-[12px] py-[6px] text-[12px] font-semibold leading-[normal] text-[hsl(var(--accent-primary))] transition-colors hover:bg-[rgba(23,201,240,0.1)]"
              >
                Details <span aria-hidden="true">↑</span>
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

const PROJECT_PARAM = "project";

export const ProjectsV4 = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [exiting, setExiting] = useState(false);
  const pushedEntry = useRef(false);

  const openProject = useCallback((id: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set(PROJECT_PARAM, id);
    window.history.pushState(null, "", url);
    pushedEntry.current = true;
    setExiting(false);
    setOpenId(id);
  }, []);

  const requestClose = useCallback(() => {
    if (pushedEntry.current) {
      pushedEntry.current = false;
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete(PROJECT_PARAM);
    window.history.replaceState(null, "", url);
    setExiting(true);
  }, []);

  const finishClose = useCallback(() => {
    setOpenId(null);
    setExiting(false);
  }, []);

  // A shared link (?project=slug) opens the drawer on load. Back and forward open and close it with the same animation.
  useEffect(() => {
    const sync = () => {
      const id = new URLSearchParams(window.location.search).get(PROJECT_PARAM);
      if (id && projectDetailById(id)?.published) {
        setExiting(false);
        setOpenId(id);
      } else {
        pushedEntry.current = false;
        setExiting(true);
      }
    };
    const initial = new URLSearchParams(window.location.search).get(PROJECT_PARAM);
    if (initial && projectDetailById(initial)?.published) setOpenId(initial);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const openProjectData = openId ? projects.find((item) => item.id === openId) : undefined;
  const openDetail = openId ? projectDetailById(openId) : undefined;
  const [featured, ...others] = projects;
  const sideProjects = others.slice(0, 2);
  const moreProjects = others.slice(2);

  return (
    <ParallaxSection id="projects" className="py-[40px] md:py-[40px]">
      <div>
        <h2 className="font-display text-[54px] font-semibold leading-[1.12] tracking-[-.035em]">
          Featured <span className="text-[hsl(var(--accent-primary))]">projects.</span>
        </h2>
        <p className="mt-[12px] max-w-[620px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
          {projectSubtitle}
        </p>

        <div className="mt-[26px] flex flex-col gap-[14px]">
          <ProjectCard project={featured} size="large" onOpen={openProject} />
          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2">
            {sideProjects.map((project) => (
              <ProjectCard key={project.id} project={project} size="side" onOpen={openProject} />
            ))}
          </div>
        </div>

        <p className="mb-[10px] mt-[22px] font-ui-mono text-[11px] leading-[normal] tracking-[.16em] text-[rgba(244,244,245,0.5)] uppercase">
          More projects
        </p>
        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-3">
          {moreProjects.map((project) => (
            <ProjectCard key={project.id} project={project} size="grid" onOpen={openProject} />
          ))}
        </div>
      </div>
      {openProjectData && openDetail && (
        <ProjectDrawer
          key={openProjectData.id}
          project={openProjectData}
          detail={openDetail}
          exiting={exiting}
          onRequestClose={requestClose}
          onExited={finishClose}
        />
      )}
    </ParallaxSection>
  );
};
