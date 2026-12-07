import type { ReactNode } from "react";
import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";

type LearningItem = (typeof content.about.learning)[number];

const LearningList = ({ items }: { items: readonly LearningItem[] }) => (
  <ul className="mt-[18px] flex flex-col gap-[14px]">
    {items.map((item) => (
      <li key={item.title} className="rounded-[14px] bg-[rgba(255,255,255,0.04)] px-[14px] py-3">
        <b className="block text-[14.5px] font-semibold leading-[1.4]">
          {item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="text-[hsl(var(--accent-primary))] underline underline-offset-4"
            >
              {item.title}
            </a>
          ) : (
            item.title
          )}
        </b>
        <span className="mt-1 block text-[12.5px] leading-[1.5] text-[rgba(244,244,245,0.55)]">
          {item.note}
        </span>
      </li>
    ))}
  </ul>
);

const QualificationCard = ({
  number,
  label,
  body,
  children,
}: {
  number: string;
  label: string;
  body: string;
  children?: ReactNode;
}) => (
  <article className="foam-card p-[26px_24px]">
    <span className="mb-[14px] inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-[hsl(var(--accent-primary))] font-display text-[14px] font-semibold leading-none">
      {number}
    </span>
    <h3 className="mb-[14px] font-display text-[20px] font-semibold leading-[1.35] tracking-[-.01em] text-[hsl(var(--accent-primary))]">
      {label}
    </h3>
    <div className="flex flex-col gap-[18px] text-[15.5px] leading-[2] text-[rgba(244,244,245,0.68)]">
      {body.split("\n").map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
    {children}
  </article>
);

export const AboutV4 = () => {
  const about = content.about;
  const qualifications = [
    { label: about.qualificationOneLabel, body: about.qualificationOne },
    { label: about.qualificationTwoLabel, body: about.qualificationTwo },
    { label: about.qualificationThreeLabel, body: about.qualificationThree, learning: about.learning },
  ];

  return (
    <ParallaxSection id="about" className="py-10 md:py-10">
      <div>
        <p className="foam-eyebrow">{about.eyebrow}</p>

        <h2 className="mt-4 font-display text-[54px] font-semibold leading-[1.15] tracking-[-.035em]">
          {about.title}
          <br />
          <span className="text-[hsl(var(--accent-primary))]">{about.titleAccent}</span>{" "}
          {about.titleSuffix}
        </h2>

        <div className="mt-9 grid grid-cols-1 items-start gap-[18px] lg:grid-cols-3">
          {qualifications.map((item, index) => (
            <QualificationCard
              key={item.label}
              number={`${index + 1}`}
              label={item.label}
              body={item.body}
            >
              {item.learning && <LearningList items={item.learning} />}
            </QualificationCard>
          ))}
        </div>
      </div>
    </ParallaxSection>
  );
};
