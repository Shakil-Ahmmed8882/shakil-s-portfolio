import type { VariantName } from "@/config/variants";
import { ExperienceLayout } from "./ExperienceLayout";
export const ExperienceArea = ({ variant }: { variant: VariantName }) => {
  void variant;
  return <ExperienceLayout />;
};
