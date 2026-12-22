export type TExperience = { id: string; role: string; company: string; period: string; isCurrent?: boolean; logo?: string; highlights: string[] };
export const experiences: TExperience[] = [
  { id: "spacecats", role: "Frontend Developer", company: "Space Cats", period: "Mar 2025 - Present · Remote", isCurrent: true, logo: "/inspiration/gk.png", highlights: [
    "Restructured a multi-role hospitality operations frontend around\nshared architecture and role-based permissions.",
    "Developed workforce scheduling, regional management,\nnotifications and real-time communication workflows.",
    "Built guest marketplace and checkout frontend functionality,\nincluding persistent user state.",
    "Restructured promotional pricing and discount workflows,\nand contributed to technical SEO.",
    "Guide juniors and interns, coordinate feature requirements and\ncollaborate across development, design and QA teams.",
  ] },
  { id: "radyan", role: "Full-Stack Developer", company: "Radyan-IT Inc.", period: "Aug 2024 - Jan 2025 · Remote", highlights: [
    "Developed candidate verification and job discovery\nworkflows to connect job seekers with relevant opportunities.",
    "Worked across frontend development,\nbackend APIs and candidate data modelling.",
  ] },
  { id: "cloudgen", role: "Frontend Developer Intern", company: "CloudGen", period: "Feb 2024 - Jul 2024", highlights: [
    "Developed web application interfaces with Next.js and TypeScript, integrating backend services.",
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
