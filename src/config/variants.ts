export const variantAreas = ["profile", "about", "skills", "experience", "projects", "contact", "me"] as const;
export type VariantArea = (typeof variantAreas)[number];
export type VariantName = "base" | "v1" | "v2" | "v3";
export type VariantSelection = Record<VariantArea, VariantName>;
export const variants: VariantSelection = {
  profile: "v1",
  about: "base",
  skills: "v2",
  experience: "v3",
  projects: "v2",
  contact: "v1",
  me: "v1",
};
export type VariantQuery = Record<string, string | string[] | undefined>;
export function resolveVariants(query: VariantQuery): VariantSelection {
  const selection = { ...variants };
  for (const area of variantAreas) {
    const value = query[area];
    if (value === "base" || value === "v1" || value === "v2" || value === "v3") selection[area] = value;
  }
  return selection;
}
