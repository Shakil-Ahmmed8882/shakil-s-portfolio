"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { projectPreviewIds } from "@/modules/projects/data/previews";
import type { TProject } from "@/modules/projects/data/projects";
import type { TProjectDetail } from "@/modules/projects/data/projectDetails";
import { TechIcon } from "./TechIcon";

// Local review only: the draft case study is not part of the production bundle.
const DraftCaseStudy =
  process.env.NODE_ENV === "production"
    ? null
    : dynamic(() => import("./DraftCaseStudy").then((module) => module.DraftCaseStudy));

const SLIDE_MS = 520;
const card =
  "rounded-[22px] border border-[rgba(255,255,255,0.09)] bg-[rgba(18,19,21,0.9)] p-[22px_24px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";
const h3 = "mb-[12px] font-display text-[17px] font-semibold leading-[1.2] tracking-[-.01em]";

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-[10px]">
    {items.map((item) => (
      <li key={item} className="relative pl-[18px] text-[14px] leading-[1.55] text-[rgba(244,244,245,0.82)]">
        <span aria-hidden="true" className="absolute left-0 top-[.62em] h-[6px] w-[6px] rounded-full bg-[hsl(var(--accent-primary))] opacity-85" />
        {item}
      </li>
    ))}
  </ul>
);

const coverSource = (project: TProject) => {
  if (projectPreviewIds.includes(project.id)) return `/project-previews/${project.id}.png`;
  if (project.image && !project.image.endsWith("/preview-pending.svg")) return project.image;
  return undefined;
};

type TProof = { label: string; href: string };
const proofLinks = (project: TProject): TProof[] =>
  (
    [
      { label: "Live application", href: project.live },
      { label: "Demo", href: project.demo },
      { label: "Walkthrough", href: project.video },
      { label: "GitHub frontend", href: project.repo },
      { label: "GitHub backend", href: project.serverRepo },
      { label: "API", href: project.api },
    ] as { label: string; href?: string }[]
  ).filter((link): link is TProof => Boolean(link.href));

const Cover = ({ project, detail }: { project: TProject; detail: TProjectDetail }) => {
  const source = coverSource(project);
  const [failed, setFailed] = useState(false);
  if (source && !failed) {
    return (
      <div className="relative h-[260px] overflow-hidden rounded-[22px] border border-[rgba(255,255,255,0.09)] bg-[#111] md:h-[340px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={source} alt={`${project.title} screenshot`} onError={() => setFailed(true)} className="h-full w-full object-cover object-top" />
      </div>
    );
  }
  return (
    <div className="relative flex h-[220px] flex-col items-center justify-center gap-[8px] rounded-[22px] border border-[rgba(255,255,255,0.09)] bg-[linear-gradient(160deg,#0e1a1f,#0b1215)] md:h-[300px]">
      <span aria-hidden="true" className="absolute left-[18px] top-[14px] flex gap-[5px]">
        <i className="h-[7px] w-[7px] rounded-full bg-[rgba(255,255,255,0.2)]" />
        <i className="h-[7px] w-[7px] rounded-full bg-[rgba(255,255,255,0.2)]" />
        <i className="h-[7px] w-[7px] rounded-full bg-[rgba(255,255,255,0.2)]" />
      </span>
      <span aria-hidden="true" className="font-display text-[56px] font-semibold leading-none tracking-[-.02em] text-[rgba(23,201,240,0.75)]">
        {project.title.split(" ").filter((word) => /^[A-Za-z0-9]/.test(word)).map((word) => word[0]).join("").slice(0, 2)}
      </span>
      <span className="font-ui-mono text-[10px] uppercase tracking-[.16em] text-[rgba(244,244,245,0.4)]">
        {detail.confidential ? "Confidential, no screenshots" : project.inDevelopment ? "In development" : "Screenshot pending"}
      </span>
    </div>
  );
};

const ProofCard = ({ links }: { links: TProof[] }) =>
  links.length === 0 ? null : (
    <div className={card}>
      <h3 className={h3}>References</h3>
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
    </div>
  );

const GlanceCard = ({ project, detail }: { project: TProject; detail: TProjectDetail }) => (
  <div className={card}>
    <h3 className={h3}>At a glance</h3>
    <dl className="flex flex-col gap-[10px] text-[13px]">
      <div className="flex justify-between gap-4">
        <dt className="text-[rgba(244,244,245,0.5)]">Role</dt>
        <dd className="text-right font-medium">{detail.role}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="text-[rgba(244,244,245,0.5)]">Category</dt>
        <dd className="text-right font-medium">{project.label}</dd>
      </div>
    </dl>
  </div>
);

