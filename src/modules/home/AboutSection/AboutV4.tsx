import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";

type LearningItem = { title: string; source?: string; status?: string };

const parseLearningItem = (value: string): LearningItem => {
  const standard = value.match(/^(.*) \((.*)\) — (.*)\.$/);
  if (standard) return { title: standard[1], source: standard[2], status: standard[3] };

  const focus = value.match(/^(.+?) by (.+)\.$/);
  if (focus) return { title: focus[1], source: `by ${focus[2]}` };

  return { title: value };
};

const statusClass = (status?: string) => {
  if (status === "completed") {
    return "border-[hsl(var(--accent-primary)/0.5)] bg-[hsl(var(--accent-primary)/0.15)] text-[hsl(var(--accent-primary))]";
  }
  if (status === "almost done" || status === "in progress") {
    return "border-[rgba(255,200,87,0.5)] bg-[rgba(255,200,87,0.08)] text-[#ffc857]";
  }
  return "border-[rgba(255,255,255,0.15)] text-[rgba(244,244,245,0.75)]";
};

const QualificationCard = ({
  number,
  label,
  body,
}: {
  number: string;
  label: string;
  body: string;
}) => (
  <article className="foam-card p-[26px_24px]">
    <span className="mb-[14px] inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border-2 border-[hsl(var(--accent-primary))] font-display text-[14px] font-semibold leading-none">
      {number}
    </span>
    <h3 className="mb-[10px] font-display text-[20px] font-semibold leading-[normal] tracking-[-.01em] text-[hsl(var(--accent-primary))]">
      {label}
    </h3>
    <p className="text-[15.5px] leading-[1.65] text-[rgba(244,244,245,0.68)]">
      {body}
    </p>
  </article>
);

export const AboutV4 = () => {
  const about = content.about;
  const learningItems = [
    about.learningBootcamp,
    about.learningDatabase,
    about.learningFocus,
    about.learningFinished,
  ].map(parseLearningItem);
  const qualifications = [
    { label: about.qualificationOneLabel, body: about.qualificationOne },
    { label: about.qualificationTwoLabel, body: about.qualificationTwo },
    { label: about.qualificationThreeLabel, body: about.qualificationThree },
  ];

  return (
    <ParallaxSection
      id="about"
      ghostTitle={content.ghost.about}
      className="py-10 md:py-10"
    >
      <div>
        <p className="foam-eyebrow">{about.eyebrow}</p>

        <h2 className="mt-4 font-display text-[54px] font-semibold leading-[1.02] tracking-[-.035em]">
          {about.title}
          <br />
          <span className="text-[hsl(var(--accent-primary))]">{about.titleAccent}</span>{" "}
          {about.titleSuffix}
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-[18px] lg:grid-cols-3">
          {qualifications.map((item, index) => (
            <QualificationCard
              key={item.label}
              number={`${index + 1}`}
              label={item.label}
              body={item.body}
            />
          ))}
        </div>

        <section className="foam-card mt-[18px] p-[24px_28px]">
          <h3 className="font-ui-mono text-[12px] leading-[normal] uppercase tracking-[.16em] text-[rgba(244,244,245,0.55)]">
            Learning path
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-x-7 gap-y-3 md:grid-cols-2">
            {learningItems.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-[14px] rounded-[14px] bg-[rgba(255,255,255,0.04)] px-[14px] py-3"
              >
                <div className="min-w-0">
                  <b className="block text-[14.5px] font-semibold leading-[1.2]">
                    {item.title}
                  </b>
                  {item.source && (
                    <span className="block text-[12.5px] leading-[normal] text-[rgba(244,244,245,0.55)]">
                      {item.source}
                    </span>
                  )}
                </div>
                {item.status && (
                  <span className={`shrink-0 rounded-full border px-[10px] py-1 text-[11px] leading-[normal] ${statusClass(item.status)}`}>
                    {item.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </ParallaxSection>
  );
};
