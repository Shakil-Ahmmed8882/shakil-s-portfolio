// Detail content for each project card, keyed by project id. Links (live, repos, video) live in projects.ts so they are never duplicated.
// Leave a field out when it does not exist yet. The drawer renders only what is present.
export type TProjectDetail = {
  id: string;
  /** false keeps the card visible but does not open a detail view (publication pending). */
  published: boolean;
  confidential?: boolean;
  role: string;
  overview: string;
  problem: string;
  contributions: string[];
  decisions?: string[];
  stack: string[];
  /** Simplified conceptual flow, rendered left to right. */
  architecture?: string[];
  status: string;
  /** Extra line shown under the status, e.g. partner credit. */
  credit?: string;
};

export const projectDetails: TProjectDetail[] = [
  {
    id: "hotel-ops",
    published: true,
    confidential: true,
    role: "Frontend Developer",
    overview: "A multi-role hotel operations platform supporting staff, managers and regional management across hospitality properties.",
    problem: "Coordinate workforce and hotel operational workflows within a shared system while respecting different responsibilities and permissions.",
    contributions: [
      "Restructured the shared frontend architecture.",
      "Developed permission-aware interfaces and multi-role workflows.",
      "Worked on workforce scheduling, approvals, regional management and vendor bidding workflows.",
      "Integrated notification functionality using Firebase.",
      "Developed real-time messaging interfaces with presence and translation support.",
      "Built the AI assistant frontend.",
      "Contributed to shared design tokens and consistent interfaces.",
    ],
    decisions: [
      "Shared architecture with role-specific capabilities.",
      "Reusable permission-aware frontend patterns.",
      "Consistent design system and feature flag usage.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Firebase", "REST APIs"],
    status: "Confidential company project. This is a text-only contribution overview.",
  },
  {
    id: "guest-services",
    published: true,
    confidential: true,
    role: "Frontend Developer",
    overview: "A digital guest operations and hospitality services platform.",
    problem: "Digitize repetitive hotel front-desk interactions and provide guests with a convenient way to access hotel services.",
    contributions: [
      "Refined existing guest check-in workflows.",
      "Developed guest marketplace and add-on store frontend functionality with the team.",
      "Built product discovery, cart, ordering and checkout interfaces.",
      "Worked on payment interface integrations.",
      "Implemented maintenance-request interfaces.",
      "Used IndexedDB to preserve relevant user progress across reloads.",
    ],
    decisions: ["Frontend marketplace structure, persistent user state and reliable integration of multi-step guest workflows."],
    stack: ["Next.js", "React", "TypeScript", "REST APIs", "IndexedDB"],
    status: "Confidential company project. This is a text-only contribution overview.",
  },
  {
    id: "acc",
    published: true,
    role: "Full-stack Developer and team coordination",
    overview: "A branded digital presence and product catalog platform with administrative functionality.",
    problem: "Give the client a professional digital presence and a manageable product catalog.",
    contributions: [
      "Coordinated a three-person development team.",
      "Delegated frontend and backend implementation responsibilities.",
      "Worked on client revisions and expected product behavior.",
      "Contributed to public-facing brand experiences and administrative functionality.",
      "Took practical responsibility for product delivery alongside teammates.",
    ],
    decisions: ["Separate implementation responsibilities and organize delivery around client requirements and revisions."],
    stack: ["Next.js", "MongoDB", "NextAuth", "Tailwind CSS", "Cloudinary"],
    status: "Case study and demo pending, subject to client permission.",
  },
  {
    id: "job-seeker",
    published: true,
    confidential: true,
    role: "Full-Stack Developer",
    overview: "A recruitment and job discovery platform.",
    problem: "Establish candidate trust and help job seekers discover relevant opportunities.",
    contributions: [
      "Developed candidate verification workflows.",
      "Implemented verification-related backend APIs.",
      "Worked on job listings and nested multi-category filtering.",
      "Contributed to candidate and recruitment data modelling.",
      "Collaborated with developers, designers and business stakeholders.",
    ],
    decisions: ["Connect candidate verification, job discovery and structured candidate data across frontend and backend workflows."],
    stack: ["Next.js", "Express.js", "MongoDB", "REST APIs"],
    status: "Confidential company project. This is a text-only contribution overview.",
  },
  {
    id: "fixitnow",
    published: true,
    role: "Full-stack Developer",
    overview: "A service-booking marketplace connecting customers and technicians.",
    problem: "Coordinate service discovery, technician availability, booking, payment and service completion within one application.",
    contributions: [
      "Developed the full-stack platform across customer, technician and administrative roles.",
      "Modelled the booking lifecycle, including acceptance, rejection, cancellation and completion.",
      "Designed relationships between users, services, bookings and payments.",
      "Worked on technician availability and customer reviews.",
      "Implemented Stripe Checkout and webhook handling.",
      "Developed administrative oversight functionality.",
    ],
    decisions: ["Explicit booking-state transitions and payment lifecycle coordination."],
    stack: ["Stripe", "Webhooks", "Zod"],
    status: "Individual course project. Live frontend demo pending verification or deployment. Case study pending.",
  },
  {
    id: "help-tech",
    published: true,
    role: "Full-stack Developer",
    overview: "A technical knowledge-sharing platform with community interaction and premium content functionality.",
    problem: "Help users publish technical knowledge, discover useful content and participate in a moderated community.",
    contributions: [
      "Developed content publishing and management.",
      "Designed social interactions, voting, following and nested discussions.",
      "Implemented premium content access control.",
      "Created administrative moderation and platform management functionality.",
      "Worked on authentication and permission-aware workflows.",
    ],
    decisions: ["Separate public, premium and administrative capabilities while structuring user and content relationships."],
    stack: ["Next.js", "TanStack Query", "Zod", "JWT & OAuth"],
    status: "Individual course project. Case study and demo pending.",
  },
];

export const projectDetailById = (id: string) => projectDetails.find((detail) => detail.id === id);
