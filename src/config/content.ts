/** Shared public copy for the base layout and every variant. */
export const content = {
  site: { name: "Shakil Ahmmed", role: "Full-Stack Developer", headline: "Full-Stack Developer | Next.js, Node.js | Helping teams ship reliable software faster with AI", metaTitle: "Shakil Ahmmed - Full-Stack Developer", metaDescription: "Full-Stack Developer with 3 years of hands-on experience building web applications for businesses, clients and engineering teams." },
  navbar: { logoLabel: "Shakil Ahmmed", ctaLabel: "Contact", ctaHref: "#contact", meLabel: "More about me", links: [
    { id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "skills", label: "Skills" }, { id: "experience", label: "Experience" }, { id: "projects", label: "Projects" }, { id: "case-studies", label: "Case studies" },
  ] },
  sidebar: { role: "Full-Stack Developer", statsLabel: "Hands-on experience and problems solved", navLabel: "Sections", contactLabel: "Get in touch", navItems: ["Profile", "About", "Skills", "Experience", "Projects", "Case studies", "Contact"], focusLabel: "My approach", focusSteps: ["Plan", "Build", "Test", "Ship"], currentLabel: "Current role", currentValue: "Front-End Developer", currentCompany: "Space Cats", breadthLabel: "Working across", breadth: ["Production front ends", "APIs and databases", "Testing and delivery"] },
  hero: {
    title: "Full-Stack Developer.", titleAccent: "Full-Stack Developer.",
    valueProposition: "Helping teams ship reliable software faster with AI.",
    description: "I'm a Full-Stack Developer with 3 years of hands-on experience building web applications for businesses, clients and engineering teams. Currently working as a Frontend Developer at Space Cats.",
    technologyLabels: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB"],
    primaryCtaLabel: "Selected Work", primaryCtaHref: "#selected-work", secondaryCtaLabel: "Download Resume", secondaryCtaHref: "/resume.pdf",
    location: "Chittagong, Bangladesh · Remote", yearsLabel: "Years hands-on", yearsValue: "3", projectsLabel: "Problems solved", projectsValue: "188", stackLabel: "How I work", stackValue: "Plan · Build · Test · Ship",
  },
  about: {
    eyebrow: "01 — Who I Am", title: "My top", titleAccent: "3 qualifications", titleSuffix: "include:",
    qualificationOneLabel: "Communication & Collaboration", qualificationOne: "I've communicated with 1,000+ people across Clubhouse and developer communities.\nI every day collaborate with tech leads, developers, designers, QA, mobile app development teams, DevOps, PMs and management.\nI've worked across three companies, led student teams twice during Programming Hero bootcamps and handled client projects.\nI delegate tasks, guide juniors and interns, and collaborate with teammates.",
    qualificationOneEmphasis: ["1,000+ people", "three companies, led student teams twice"],
    qualificationTwoLabel: "Problem Breakdown", qualificationTwo: "I think on paper and move ideas into execution slices.\nI turn business requirements into briefs and PRDs, work through data modelling and spec planning, then break bigger chunks into smaller, manageable specifications and execution slices.\nI use AI throughout spec planning, execution, verification and testing, with strong human review.",
    qualificationTwoEmphasis: ["I turn business requirements into briefs and PRDs, work through data modelling and spec planning, then break bigger chunks into smaller, manageable specifications and execution slices.", "strong human review."],
    qualificationThreeLabel: "Continuous Learning", qualificationThree: "My highest priority is always learning to produce the highest-quality output.\nHere's what I'm currently exploring:",
    qualificationThreeEmphasis: ["My highest priority is always learning to produce the highest-quality output."],
    learning: [
      { title: "Scalable Database Design", note: "PostgreSQL and data modelling.", href: "" },
      { title: "System Design", note: "Architecture and engineering trade-offs.", href: "" },
      { title: "LLMs", note: "Tokenization, cost optimization and business applications.", href: "" },
      { title: "Competitive Programming", note: "Data structures, algorithms and problem-solving practice.", href: "" },
    ],
    profileFacts: ["3 years hands-on experience", "Frontend Developer at Space Cats", "Complete Web Development, year-long course", "Full-Stack track, 10+ technologies", "Data Structures & Algorithms, Certificate of Recognition", "Problem solver, 188 solved"],
  },
  skills: { eyebrow: "02 — Capabilities", title: "Tech", titleAccent: "Stack", description: "The tools I plan, build, test and ship with." },
  experience: { eyebrow: "03 — Professional Journey", title: "Experience & milestones.", subtitle: "Front-end work on production teams, full-stack work in client and personal projects.", timeline: { label: "Timeline" }, certificates: { label: "Certificates", openOriginal: "Open original", close: "Close certificate", viewThumbnail: "View thumbnail", viewPreview: "View preview" }, cp: { label: "Problem solving", solvedSuffix: "solved" } },
  selectedWork: { title: "Selected", titleAccent: "work.", description: "Real business problems, engineering decisions and products I've contributed to.", exploreLabel: "Explore all projects", detailsLabel: "Project details", githubLabel: "GitHub" },
  projects: { eyebrow: "04 — Selected Work", title: "Selected projects.", subtitle: "Company, client, personal and course work, with each contribution labelled.", caseStudyLabel: "project", liveLabel: "Live", repoLabel: "Code", frontendLabel: "Front end code", backendLabel: "Back end code", demoLabel: "Demo", videoLabel: "Video", apiLabel: "API" },
  contact: { eyebrow: "05 — Contact", title: "Say hello", subtitle: "I can help with full-stack web apps, production front ends and AI-assisted delivery.", emailLabel: "Email", formNameLabel: "Name", formEmailLabel: "Email", formMessageLabel: "Message", formNamePlaceholder: "Your name", formEmailPlaceholder: "you@domain.com", formMessagePlaceholder: "Tell me about your project, timeline, and goals…", formSubmitLabel: "Send message", formSendingLabel: "Sending…", formSuccessTitle: "Thank you!", formSuccess: "Your message has been sent. I'll get back to you within a day or two.", formSuccessOk: "OK", formSuccessClose: "Close", formError: "Something went wrong. Please try again or email me directly." },
  me: {
    eyebrow: "Learn more about me", title: "The person behind the work", intro: "I build web applications and keep learning how to own the whole software lifecycle: planning, building, testing and shipping. Since March 2025, I have worked as a Front-End Developer at SpaceCats Tech for a US hospitality client.",
    blocks: [
      { id: "work", title: "How I work", body: "I think on paper, write specs and break large features into smaller pieces. Clarity helps me decide what to build and how to check it." },
      { id: "ai", title: "AI in my workflow", body: "I use Claude Code and Codex in a spec-driven workflow. I review what they produce and run typechecks, lint, unit tests and end-to-end tests on my own backend. I keep ownership of the result." },
      { id: "learning", title: "Learning now", body: "I am exploring LLMs and RAG at a basic level, heading toward AI engineering. My AI-driven software engineering bootcamp is almost done, and I am studying scalable PostgreSQL. I also use deep-focus study sessions." },
      { id: "path", title: "How I got here", body: "I left school early and worked physical jobs before deciding to build a skill. Programming Hero courses in 2023 and 2024 helped me learn web development. I built projects, then moved into developer roles." },
      { id: "beyond", title: "Beyond code", body: "I exercise, read and practise English. I have played a lot of cricket and enjoy drawing, small circuits, space and astronomy, psychology, general knowledge and habit building." },
      { id: "connection", title: "Communication", body: "I work in English with US teammates and have spoken with 1,000+ people through Clubhouse, HelloTalk and Duolingo." },
    ], closing: "Say hello",
  },
  footer: { tagline: "AI-powered full-stack developer with 3+ years of hands-on experience building web applications.", yearsHighlight: "3+ years", quickLinksLabel: "Quick Links", connectLabel: "Connect with me", rightsSuffix: "All rights reserved." },
} as const;

export type TContent = typeof content;
