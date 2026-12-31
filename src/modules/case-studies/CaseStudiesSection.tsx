"use client";

import { useState } from "react";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { CaseStudyRow } from "./CaseStudyRow";
import { caseStudies } from "./data/caseStudies";
import styles from "./CaseStudies.module.css";

const firstId: string = caseStudies[0].id;

export const CaseStudiesSection = () => {
  const [openId, setOpenId] = useState(firstId);

  // Exactly one row is open. Closing the open one goes back to the first.
  const toggle = (id: string) => setOpenId((current) => (current === id ? firstId : id));

  return (
    <ParallaxSection id="case-studies" className="py-[40px] md:py-[40px]">
      <h2 className="font-display text-[54px] font-semibold leading-[1.12] tracking-[-.035em]">
        Case <span className="text-[hsl(var(--accent-primary))]">studies.</span>
      </h2>
      <p className="mt-[12px] max-w-[620px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
        The hard problem behind each project, and how we solved it.
      </p>
      <div className={styles.list}>
        {caseStudies.map((study) => (
          <CaseStudyRow key={study.id} study={study} open={study.id === openId} onToggle={toggle} />
        ))}
      </div>
    </ParallaxSection>
  );
};
