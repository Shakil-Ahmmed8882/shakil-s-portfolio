import type { VariantName } from "@/config/variants";
import { ExperienceLayout } from "./ExperienceLayout";
import { ExperienceV1 } from "./variants/v1/ExperienceV1";
import { ExperienceV2 } from "./variants/v2/ExperienceV2";
import { ExperienceV3 } from "./variants/v3/ExperienceV3";
import { ExperienceV4 } from "./variants/v4/ExperienceV4";
export const ExperienceArea = ({ variant }: { variant: VariantName }) => {
  if (variant === "v4") return <ExperienceV4 />;
  if (variant === "v1") return <ExperienceV1 />;
  if (variant === "v2") return <ExperienceV2 />;
  if (variant === "v3") return <ExperienceV3 />;
  return <ExperienceLayout />;
};
