export type TCase = {
  id: string;
  title: string;
  context: string;
  before: { big: string; label?: string; bullets: string[] };
  after: { stats: { value: string; label?: string }[]; bullets: string[]; note?: string };
};

// Content supplied by the owner. Add a case by adding one object; the tab row shows when there is more than one.
// owner to confirm: the T-Food "70+" restaurant figure (self-reported, not supported by the evidence audit),
// and the "3 developers" count for ACC.
export const cases: TCase[] = [
  {
    id: "t-food-bd",
    title: "T-Food BD",
    context: "Client project",
    before: {
      big: "WordPress",
      label: "Previous food ordering platform",
      bullets: [
        "Existing WordPress-based business.",
        "Growing requirements for restaurant and menu management.",
        "Needed a custom application.",
      ],
    },
    after: {
      stats: [{ value: "70+", label: "Restaurants, previously reported" }],
      bullets: [
        "Custom TypeScript application.",
        "PostgreSQL and Drizzle backend.",
        "Restaurant, menu and administration workflows.",
      ],
      note: "With a teammate, rebuilt the platform across frontend and backend.",
    },
  },
  {
    id: "hotel-operations",
    title: "Hotel Operations",
    context: "Company project",
    before: {
      big: "Existing frontend",
      bullets: [
        "Application transitioning to multiple user roles.",
        "Existing modules required restructuring.",
        "Different operational and permission requirements.",
      ],
    },
    after: {
      stats: [{ value: "Multi-role architecture" }],
      bullets: [
        "Restructured Next.js frontend.",
        "Permission-aware operational workflows.",
        "Scheduling, regional management, notifications and real-time communication.",
      ],
      note: "Frontend restructuring and module development alongside the team.",
    },
  },
  {
    id: "acc",
    title: "ACC",
    context: "Client project",
    before: {
      big: "Client requirements",
      bullets: [
        "Branded digital presence.",
        "Product catalog management.",
        "Frontend and backend development requirements.",
      ],
    },
    after: {
      stats: [{ value: "3 developers", label: "Coordinated development team" }],
      bullets: [
        "Delivered the branded website.",
        "Developed administrative product management.",
        "Delegated responsibilities and handled client revisions.",
      ],
      note: "Client-facing product delivery and development team coordination.",
    },
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking",
    context: "Company project",
    before: {
      big: "Existing booking platform",
      bullets: [
        "Existing coupon and discount functionality.",
        "Room pricing and promotional requirements.",
        "Location-specific content requirements.",
      ],
    },
    after: {
      stats: [{ value: "Expanded functionality" }],
      bullets: [
        "Restructured coupon and discount module.",
        "API-driven promotional pricing.",
        "City-specific content, sitemap updates and technical SEO.",
      ],
      note: "Frontend business functionality and search discoverability improvements.",
    },
  },
];
