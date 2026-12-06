import type { VariantName } from "@/config/variants";
import { SkillLayout } from "./SkillLayout";
import { SkillsV1 } from "./variants/v1/SkillsV1";
import { SkillsV2 } from "./variants/v2/SkillsV2";
import { SkillsV3 } from "./variants/v3/SkillsV3";
import { SkillsV4 } from "./variants/v4/SkillsV4";
export const SkillsArea = ({ variant }: { variant: VariantName }) => {
  if (variant === "v4") return <SkillsV4 />;
  if (variant === "v1") return <SkillsV1 />;
  if (variant === "v2") return <SkillsV2 />;
  if (variant === "v3") return <SkillsV3 />;
  return <SkillLayout />;
};
