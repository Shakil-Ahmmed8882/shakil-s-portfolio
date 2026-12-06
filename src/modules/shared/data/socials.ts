export type TSocialId = "whatsapp" | "linkedin" | "email" | "facebook" | "github" | "x";
export type TSocial = { id: TSocialId; label: string; href: string };
export const CONTACT_EMAIL = "shakilahmmed8882@gmail.com";
export const socialLinks: TSocial[] = [
  { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/8801306264331" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/shakil--ahmmed/" },
  { id: "email", label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  { id: "facebook", label: "Facebook", href: "https://web.facebook.com/shakil.ahmmed.206406" },
  { id: "github", label: "GitHub", href: "https://github.com/Shakil-Ahmmed8882" },
  { id: "x", label: "X", href: "" },
];
export const sidebarSocialLinks = socialLinks;
