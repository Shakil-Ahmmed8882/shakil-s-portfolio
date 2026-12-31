"use client";

import { useRef, useState } from "react";
import { Send, User, Mail, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { content } from "@/config/content";
import { MessageSentModal } from "./MessageSentModal";

type TFormState = { name: string; email: string; message: string; website: string };
const initial: TFormState = { name: "", email: "", message: "", website: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactForm = () => {
  const [form, setForm] = useState<TFormState>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const inFlight = useRef(false);
  const submitRef = useRef<HTMLButtonElement>(null);
  const t = content.contact;

  const update = (key: keyof TFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;

    const values = { ...form, name: form.name.trim(), email: form.email.trim(), message: form.message.trim() };
    if (!values.name || !values.email || !values.message) {
      toast.error(t.formError);
      return;
    }
    if (!EMAIL_PATTERN.test(values.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    inFlight.current = true;
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        // Entered values stay in the form so the visitor can retry. Only validation, duplicate
        // and rate-limit replies are shown verbatim; delivery failures use the generic message.
        let reason = "";
        if ([400, 409, 429].includes(response.status)) {
          const data = (await response.json().catch(() => null)) as { error?: string } | null;
          reason = data?.error ?? "";
        }
        toast.error(reason || t.formError);
        return;
      }

      setForm(initial);
      setSent(true);
    } catch {
      toast.error(t.formError);
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };

  const closeSent = () => {
    setSent(false);
    submitRef.current?.focus({ preventScroll: true });
  };

  const inputClass =
    "w-full rounded-xl border border-border/50 bg-background/30 px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground/50 focus:border-[hsl(var(--accent-primary)/0.7)] focus:shadow-[0_0_0_3px_hsl(var(--accent-primary)/0.12)]";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
            <User size={11} style={{ color: "hsl(var(--accent-primary))" }} />
            {t.formNameLabel}
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={update("name")} placeholder={t.formNamePlaceholder} className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
            <Mail size={11} style={{ color: "hsl(var(--accent-primary))" }} />
            {t.formEmailLabel}
          </label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update("email")} placeholder={t.formEmailPlaceholder} className={inputClass} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
          <MessageSquare size={11} style={{ color: "hsl(var(--accent-primary))" }} />
          {t.formMessageLabel}
        </label>
        <textarea id="contact-message" name="message" required value={form.message} onChange={update("message")} rows={5} placeholder={t.formMessagePlaceholder} className={`${inputClass} resize-y`} />
      </div>

      <button
        ref={submitRef}
        type="submit"
        disabled={submitting}
        className="self-end inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-950 transition-[filter,transform,box-shadow] duration-150 hover:brightness-110 hover:shadow-[0_8px_30px_-6px_hsl(var(--accent-primary)/0.6)] active:scale-[.96] disabled:opacity-60 disabled:pointer-events-none"
        style={{
          background: "hsl(var(--accent-primary))",
          boxShadow: "0 4px 20px -4px hsl(var(--accent-primary)/0.45)",
        }}
      >
        {submitting ? t.formSendingLabel : t.formSubmitLabel}
        <Send size={14} />
      </button>

      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update("website")} />
      </div>

      {sent ? <MessageSentModal onClose={closeSent} /> : null}
    </form>
  );
};
