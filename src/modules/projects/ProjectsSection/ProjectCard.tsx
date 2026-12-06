"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { TProject } from "../data/projects";
import { ProjectPreview } from "./ProjectPreview";
import { content } from "@/config/content";

type Props = { project: TProject; index: number; layout?: "vertical" | "horizontal" };
export const ProjectCard = ({ project, index, layout = "vertical" }: Props) => {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 25 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 120, damping: 25 });
  const links = [
    { label: content.projects.liveLabel, href: project.live },
    { label: content.projects.demoLabel, href: project.demo },
    { label: content.projects.videoLabel, href: project.video },
    { label: content.projects.frontendLabel, href: project.repo },
    { label: content.projects.backendLabel, href: project.serverRepo },
    { label: content.projects.apiLabel, href: project.api },
  ].filter((link) => Boolean(link.href)).map((link) => ({ label: link.label, href: link.href! }));
  const onMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  return (
    <motion.article tabIndex={0} aria-label={project.title}
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: Math.min(index, 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerMove={onMove}
      onPointerLeave={() => { setHovered(false); mx.set(0); my.set(0); }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      style={{ rotateX: rx, rotateY: ry }}
      className={`glass-card group flex h-full min-w-0 gap-5 rounded-2xl p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${layout === "horizontal" ? "flex-col md:flex-row md:items-center" : "flex-col"}`}
    >
      <div className={layout === "horizontal" ? "w-full shrink-0 md:w-[38%]" : "w-full"}><ProjectPreview project={project} active={hovered || focused} /></div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <span className="w-fit rounded-full border border-primary/30 px-2.5 py-1 text-[10px] uppercase tracking-wider text-primary">{project.label}</span>
        <h3 className="font-display text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        {project.contribution && <p className="text-xs font-medium text-foreground/80">{project.contribution}</p>}
        {project.tech.length > 0 && <ul className="flex flex-wrap gap-1.5">{project.tech.map((item) => <li key={item} className="rounded-full border border-border/60 px-2.5 py-1 text-[10px] text-muted-foreground">{item}</li>)}</ul>}
        {links.length > 0 && <div className="mt-auto flex flex-wrap gap-3 border-t border-border/50 pt-3">{links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium underline-offset-4 hover:text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><ExternalLink size={12} aria-hidden="true" />{link.label}</a>)}</div>}
      </div>
    </motion.article>
  );
};
