// LOCAL PREVIEW ONLY. This file is imported only when NODE_ENV is not "production" (see ProjectDrawer),
// so the draft text never ships in the production bundle. Remove the guard once the case study is approved.
export const DraftCaseStudy = () => (
  <section className="rounded-[22px] border border-dashed border-[rgba(255,200,87,0.35)] bg-[rgba(18,19,21,0.7)] p-[22px_24px]">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h3 className="font-display text-[17px] font-semibold leading-[1.2]">Case study</h3>
      <span className="rounded-full border border-[rgba(255,200,87,0.35)] bg-[rgba(255,200,87,0.08)] px-[11px] py-[4px] font-ui-mono text-[10px] uppercase tracking-[.08em] text-[#ffc857]">
        Draft preview, local only
      </span>
    </div>
    <h4 className="mt-[12px] font-display text-[24px] font-semibold leading-[1.25] tracking-[-.02em]">
      Designing Reliable Asynchronous Social Publishing
    </h4>
    <div className="mt-[16px] grid gap-[18px] md:grid-cols-3">
      {[
        ["Challenge", "Publishing requests depend on external provider APIs and may encounter failures."],
        ["Approach", "Separate publishing jobs from direct application requests, process jobs through a background queue, protect provider credentials, monitor execution and support controlled retries."],
        ["Engineering focus", "Reliability, credential security, execution lifecycle and failure recovery."],
      ].map(([label, body]) => (
        <div key={label}>
          <p className="font-ui-mono text-[11px] uppercase tracking-[.14em] text-[hsl(var(--accent-primary))]">{label}</p>
          <p className="mt-[6px] text-[14px] leading-[1.65] text-[rgba(244,244,245,0.68)]">{body}</p>
        </div>
      ))}
    </div>
  </section>
);
