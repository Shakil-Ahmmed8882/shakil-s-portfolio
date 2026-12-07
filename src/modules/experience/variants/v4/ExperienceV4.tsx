"use client";

import Image from "next/image";
import { useState } from "react";
import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { CertificateModal } from "@/modules/experience/ExperienceTimelineSection/CertificateModal";
import {
  certificates,
  experiences,
  platformStats,
  totalProblemsSolved,
} from "@/modules/experience/data/experiences";
import type {
  TCertificate,
  TExperience,
  TPlatformStat,
} from "@/modules/experience/data/experiences";

const Pill = ({ children }: { children: string }) => (
  <span className="inline-block rounded-full border border-[rgba(23,201,240,0.3)] bg-[rgba(23,201,240,0.12)] px-[9px] py-[3px] font-ui-mono text-[10px] leading-[normal] tracking-[.12em] text-[hsl(var(--accent-primary))] uppercase">
    {children}
  </span>
);

const ExperienceBadge = ({ experience }: { experience: TExperience }) => {
  if (experience.logo) {
    return (
      <Image
        src={experience.logo}
        alt=""
        aria-hidden="true"
        width={44}
        height={44}
        className="h-[44px] w-[44px] shrink-0 rounded-[12px] object-cover"
      />
    );
  }

  return (
    <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] border border-[rgba(23,201,240,0.35)] bg-[rgba(23,201,240,0.12)] font-display text-[20px] font-semibold text-[hsl(var(--accent-primary))]">
      {experience.company[0]}
    </span>
  );
};

const ExperienceMeta = ({ experience }: { experience: TExperience }) => {
  const [date, location] = experience.period.split(" · ");

  return (
    <div className="font-ui-mono text-[11px] leading-[1.7] tracking-[.14em] text-[rgba(244,244,245,0.5)] uppercase">
      <div className="flex flex-wrap items-center gap-2">
        <span>{date}</span>
        {experience.isCurrent && <Pill>current</Pill>}
      </div>
      <div>{location}</div>
    </div>
  );
};

const BulletList = ({ experience }: { experience: TExperience }) => (
  <ul className="mt-[14px] flex list-none flex-col gap-[9px] text-[14px] leading-[1.55] text-[rgba(244,244,245,0.74)]">
    {experience.highlights.map((highlight) => (
      <li key={highlight} className="relative pl-[16px]">
        <span
          aria-hidden="true"
          className="absolute left-0 top-[.62em] h-[6px] w-[6px] rounded-full bg-[hsl(var(--accent-primary))] opacity-80"
        />
        {highlight}
      </li>
    ))}
  </ul>
);

const JobCard = ({ experience }: { experience: TExperience }) => (
  <article
    className={`foam-card relative p-[20px_22px] ${experience.isCurrent ? "overflow-hidden" : ""}`}
  >
    {experience.isCurrent && (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[60px] -top-[60px] h-[240px] w-[240px]"
        style={{
          background:
            "radial-gradient(circle, rgba(23,201,240,.16), transparent 70%)",
        }}
      />
    )}
    <div className="relative z-[1] flex items-center gap-[14px]">
      <ExperienceBadge experience={experience} />
      <div>
        <h3 className="font-display text-[19px] font-semibold leading-[normal] tracking-[-.01em]">
          {experience.role}
        </h3>
        <p className="mt-[2px] text-[14px] leading-[normal] text-[rgba(244,244,245,0.7)]">
          <span className="text-[hsl(var(--accent-primary))]">
            {experience.company}
          </span>
        </p>
      </div>
    </div>
    <div className="relative z-[1] mt-[12px]">
      <ExperienceMeta experience={experience} />
      <BulletList experience={experience} />
    </div>
  </article>
);

const PlatformTile = ({ stat }: { stat: TPlatformStat }) => (
  <a
    href={stat.href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-[12px] rounded-[14px] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.04)] p-[11px_14px]"
  >
    <Image
      src={stat.logo}
      alt=""
      aria-hidden="true"
      width={26}
      height={26}
      className="h-[26px] w-[26px] shrink-0 rounded-[8px] object-cover"
    />
    <span>
      <b className="block font-display text-[24px] font-semibold leading-none">
        {stat.value}
      </b>
      <span className="mt-[3px] block text-[12px] font-semibold leading-[normal]">
        {stat.name}
      </span>
      <span className="block text-[10.5px] leading-[normal] text-[rgba(244,244,245,0.5)]">
        {stat.caption}
      </span>
    </span>
  </a>
);

