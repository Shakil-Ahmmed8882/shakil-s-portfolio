"use client";

import { motion } from "framer-motion";
import { content } from "@/config/content";

const NumberBadge = ({ num }: { num: number }) => (
  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
    <div className="absolute inset-0 rounded-full bg-[conic-gradient(var(--tw-gradient-stops))] from-primary via-[#cdcdcd] to-primary" />
    <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-background text-sm font-semibold">
      {num}
    </div>
  </div>
);

const Item = ({ num, delay, children }: { num: number; delay: number; children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex items-start gap-4"
  >
    <NumberBadge num={num} />
    <div className="max-w-[52ch] text-[17px] leading-8 text-muted-foreground md:text-[19px]">
      {children}
    </div>
  </motion.div>
);

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="font-medium text-primary underline decoration-muted-foreground/40">
    {children}
  </span>
);

export const Manifesto = () => {
  const t = content.about;

  return (
    <div className="flex flex-col gap-10">
      <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        <span className="h-px w-8 bg-primary" />
        {t.eyebrow}
      </span>

      <h2 className="font-display text-4xl font-semibold leading-snug tracking-tight md:text-6xl">
        {t.title} <br />
        <span className="text-primary">{t.titleAccent}</span> {t.titleSuffix}
      </h2>

      <div className="flex flex-col gap-8">
        <Item num={1} delay={0.1}>
          <Label>{t.qualificationOneLabel}</Label>: {t.qualificationOne}
        </Item>

        <Item num={2} delay={0.2}>
          <Label>{t.qualificationTwoLabel}</Label>: {t.qualificationTwo}
        </Item>

        <Item num={3} delay={0.3}>
          <div className="flex flex-col gap-4">
            <Label>{t.qualificationThreeLabel}</Label>
            <p>{t.qualificationThree}</p>
            <p>{t.learningBootcamp}</p>
            <p>{t.learningDatabase}</p>
            <p>{t.learningFocus}</p>
            <p>{t.learningFinished}</p>
          </div>
        </Item>
      </div>
    </div>
  );
};
