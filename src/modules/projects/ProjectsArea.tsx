import type { VariantName } from "@/config/variants";
import { ProjectsLayout } from "./ProjectsLayout";
import { ProjectsV1 } from "./variants/v1/ProjectsV1";
import { ProjectsV2 } from "./variants/v2/ProjectsV2";
import { ProjectsV3 } from "./variants/v3/ProjectsV3";
import { ProjectsV4 } from "./variants/v4/ProjectsV4";
export const ProjectsArea = ({ variant }: { variant: VariantName }) => {
  if (variant === "v4") return <ProjectsV4 />;
  if (variant === "v1") return <ProjectsV1 />;
  if (variant === "v2") return <ProjectsV2 />;
  if (variant === "v3") return <ProjectsV3 />;
  return <ProjectsLayout />;
};
