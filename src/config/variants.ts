export const variantAreas = ["profile", "skills", "experience", "projects", "contact", "me"] as const;
export type VariantArea = (typeof variantAreas)[number];
export type VariantName = "base" | "v1" | "v2" | "v3";
export type VariantSelection = Record<VariantArea, VariantName>;
export const variants: VariantSelection = {
  profile: "base",
  skills: "base",
  experience: "base",
  projects: "base",
  contact: "base",
  me: "base",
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
