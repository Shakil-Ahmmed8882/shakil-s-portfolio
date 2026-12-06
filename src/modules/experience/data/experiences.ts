export type TExperience = {
  id: string;
  role: string;
  company: string;
  period: string;
  isCurrent?: boolean;
  logo?: string;
  highlights: string[];
  document?: { label: string; href: string };
};

export const experiences: TExperience[] = [
  {
    id: "spacecats",
    role: "Front-End Developer",
    company: "SpaceCats Tech",
    period: "Mar 2025 — Present · Oro Valley, Arizona, US (Remote)",
    isCurrent: true,
    highlights: [
      "Production Next.js / React / TypeScript apps on REST APIs for a US hospitality client",
      "Largest front-end contributor to a multi-role hotel operations platform (role-based access, scheduling, vendor bidding)",
      "Works with designers, tech lead, PM & QA in a fully remote Scrum team",
    ],
  },
  {
    id: "radyan",
    role: "Full-Stack Developer",
    company: "Radyan-it Inc",
    period: "Aug 2024 — Jan 2025 · Irving, Texas, US (Remote)",
    highlights: [
      "Job-seeker platform: Next.js front end + Express.js / MongoDB REST APIs (résumé upload, NID verification, job matching), Google & email auth, database schema design",
    ],
  },
  {
    id: "cloudgen",
    role: "Front-End Developer",
    company: "CloudGen",
    period: "Feb 2024 — Jul 2024 · Dhaka",
    highlights: [
      "Responsive UIs in Next.js / Tailwind / TypeScript from Figma designs, REST API integration",
    ],
  },
];

export type TCertificate = {
  id: string;
  title: string;
  detail: string;
  href: string;
  logo: string;
};

export const certificates: TCertificate[] = [
  {
    id: "scic",
    title: "Complete Web Development — Programming Hero",
    detail:
      "Year-long course (2023): JavaScript, HTML, CSS, React, plus a Scrum team project.",
    href: "https://drive.google.com/file/d/1JNev6H-oxd4XH_4-jBEhMqp-oLIe0nYg/view",
    logo: "/inspiration/webdev-l1.jpg",
  },
  {
    id: "next-level",
    title: "Next Level Web Development",
    detail:
      "Full-stack track (2024): TypeScript, Node, Express, React, Redux, Next.js, SQL, PostgreSQL, Prisma, MongoDB, Mongoose.",
    href: "https://drive.google.com/file/d/1_OxsqKyjaLEWYio8MzAOW24KcEaFlWlC/view",
    logo: "/inspiration/next-level.jpg",
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    detail:
      "Certificate of Recognition for an outstanding result in Phitron's Data Structures & Algorithms course (2026).",
    href: "https://drive.google.com/file/d/1BRj4CYjqmeVRTTY0BXUOTXVWQbHRPp7m/view",
    logo: "/inspiration/phitron.png",
  },
];

export type TPlatformStat = {
  id: string;
  name: string;
  value: string;
  caption: string;
  href: string;
  logo: string;
};

export const platformStats: TPlatformStat[] = [
  {
    id: "codeforces",
    name: "Codeforces",
    value: "114",
    caption: "Problems solved",
    href: "https://codeforces.com/profile/shakilahmmed8882",
    logo: "/inspiration/codeforces.png",
  },
  {
    id: "codechef",
    name: "CodeChef",
    value: "39",
    caption: "2★ Rating · Solved",
    href: "https://www.codechef.com/users/shakil_8882",
    logo: "/inspiration/codechef.jpeg",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    value: "35",
    caption: "Problems solved",
    href: "https://leetcode.com/u/shakilahmmed8882/",
    logo: "/inspiration/leetcode.png",
  },
];

export const totalProblemsSolved = 188;
