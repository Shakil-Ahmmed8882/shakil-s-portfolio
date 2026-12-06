export const variantAreas = ["profile", "about", "skills", "experience", "projects", "contact", "me"] as const;
export type VariantArea = (typeof variantAreas)[number];
export type VariantName = "base" | "v1" | "v2" | "v3" | "v4";
export type VariantSelection = Record<VariantArea, VariantName>;
export const variants: VariantSelection = {
  profile: "v4",
  about: "v4",
  skills: "v4",
  experience: "v4",
  projects: "v4",
  contact: "v4",
  me: "v4",
};
export type VariantQuery = Record<string, string | string[] | undefined>;
export function resolveVariants(_query: VariantQuery): VariantSelection {
  return { ...variants };
}
