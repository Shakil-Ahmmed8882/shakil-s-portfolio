export type TCase = {
  id: string;
  title: string;
  context: string;
  summary: string;
  before: { big: string; label: string; bullets: string[] };
  after: { stats: { value: string; label: string }[]; bullets: string[] };
  how: { title: string; body: string }[];
};

// owner to confirm wording and whether "release" means production or staging
export const cases: TCase[] = [
  {
    id: "01",
    title: "Hotel Operations Platform",
    context: "Company project · SpaceCats Tech",
    summary: "~12 mo → 2 mo",
    before: {
      big: "~12 mo",
      label: "without a release",
      bullets: [
        "About 1 year without a release",
        "Many roles and changing requirements",
        "Project structure kept shifting",
      ],
    },
    after: {
      stats: [
        { value: "5", label: "modules in month one" },
        { value: "~80%", label: "scope in 2 months" },
      ],
      bullets: [
        "5 modules released in the first month",
        "About 80% of the scope released in 2 months",
        "Built with my team, spec-driven and AI-assisted",
      ],
    },
    how: [
      { title: "Specs first", body: "Each module planned on paper before code." },
      { title: "Small slices", body: "Big features split into shippable pieces." },
      { title: "AI-assisted, human-checked", body: "AI tools for speed; we reviewed and tested what shipped." },
    ],
  },
];
