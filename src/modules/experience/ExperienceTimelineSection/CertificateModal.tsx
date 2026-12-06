"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X } from "lucide-react";
import { content } from "@/config/content";
import type { TCertificate } from "../data/experiences";

export const CertificateModal = ({ certificate, onClose }: { certificate: TCertificate; onClose: () => void }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [showThumbnail, setShowThumbnail] = useState(false);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("portfolio-modal-scroll", { detail: "stop" }));
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); onClose(); return; }
      if (event.key !== "Tab") return;
      const elements = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
      if (!elements.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = oldOverflow;
      window.dispatchEvent(new CustomEvent("portfolio-modal-scroll", { detail: "start" }));
      previous?.focus();
    };
  }, [onClose]);
  if (typeof document === "undefined") return null;
  const previewUrl = certificate.href.replace(/\/view(?:\?.*)?$/, "/preview");
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/85 p-3 backdrop-blur-sm md:p-8" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title" className="glass-card flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-border/60 p-4">
          <div><h2 id="certificate-modal-title" className="font-display text-lg font-semibold">{certificate.title}</h2><p className="text-xs text-muted-foreground">{certificate.issuer} · {certificate.year}</p></div>
          <div className="flex items-center gap-2">
            {!previewFailed && <button type="button" onClick={() => setShowThumbnail((value) => !value)} className="rounded-lg px-2 py-1 text-xs text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{showThumbnail ? content.experience.certificates.viewPreview : content.experience.certificates.viewThumbnail}</button>}
            <button ref={closeRef} type="button" onClick={onClose} aria-label={content.experience.certificates.close} className="rounded-lg p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><X size={18} /></button>
          </div>
        </div>
        <div className="relative min-h-[320px] flex-1 bg-background">
          <Image src={certificate.logo} alt={certificate.title} fill sizes="(max-width: 768px) 100vw, 800px" className="object-contain p-8" />
          {!previewFailed && !showThumbnail && <iframe title={certificate.title} src={previewUrl} tabIndex={-1} loading="lazy" onError={() => setPreviewFailed(true)} className="relative h-[60vh] min-h-[320px] w-full border-0" />}
        </div>
        <div className="border-t border-border/60 p-4 text-sm"><p className="mb-2 text-muted-foreground">{certificate.detail}</p><a href={certificate.href} className="font-medium text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{content.experience.certificates.openOriginal}</a></div>
      </div>
    </div>,
    document.body,
  );
};
