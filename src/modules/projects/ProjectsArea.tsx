import type { VariantName } from "@/config/variants";
import { ProjectsLayout } from "./ProjectsLayout";
export const ProjectsArea = ({ variant }: { variant: VariantName }) => {
  void variant;
  return <ProjectsLayout />;
};
