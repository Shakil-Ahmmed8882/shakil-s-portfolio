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
  caseStudy?: { title: string; excerpt?: string; url?: string; published: boolean };
};

export const projectDetails: TProjectDetail[] = [
  {
    id: "tfood",
    published: true,
    role: "Full-stack development in a small team",
    overview: "A custom TypeScript food ordering platform supporting multi-restaurant business workflows.",
    problem: "The client's WordPress-based platform needed a more flexible foundation for restaurant management, menus and business operations.",
    contributions: [
      "Built the initial backend foundation using Express, TypeScript, PostgreSQL and Drizzle ORM.",
      "Structured repositories, services and permission-aware business functionality.",
      "Developed restaurant, food and menu management workflows.",
      "Contributed to frontend architecture and backend integration.",
      "Helped a teammate understand the backend architecture for subsequent feature development.",
    ],
    decisions: [
      "Used Drizzle ORM for granular control over SQL queries.",
      "Established layered backend architecture and reusable business functionality.",
      "Designed the application around role-specific restaurant and administrative workflows.",
    ],
    stack: ["TypeScript", "React", "Express.js", "PostgreSQL", "Drizzle ORM"],
    status: "Built with a small team. Case study pending.",
  },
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
    id: "content-automation",
    published: true,
    role: "Full-stack Developer",
    overview: "A social publishing platform designed to reduce repetitive publishing work through reliable background processing.",
    problem: "Publishing across different social platforms involves repetitive manual work, account management and handling unsuccessful publishing requests.",
    contributions: [
      "Built the application end to end.",
      "Implemented OAuth-based social account integrations.",
      "Developed asynchronous publishing workflows using BullMQ and Redis.",
      "Protected provider credentials with encryption.",
      "Implemented execution monitoring, retries and failure recovery.",
      "Added automated end-to-end tests.",
      "Implemented bKash payment infrastructure in a sandbox environment.",
    ],
    decisions: [
      "Separated publishing execution from the immediate request-response lifecycle.",
      "Used AES-256-GCM to protect credentials.",
      "Used background queues, retry handling and execution monitoring to support reliable publishing.",
    ],
    stack: ["TypeScript", "Node.js", "BullMQ", "Redis", "Vitest", "OAuth", "AES-256-GCM", "bKash sandbox"],
    architecture: ["Frontend application", "Backend API", "BullMQ / Redis", "Publishing workers", "Supported social platforms"],
    status: "Built end to end as an independent project. Payments run in a sandbox environment only. No measured reliability results or production adoption claims.",
  },
  {
    id: "thakiba",
    published: true,
    role: "Co-developer, contributing to product and system architecture",
    overview: "A multi-tenant SaaS platform allowing businesses to customize their digital presence within a shared application.",
    problem: "Businesses need independently branded websites and booking workflows without maintaining separate applications.",
    contributions: [
      "Designing configuration-driven theming and templating architecture.",
      "Working on shared layouts, reusable page templates and section variants.",
      "Tenant-specific branding and configuration.",
      "Tenant isolation, subdomain routing and permission-aware architecture.",
      "Tenant onboarding and booking-request lifecycle.",
      "Engineering research, architectural decisions and spec-driven product development.",
    ],
    decisions: [
      "Use shared Next.js components and JSX rather than introducing a separate templating language.",
      "Store tenant-specific configuration in PostgreSQL.",
      "Compose page templates using reusable section variants.",
      "Keep localization concerns distinct from presentation.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    status: "In development. Not launched, and not all planned features are implemented.",
    credit: "My partner built the foundational theme engine.",
  },
  {
    id: "metro-front-desk",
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
    id: "metro-hospitality",
    published: true,
    confidential: true,
    role: "Frontend Developer",
    overview: "A direct hotel booking platform with accommodation discovery and promotional booking functionality.",
    problem: "Enable guests to find accommodation, access relevant offers and make direct bookings.",
    contributions: [
      "Restructured coupon and discount functionality.",
      "Worked on promotional pricing workflows.",
      "Integrated API-driven room pricing and offer data.",
      "Contributed to booking-related interfaces.",
      "Worked on technical SEO, location-specific content, sitemap inclusion and semantic page structure.",
    ],
    decisions: ["Separate promotional functionality from booking presentation and support location-oriented content discoverability."],
    stack: ["Next.js", "React", "TypeScript", "REST APIs"],
    status: "Confidential company project. This is a text-only overview.",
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
    id: "radyan-it",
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
    id: "rest-os",
    published: true,
    role: "Full-stack Developer",
    overview: "A restaurant management and food ordering platform with customer-facing and administrative functionality.",
    problem: "Bring restaurant ordering, administration and customer engagement into a unified application.",
    contributions: [
      "Built the product from the beginning.",
      "Developed menu management, ordering, cart and checkout workflows.",
      "Implemented customer and admin dashboards.",
      "Developed order tracking and saved/favorite functionality.",
      "Built community content publishing and nested discussion interactions.",
      "Integrated sandbox payment functionality.",
    ],
    decisions: ["Coordinate transactional ordering workflows, administrative operations and community content within a modular application."],
    stack: ["React", "Redux Toolkit", "TanStack Query", "Express.js", "MongoDB", "Mongoose"],
    status: "Independent project. Payments run in a sandbox only. Case study pending.",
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
  {
    id: "stockflow",
    published: false,
    role: "Team leadership, engineering planning and architecture",
    overview: "A warehouse and supply chain management platform.",
    problem: "Coordinate inventory, procurement, warehouse operations and order fulfillment while reducing operational inconsistencies.",
    contributions: [
      "Leading and coordinating a six-member development team.",
      "Structuring requirements, module specifications and execution slices.",
      "Working on inventory lifecycle and domain modelling.",
      "Designing database relationships and API contracts.",
      "Organizing parallel frontend/backend development using shared contracts and mock data.",
      "Delegating tasks and coordinating sprint planning.",
    ],
    decisions: ["Design around inventory lifecycle, data integrity, access patterns and shared API contracts to reduce development dependencies."],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    status: "Publication pending until the current implementation and sharing permissions are confirmed.",
  },
];

export const projectDetailById = (id: string) => projectDetails.find((detail) => detail.id === id);