const StackCard = ({ stack }: { stack: string[] }) => (
  <div className={card}>
    <h3 className={h3}>Technology stack</h3>
    <ul className="flex flex-col gap-[11px]">
      {stack.map((name) => (
        <li key={name} className="flex items-center gap-[11px] text-[13.5px] font-medium">
          <TechIcon name={name} />
          {name}
        </li>
      ))}
    </ul>
  </div>
);

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className={card}>
    <h3 className={h3}>{title}</h3>
    {children}
  </section>
);

type TDrawerProps = {
  project: TProject;
  detail: TProjectDetail;
  exiting: boolean;
  onRequestClose: () => void;
  onExited: () => void;
};

export const ProjectDrawer = ({ project, detail, exiting, onRequestClose, onExited }: TDrawerProps) => {
  const [shown, setShown] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);
  const reduced = useRef(false);

  // Slide in from the bottom on mount. Scroll is locked on <html>; the stable scrollbar gutter keeps the page from shifting.
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    opener.current = document.activeElement;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    // The page uses Lenis smooth scrolling, which swallows the mouse wheel. Pause it while the drawer is open.
    window.dispatchEvent(new CustomEvent("portfolio-modal-scroll", { detail: "stop" }));
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), reduced.current ? 0 : SLIDE_MS);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(focusTimer);
      root.style.overflow = previousOverflow;
      window.dispatchEvent(new CustomEvent("portfolio-modal-scroll", { detail: "start" }));
      if (opener.current instanceof HTMLElement) opener.current.focus({ preventScroll: true });
    };
  }, []);

  // Slide out, then tell the parent to unmount.
  useEffect(() => {
    if (!exiting) return;
    setShown(false);
    const timer = window.setTimeout(onExited, reduced.current ? 0 : SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [exiting, onExited]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onRequestClose();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = rootRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const links = proofLinks(project);
  const pill = project.sub && !detail.confidential ? `${project.label} · ${project.sub}` : project.label;
  const slide = reduced.current ? "none" : `transform ${SLIDE_MS}ms cubic-bezier(0.32, 0.72, 0, 1)`;

  const drawer = (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
      onKeyDown={onKeyDown}
      data-lenis-prevent
      className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain shadow-[0_-30px_80px_rgba(0,0,0,0.6)]"
      style={{ background: '#0A0A0A url("/tile.svg") 0 0 repeat', transform: shown ? "translateY(0)" : "translateY(100%)", transition: slide, willChange: "transform" }}
    >
      <div className="sticky top-0 z-20 h-0">
        <div className="flex justify-end px-[20px] pt-[20px] md:px-[32px] md:pt-[24px]">
          <button
            ref={closeRef}
            type="button"
            onClick={onRequestClose}
            aria-label="Close project details"
            className="group grid h-[56px] w-[56px] place-items-center rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(18,19,21,0.85)] text-[rgba(244,244,245,0.9)] backdrop-blur-md transition-all duration-300 ease-out hover:scale-110 hover:border-[hsl(var(--accent-primary))] hover:bg-[hsl(var(--accent-primary))] hover:text-[#04252d] hover:shadow-[0_0_28px_rgba(23,201,240,0.45)] focus-visible:scale-110 focus-visible:border-[hsl(var(--accent-primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--accent-primary))] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090a0b] active:scale-95"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="transition-transform duration-300 ease-out group-hover:rotate-90 group-focus-visible:rotate-90">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="relative z-10 mx-auto flex w-full max-w-[1140px] flex-col gap-[14px] px-[20px] pb-[80px] pt-[40px] md:px-[32px]"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? "translateY(0)" : "translateY(24px)",
          transition: reduced.current ? "none" : "opacity 420ms ease 160ms, transform 520ms cubic-bezier(0.32, 0.72, 0, 1) 120ms",
        }}
      >
        <button
          type="button"
          onClick={onRequestClose}
          className="inline-flex items-center gap-[8px] self-start rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(255,255,255,0.04)] py-[7px] pl-[11px] pr-[14px] text-[13px] font-semibold text-[rgba(244,244,245,0.8)] transition-colors hover:border-[rgba(23,201,240,0.5)] hover:text-[hsl(var(--accent-primary))]"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Back to projects
        </button>

        <header className="mb-[8px] mt-[14px]">
          <h2 className="font-display text-[38px] font-semibold leading-[1.12] tracking-[-.035em] md:text-[54px]">{project.title}</h2>
          <div className="mt-[14px] flex flex-wrap gap-[8px]">
            <span className="rounded-full border border-[rgba(23,201,240,0.4)] px-[11px] py-[4px] font-ui-mono text-[10.5px] uppercase tracking-[.07em] text-[hsl(var(--accent-primary))]">{pill}</span>
            <span className="rounded-full border border-[rgba(255,255,255,0.16)] px-[11px] py-[4px] font-ui-mono text-[10.5px] uppercase tracking-[.07em] text-[rgba(244,244,245,0.75)]">{detail.role}</span>
            {project.inDevelopment && (
              <span className="rounded-full border border-[rgba(255,200,87,0.3)] bg-[rgba(255,200,87,0.08)] px-[11px] py-[4px] font-ui-mono text-[10.5px] uppercase tracking-[.07em] text-[#ffc857]">In development</span>
            )}
          </div>
          <p className="mt-[16px] max-w-[680px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">{detail.overview}</p>
        </header>

        <div className="grid items-start gap-[14px] lg:grid-cols-[minmax(0,1fr)_290px]">
          <div className="flex min-w-0 flex-col gap-[14px]">
            <Cover project={project} detail={detail} />
            <div className="flex flex-col gap-[14px] lg:hidden">
              <ProofCard links={links} />
              <GlanceCard project={project} detail={detail} />
            </div>
            <Section title="Business problem">
              <p className="text-[14.5px] leading-[1.65] text-[rgba(244,244,245,0.68)]">{detail.problem}</p>
            </Section>
            <Section title="My contributions">
              <Bullets items={detail.contributions} />
            </Section>
            {detail.decisions && (
              <Section title="Engineering decisions">
                <Bullets items={detail.decisions} />
              </Section>
            )}
            {detail.architecture && (
              <Section title="Architecture overview">
                <div className="flex flex-col items-stretch gap-[6px] md:flex-row md:items-center md:gap-[8px]">
                  {detail.architecture.map((node, index) => (
                    <div key={node} className="flex flex-col items-center gap-[6px] md:contents">
                      <div className="w-full rounded-[12px] border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-[8px] py-[10px] text-center text-[12px] font-medium md:flex-1">{node}</div>
                      {index < detail.architecture!.length - 1 && (
                        <span aria-hidden="true" className="text-[14px] text-[hsl(var(--accent-primary))]">
                          <span className="md:hidden">↓</span>
                          <span className="hidden md:inline">→</span>
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-[10px] text-[11.5px] text-[rgba(244,244,245,0.5)]">Simplified conceptual flow.</p>
              </Section>
            )}
            <div className="lg:hidden">
              <StackCard stack={detail.stack} />
            </div>
            <Section title="Current status">
              <p className="text-[14.5px] leading-[1.65] text-[rgba(244,244,245,0.68)]">{detail.status}</p>
              {detail.credit && <p className="mt-[8px] text-[14.5px] leading-[1.65] text-[rgba(244,244,245,0.68)]">{detail.credit}</p>}
            </Section>
            {detail.caseStudy?.published && detail.caseStudy.url && (
              <Section title="Case study">
                <p className="font-display text-[20px] font-semibold">{detail.caseStudy.title}</p>
                {detail.caseStudy.excerpt && <p className="mt-[6px] text-[14px] leading-[1.6] text-[rgba(244,244,245,0.68)]">{detail.caseStudy.excerpt}</p>}
                <a href={detail.caseStudy.url} className="mt-[12px] inline-flex rounded-full border border-[rgba(255,255,255,0.16)] px-[16px] py-[9px] text-[13px] font-semibold hover:border-[rgba(23,201,240,0.5)]">Read case study ↗</a>
              </Section>
            )}
            {DraftCaseStudy && project.id === "content-automation" && <DraftCaseStudy />}
          </div>

          <aside className="hidden flex-col gap-[14px] lg:sticky lg:top-[96px] lg:flex">
            <ProofCard links={links} />
            <GlanceCard project={project} detail={detail} />
            <StackCard stack={detail.stack} />
          </aside>
        </div>
      </div>
    </div>
  );

  return createPortal(drawer, document.body);
};
