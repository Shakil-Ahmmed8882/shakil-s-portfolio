"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Check, X } from "lucide-react";
import { content } from "@/config/content";

export const MessageSentModal = ({ onClose }: { onClose: () => void }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const okRef = useRef<HTMLButtonElement>(null);
  const t = content.contact;

  // Lock the page behind the popup. Lenis smooth scrolling is paused through the shared event.
  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("portfolio-modal-scroll", { detail: "stop" }));
    okRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = previousOverflow;
      window.dispatchEvent(new CustomEvent("portfolio-modal-scroll", { detail: "start" }));
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    // Only two buttons: Tab moves between them and never leaves the popup.
    event.preventDefault();
    const next = document.activeElement === okRef.current ? closeRef : okRef;
    next.current?.focus();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm animate-in fade-in duration-200 motion-reduce:animate-none"
      onKeyDown={onKeyDown}
      onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="message-sent-title"
        aria-describedby="message-sent-text"
        className="relative w-full max-w-[400px] rounded-[22px] border border-[rgba(255,255,255,0.12)] bg-[#121315] px-7 pb-7 pt-9 text-center shadow-[0_30px_80px_rgba(0,0,0,0.6)] animate-in zoom-in-95 duration-200 motion-reduce:animate-none"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.formSuccessClose}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-[rgba(244,244,245,0.6)] transition-colors hover:bg-[rgba(255,255,255,0.08)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[hsl(var(--accent-primary))]"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="mx-auto grid h-[72px] w-[72px] place-items-center rounded-full border border-[hsl(var(--accent-primary)/0.35)] bg-[hsl(var(--accent-primary)/0.12)]">
          <div className="grid h-[46px] w-[46px] place-items-center rounded-full bg-[hsl(var(--accent-primary))] text-[#04252d]">
            <Check size={26} strokeWidth={3} aria-hidden="true" />
          </div>
        </div>

        <h2 id="message-sent-title" className="mt-5 font-display text-[26px] font-semibold leading-tight tracking-[-.02em]">
          {t.formSuccessTitle}
        </h2>
        <p id="message-sent-text" className="mt-2 text-[15px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
          {t.formSuccess}
        </p>

        <button
          ref={okRef}
          type="button"
          onClick={onClose}
          className="mt-6 h-12 w-full rounded-full bg-[hsl(var(--accent-primary))] text-[15px] font-semibold text-[#04252d] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[hsl(var(--accent-primary))]"
        >
          {t.formSuccessOk}
        </button>
      </div>
    </div>,
    document.body,
  );
};
