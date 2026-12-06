"use client";

import { motion } from "framer-motion";
import { content } from "@/config/content";

const Item = ({ number, label, children }: { number: number; label: string; children: React.ReactNode }) => (
  <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: number * 0.1 }} className="flex items-start gap-4">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/50 font-semibold">{number}</span>
    <div className="max-w-[58ch] leading-relaxed text-muted-foreground">
      <h3 className="font-display text-lg font-semibold text-foreground">{label}</h3>
      {children}
    </div>
  </motion.div>
);

export const Manifesto = () => {
  const t = content.about;
  return (
    <div className="flex flex-col gap-10">
      <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground"><span className="h-px w-8 bg-primary" />{t.eyebrow}</span>
      <h2 className="font-display text-4xl font-semibold leading-snug tracking-tight md:text-6xl">{t.title} <span className="text-primary">{t.titleAccent}</span> {t.titleSuffix}</h2>
      <div className="flex flex-col gap-8">
        <Item number={1} label={t.qualificationOneLabel}><p>{t.qualificationOne}</p></Item>
        <Item number={2} label={t.qualificationTwoLabel}><p>{t.qualificationTwo}</p></Item>
        <Item number={3} label={t.qualificationThreeLabel}>
          <p>{t.qualificationThree}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{t.learningBootcamp}</li><li>{t.learningDatabase}</li><li>{t.learningFocus}</li><li>{t.learningFinished}</li>
          </ul>
        </Item>
      </div>
    </div>
  );
};
