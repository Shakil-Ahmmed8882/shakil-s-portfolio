import { caseStudyHref } from "@/modules/case-studies/data/caseStudies";

type TStep = {
  title: string;
  text: string;
  /** Section id in the Medium article, so the card opens exactly that part. */
  section: string;
  image?: string;
  /** Used instead of a drawing: the same process before and after the decision. */
  flow?: { before: string[]; after: string[]; removed: string };
};

/* Project window for projects with a case study: the business first, then how it was built.
 * No statistics here. `what` also says who it is for, and each of its lines is one full line on desktop. */
export type TProjectStory = {
  id: string;
  /** True for projects he made alone: "How did I build it?" */
  solo?: boolean;
  facts: { label: string; value: string }[];
  stack: string[];
  what: string[];
  /** The most important features, short enough for one line each. */
  features: string[];
  users: { role: string; does: string }[];
  steps: TStep[];
  result: Omit<TStep, "title">;
};

const projectStories: TProjectStory[] = [
  {
    id: "stockflow",
    facts: [
      { label: "My role", value: "Team lead" },
      { label: "I designed", value: "Data model, backend, API contract" },
      { label: "Type", value: "Team project" },
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "OpenRouter"],
    what: [
      "StockFlow is a warehouse management system for wholesale and distribution companies.",
      "They buy from suppliers, keep goods in one or more warehouses, and sell them to shops.",
      "Buying, stock, orders, deliveries and payments are all in one place for the whole team.",
    ],
    features: [
      "Buying and receiving goods",
      "Stock by warehouse and shelf",
      "Orders that reserve stock right away",
      "Deliveries, transfers and returns",
      "Payments to suppliers and from shops",
      "AI assistant for stock questions",
    ],
    users: [
      { role: "Company owner", does: "sees stock and money owed" },
      { role: "Warehouse manager", does: "confirms orders" },
      { role: "Warehouse staff", does: "receive and send out goods" },
      { role: "Supplier", does: "has separate access" },
    ],
    steps: [
      {
        title: "We settled the rules before the code",
        text: "We agreed how stock, orders and payments should work before anyone built on them.",
        section: "953c",
        image: "/case-studies/stockflow-rules.jpg",
      },
      {
        title: "One document for decisions, one service for stock",
        text: "Every delivery, sale and return changes stock through one place.",
        section: "7a64",
        image: "/case-studies/stockflow-door.jpg",
      },
      {
        title: "I removed my own approval step",
        text: "The team was waiting for me, so I let them use the plan, note their choice and keep going.",
        section: "494d",
        flow: { before: ["Plan", "Wait for me", "Code"], after: ["Plan", "Code", "Review"], removed: "Wait for me" },
      },
      {
        title: "The API contract comes from the code",
        text: "The backend writes its own API document, so the team always works from the current one.",
        section: "eca3",
        image: "/case-studies/stockflow-contract.jpg",
      },
    ],
    result: {
      text: "One system from the first purchase to the last payment, online with separate access for owners, managers, staff and suppliers.",
      section: "d57b",
    },
  },
  {
    id: "tfood",
    facts: [
      { label: "My role", value: "Full-stack developer" },
      { label: "I designed", value: "The backend and its core" },
      { label: "Type", value: "Client project" },
    ],
    stack: ["React", "TypeScript", "Express.js", "PostgreSQL", "Drizzle ORM", "Cloudinary"],
    what: [
      "T-Food BD is a restaurant platform for Bangladesh, built to replace a WordPress site.",
      "Owners manage their own restaurants and menus, and administrators run the platform.",
      "Customers type one search and find both the restaurants and the dishes they serve.",
    ],
    features: [
      "Search for restaurants and dishes",
      "Restaurant and menu management",
      "Menu photos",
      "Accounts for owners and customers",
      "Separate access for each role",
      "Filters and sorting on every list",
    ],
    users: [
      { role: "Customer", does: "finds a restaurant or a dish" },
      { role: "Shop owner", does: "keeps the menu up to date" },
      { role: "Administrator", does: "runs the platform" },
    ],
    steps: [
      {
        title: "Every feature plugs into the same core",
        text: "Routes, access, lists and database work are solved once, so a new feature only adds its own part.",
        section: "73cb",
        image: "/case-studies/tfood-core.jpg",
      },
      {
        title: "Access is decided before the feature runs",
        text: "The core checks the login and the role first, so no feature can forget to do it.",
        section: "ac5a",
        image: "/case-studies/tfood-access.jpg",
      },
      {
        title: "Lists are solved once, for every table",
        text: "Search, filters, sorting and pages were written once, and every new list gets them.",
        section: "a059",
        image: "/case-studies/tfood-search.jpg",
      },
      {
        title: "Records that belong together are saved together",
        text: "A new restaurant and its web address are both saved, or neither of them is.",
        section: "e133",
        image: "/case-studies/tfood-address.jpg",
      },
    ],
    result: {
      text: "T-Food BD went live with real restaurants, and a year later the team was still building new features on the same core.",
      section: "3433",
    },
  },
  {
    id: "rest-os",
    solo: true,
    facts: [
      { label: "My role", value: "Full-stack developer" },
      { label: "I designed", value: "The whole product" },
      { label: "Type", value: "Independent project" },
    ],
    stack: ["Next.js", "TypeScript", "Redux Toolkit", "Express.js", "MongoDB", "bKash sandbox"],
    what: [
      "RestOS is an ordering platform for a restaurant, from the menu to the paid order.",
      "Customers browse the menu, order their food, pay for it and follow their orders.",
      "The restaurant manages dishes, orders and users from its own admin dashboard.",
    ],
    features: [
      "Menu, cart and checkout",
      "Online payment, on test accounts",
      "Order tracking",
      "Saved dishes",
      "Dish, order and user management",
      "Reports for the restaurant",
    ],
    users: [
      { role: "Customer", does: "orders food and follows it" },
      { role: "Restaurant", does: "manages dishes and orders" },
    ],
    steps: [
      {
        title: "The server asks, and then compares",
        text: "RestOS asks the payment company itself, and the amount must match before an order counts as paid.",
        section: "8a9a",
        image: "/case-studies/rest-os-payment.jpg",
      },
      {
        title: "When the answer is unclear, the order waits",
        text: "If SSLCommerz doesn't reply, a second payment can't start until the first one is settled.",
        section: "3abf",
        image: "/case-studies/rest-os-waits.jpg",
      },
      {
        title: "Checkout doesn't depend on one payment company",
        text: "If one company can't open its payment page, the order stays unpaid and RestOS suggests the other.",
        section: "2a62",
        image: "/case-studies/rest-os-two-ways.jpg",
      },
      {
        title: "An unpaid order can change, and a paid one can't",
        text: "A new quantity updates an unpaid order. After payment, the same dish becomes a new order.",
        section: "28b8",
        image: "/case-studies/rest-os-order.jpg",
      },
    ],
    result: {
      text: "An order counts as paid only when the payment company confirms it. Payments run on test accounts, so no real money moves.",
      section: "b893",
    },
  },
  {
    id: "thakiba",
    facts: [
      { label: "My role", value: "Full-stack developer" },
      { label: "I built", value: "Theming, templates and the website editor" },
      { label: "Type", value: "Joint business project, in development" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod"],
    what: [
      "Thakiba is a booking platform for independent hotels and resorts in Bangladesh.",
      "Each hotel gets a website under its own brand, with its own rooms and photos.",
      "Guests send a booking request, and the hotel checks the rooms before it confirms.",
    ],
    features: [
      "A website for each hotel",
      "Website editor with a live preview",
      "Sections a hotel can move or hide",
      "Colors and designs for each brand",
      "Booking requests from guests",
      "Inbox for the hotel to answer",
    ],
    users: [
      { role: "Hotel", does: "edits its site, answers requests" },
      { role: "Guest", does: "picks a room and asks to book" },
    ],
    steps: [
      {
        title: "A hotel's website is data",
        text: "The code holds the sections and designs. A hotel only saves its choices, so a new hotel needs no code.",
        section: "9856",
        image: "/case-studies/thakiba-templates.jpg",
      },
      {
        title: "Hotels get choices, and booking stays protected",
        text: "A hotel can move, hide and restyle sections, but it can't remove a guest's way to book.",
        section: "3f16",
        image: "/case-studies/thakiba-booking.jpg",
      },
      {
        title: "Saving is strict, and showing the site is forgiving",
        text: "One wrong setting stops the save. On the website, only the broken part goes back to its default.",
        section: "752c",
        image: "/case-studies/thakiba-strict.jpg",
      },
      {
        title: "A save can only reach the hotel that made it",
        text: "The server takes the hotel from the login, so a form can't change another hotel's website.",
        section: "38f0",
        image: "/case-studies/thakiba-settings.jpg",
      },
    ],
    result: {
      text: "One app serves every hotel, and each hotel can preview its own site before guests see it. Thakiba is still in development.",
      section: "fbd7",
    },
  },
  {
    id: "content-automation",
    solo: true,
    facts: [
      { label: "My role", value: "Full-stack developer" },
      { label: "I designed", value: "The whole product" },
      { label: "Type", value: "Independent project" },
    ],
    stack: ["Next.js", "TypeScript", "Express.js", "PostgreSQL", "BullMQ", "Redis"],
    what: [
      "Content Automation publishes one post to more than one social media platform.",
      "You write it once, press Publish, and it goes to LinkedIn and a Facebook Page.",
      "It works in the background and keeps a clear record of what worked and what failed.",
    ],
    features: [
      "One post for LinkedIn and Facebook",
      "Publishing in the background",
      "Retry only for the one that failed",
      "History of every run",
      "Connected accounts, kept encrypted",
      "bKash payments, on a test account",
    ],
    users: [{ role: "Anyone", does: "who posts the same news on LinkedIn and a Facebook Page" }],
    steps: [
      {
        title: "The run is saved before anything is sent",
        text: "The server saves the run first and publishes it in the background, so you can close the tab.",
        section: "ca75",
        image: "/case-studies/content-automation-saved.jpg",
      },
      {
        title: "Every platform fails on its own",
        text: "A failure at Facebook can't cancel LinkedIn, and every try stays in the history.",
        section: "04ac",
        image: "/case-studies/content-automation-records.jpg",
      },
      {
        title: "A retry uses the same engine",
        text: "Only the platform that failed runs again. The one that worked is left alone.",
        section: "eeed",
        image: "/case-studies/content-automation.jpg",
      },
      {
        title: "A new platform plugs in",
        text: "Each platform brings its own login and its own way to publish. The worker stays the same.",
        section: "1240",
        image: "/case-studies/content-automation-plugins.jpg",
      },
    ],
    result: {
      text: "When one platform fails, you see which one and retry only that. A platform that already worked isn't sent the post again.",
      section: "a49b",
    },
  },
];

export const projectStoryById = (id: string) => projectStories.find((story) => story.id === id);

export const storySectionHref = (id: string, section: string) => `${caseStudyHref(id)}#${section}`;
