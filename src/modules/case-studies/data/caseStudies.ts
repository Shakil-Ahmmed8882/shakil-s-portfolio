const medium = "https://medium.com/@shakilahmmed8882";

/* The cover image already carries the case study title, so the text describes the project instead. */
export const caseStudies = [
  {
    id: "stockflow",
    name: "StockFlow",
    summary: "Warehouse management system for distributors",
    description: "It follows goods from the supplier to the shelf, then through sales and delivery to the shop's last payment. I led the team and designed the data model, backend architecture and API contract.",
    cover: "/case-studies/stockflow.jpg",
    href: `${medium}/the-decisions-behind-stockflow-our-warehouse-management-system-71f7fc081fdf`,
  },
  {
    id: "tfood",
    name: "T-Food BD",
    summary: "Restaurant platform for Bangladesh",
    description: "Owners manage their own restaurants and menus, and customers search for a place or a dish. I designed the backend, built its first modules and worked on the React app.",
    cover: "/case-studies/tfood.jpg",
    href: `${medium}/why-we-rebuilt-t-food-bd-beyond-wordpress-8361e1ed457a`,
  },
  {
    id: "rest-os",
    name: "RestOS",
    summary: "Restaurant ordering platform",
    description: "Customers order, pay and follow their orders. The restaurant manages dishes, orders and users from its own dashboard. I designed and built all of it, with payments on test accounts.",
    cover: "/case-studies/rest-os.jpg",
    href: `${medium}/when-is-an-order-really-paid-building-the-restos-checkout-b2040d3cd79b`,
  },
  {
    id: "thakiba",
    name: "Thakiba",
    summary: "Booking platform for independent hotels",
    description: "Each hotel gets a website under its own brand, where guests send booking requests. I rebuilt the theming and built the website editor with its live preview. Still in development.",
    cover: "/case-studies/thakiba.jpg",
    href: `${medium}/different-hotels-one-booking-system-how-we-designed-thakibas-theming-f094923e7009`,
  },
  {
    id: "content-automation",
    name: "Content Automation",
    summary: "Social media publishing tool",
    description: "Write a post once, publish it to LinkedIn and a Facebook Page, and keep a history of every run. I designed and built all of it, from the data model to the screens.",
    cover: "/case-studies/content-automation.jpg",
    href: `${medium}/linkedin-worked-facebook-failed-designing-content-automation-system-around-failure-5e1308b78f82`,
  },
  {
    id: "help-tech",
    name: "HelpTech",
    summary: "Community for technical writing",
    description: "People publish posts, vote, comment and follow the writers they like, and some posts are for premium members. I designed and built all of it, then redesigned the screens in 2026.",
    cover: "/case-studies/help-tech.jpg",
    href: `${medium}/one-vote-three-records-keeping-helptechs-data-consistent-ac0aacab70d9`,
  },
  {
    id: "fixitnow",
    name: "FixMate",
    summary: "Marketplace for booking technicians",
    description: "Customers book plumbers, electricians and other technicians, pay online and follow the job until it's finished. I designed and built all of it, with payments in test mode.",
    cover: "/case-studies/fixmate.jpg",
    href: `${medium}/who-can-move-a-booking-designing-the-life-of-a-job-in-fixmate-d6cde3df8670`,
  },
  {
    id: "acc",
    name: "ACC",
    summary: "Product website for a luxury brand",
    description: "Visitors browse and search four collections, and the client manages the products. I coordinated the team and built the dashboard, search and most of the product API.",
    cover: "/case-studies/acc.jpg",
    href: `${medium}/one-product-record-behind-every-page-how-my-team-built-a-luxury-brands-website-fc1b29b947d4`,
  },
] as const;

export type TCaseStudy = (typeof caseStudies)[number];

/* Projects and case studies share the same ids. */
export const caseStudyHref = (projectId: string): string | undefined =>
  caseStudies.find((study) => study.id === projectId)?.href;