const CertificateRow = ({
  certificate,
  onSelect,
}: {
  certificate: TCertificate;
  onSelect: (certificate: TCertificate) => void;
}) => (
  <button
    type="button"
    onClick={() => onSelect(certificate)}
    className="flex w-full items-start gap-3 rounded-[12px] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.04)] p-[10px_12px] text-left"
  >
    <Image
      src={certificate.logo}
      alt=""
      aria-hidden="true"
      width={54}
      height={40}
      className="h-[40px] w-[54px] shrink-0 rounded-[8px] object-cover"
    />
    <span className="min-w-0 flex-1">
      <span className="block text-[13.5px] font-semibold leading-[1.3]">
        {certificate.title}
      </span>
      <span className="mt-[2px] block text-[11.5px] leading-[normal] text-[rgba(244,244,245,0.55)]">
        {certificate.issuer} · {certificate.year}
      </span>
      <span className="mt-[6px] block text-[12.5px] leading-[1.5] text-[rgba(244,244,245,0.68)]">
        {certificate.detail}
      </span>
    </span>
  </button>
);

const SideCardHeader = ({ count }: { count: number }) => (
  <header className="mb-[14px] flex items-center gap-[8px]">
    <span className="font-ui-mono text-[11px] leading-[normal] text-[hsl(var(--accent-primary))]">
      05
    </span>
    <h3 className="font-display text-[16px] font-semibold leading-[normal] tracking-[-.01em]">
      {content.experience.certificates.label}
    </h3>
    <span className="ml-auto font-ui-mono text-[11px] leading-[normal] text-[rgba(244,244,245,0.45)]">
      {count}
    </span>
  </header>
);

export const ExperienceV4 = () => {
  const [selectedCertificate, setSelectedCertificate] =
    useState<TCertificate | null>(null);
  const title = content.experience.title;
  const titleSpace = title.indexOf(" ");

  return (
    <ParallaxSection
      id="experience"
      className="py-[40px] md:py-[40px]"
    >
      <div>
        <p className="foam-eyebrow">{content.experience.eyebrow}</p>
        <h2 className="mt-[16px] font-display text-[54px] font-semibold leading-[1.12] tracking-[-.035em]">
          {title.slice(0, titleSpace)}{" "}
          <span className="text-[hsl(var(--accent-primary))]">
            {title.slice(titleSpace + 1)}
          </span>
        </h2>
        <p className="mt-[12px] max-w-[620px] text-[17px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
          {content.experience.subtitle}
        </p>

        <div className="mt-[34px] grid grid-cols-1 items-start gap-[16px] lg:grid-cols-[1.55fr_1fr]">
          <div className="flex flex-col gap-[14px]">
            {experiences.map((experience) => (
              <JobCard key={experience.id} experience={experience} />
            ))}
          </div>

          <div className="flex flex-col gap-[14px]">
            <section className="foam-card p-[14px_18px]">
              <p className="font-ui-mono text-[11px] leading-[normal] tracking-[.14em] text-[rgba(244,244,245,0.5)] uppercase">
                {content.experience.cp.label}
              </p>
              <div className="mt-[6px] mb-[10px] flex items-baseline gap-[8px]">
                <span className="font-display text-[30px] font-semibold leading-none tracking-[-.03em]">
                  {totalProblemsSolved}
                </span>
                <span className="text-[13px] leading-[1.6] text-[rgba(244,244,245,0.68)]">
                  {content.experience.cp.solvedSuffix}
                </span>
              </div>
              <div className="flex flex-col gap-[8px]">
                {platformStats.map((stat) => (
                  <PlatformTile key={stat.id} stat={stat} />
                ))}
              </div>
            </section>

            <section className="foam-card p-[20px_22px]">
              <SideCardHeader count={certificates.length} />
              <div className="flex flex-col gap-[8px]">
                {certificates.map((certificate) => (
                  <CertificateRow
                    key={certificate.id}
                    certificate={certificate}
                    onSelect={setSelectedCertificate}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
    </ParallaxSection>
  );
};
