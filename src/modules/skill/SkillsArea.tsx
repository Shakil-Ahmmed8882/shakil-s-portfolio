import type { VariantName } from "@/config/variants";
import { SkillLayout } from "./SkillLayout";
export const SkillsArea = ({ variant }: { variant: VariantName }) => {
  void variant;
  return <SkillLayout />;
};
