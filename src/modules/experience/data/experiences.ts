export type TExperience = { id: string; role: string; company: string; period: string; isCurrent?: boolean; logo?: string; highlights: string[] };
export const experiences: TExperience[] = [
  { id: "spacecats", role: "Front-End Developer", company: "SpaceCats Tech", period: "Mar 2025 — Present · Oro Valley, Arizona, US (Remote)", isCurrent: true, logo: "/inspiration/gk.png", highlights: [
    "Build production Next.js / React / TypeScript apps on REST APIs for a US hospitality client.",
    "Largest front-end contributor (about 46%) on a multi-role hotel operations platform covering scheduling, attendance, supplies and vendor bidding.",
    "Work with designers, tech lead, PM and QA in a remote Scrum team; guide new front-end teammates and interns.",
    "Use spec-driven development with Claude Code daily.",
  ] },
  { id: "radyan", role: "Full-Stack Developer", company: "Radyan-it Inc", period: "Aug 2024 — Jan 2025 · Irving, Texas, US (Remote)", highlights: [
    "Built a Next.js job-seeker front end and Express.js / MongoDB REST APIs for résumé upload, NID verification and job matching.",
    "Worked on Google and email authentication and database schema design.",
  ] },
  { id: "cloudgen", role: "Front-End Developer", company: "CloudGen", period: "Feb 2024 — Jul 2024 · Dhaka", highlights: [
    "Built responsive Next.js / Tailwind / TypeScript interfaces from Figma designs and integrated REST APIs.",
  ] },
];
export type TCertificate = { id: string; title: string; issuer: string; year: string; detail: string; href: string; logo: string };
export const certificates: TCertificate[] = [
  { id: "webdev", title: "Complete Web Development", issuer: "Programming Hero", year: "2023", detail: "JavaScript, HTML, CSS, React and a Scrum team project in a year-long course.", href: "https://drive.google.com/file/d/1JNev6H-oxd4XH_4-jBEhMqp-oLIe0nYg/view", logo: "/inspiration/webdev-l1.jpg" },
  { id: "next-level", title: "Next Level Web Development (Full-Stack)", issuer: "Programming Hero", year: "2024", detail: "TypeScript, Node, Express, React, Redux, Next.js, SQL, PostgreSQL, Prisma, MongoDB and Mongoose.", href: "https://drive.google.com/file/d/1_OxsqKyjaLEWYio8MzAOW24KcEaFlWlC/view", logo: "/inspiration/next-level.jpg" },
  { id: "dsa", title: "Data Structures & Algorithms, Certificate of Recognition", issuer: "Phitron", year: "2026", detail: "Recognition for an outstanding result in the course.", href: "https://drive.google.com/file/d/1BRj4CYjqmeVRTTY0BXUOTXVWQbHRPp7m/view", logo: "/inspiration/phitron.png" },
];
export type TPlatformStat = { id: string; name: string; value: string; caption: string; href: string; logo: string };
export const platformStats: TPlatformStat[] = [
  { id: "codeforces", name: "Codeforces", value: "114", caption: "Problems solved", href: "https://codeforces.com/profile/shakilahmmed8882", logo: "/inspiration/codeforces.png" },
  { id: "codechef", name: "CodeChef", value: "39", caption: "2★ · Problems solved", href: "https://www.codechef.com/users/shakil_8882", logo: "/inspiration/codechef.jpeg" },
  { id: "leetcode", name: "LeetCode", value: "35", caption: "Problems solved", href: "https://leetcode.com/u/shakilahmmed8882/", logo: "/inspiration/leetcode.png" },
];
export const totalProblemsSolved = 188;
