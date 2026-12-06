"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { TProject } from "../data/projects";
import { projectPreviewIds } from "../data/previews";

export const ProjectPreview = ({ project, active }: { project: TProject; active: boolean }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState(project.preview ?? (projectPreviewIds.includes(project.id) ? `/project-previews/${project.id}.png` : undefined));
  const [travel, setTravel] = useState(0);
  const [motionAllowed, setMotionAllowed] = useState(false);
  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(hover.matches && !reduced.matches);
    update();
    hover.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => { hover.removeEventListener("change", update); reduced.removeEventListener("change", update); };
  }, []);
  const updateTravel = (image: HTMLImageElement) => {
    const frame = frameRef.current;
    if (!frame) return;
    setTravel(Math.max(0, image.getBoundingClientRect().height - frame.getBoundingClientRect().height));
  };
  const isScrolling = Boolean(active && motionAllowed && preview && travel > 0);
  return (
    <div ref={frameRef} className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border/40 bg-card grid-pattern">
      {preview ? (
        <Image src={preview} alt={project.title} width={1200} height={3000} loading="lazy" unoptimized
          onLoad={(event) => updateTravel(event.currentTarget)}
          onError={() => setPreview(undefined)}
          className="absolute left-0 top-0 h-auto w-full"
          style={{ transform: isScrolling ? `translateY(-${travel}px)` : "translateY(0)", transition: isScrolling ? "transform 8s cubic-bezier(0.4, 0, 0.2, 1)" : "transform 300ms ease-out" }}
        />
      ) : project.image ? (
        <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" loading="lazy" className="object-cover" />
      ) : <div className="absolute inset-0 grid-pattern" aria-label={project.title} />}
    </div>
  );
};
