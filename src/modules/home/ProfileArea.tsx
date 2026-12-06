import type { VariantName } from "@/config/variants";
import { HomeLayout } from "./HomeLayout";
export const ProfileArea = ({ variant }: { variant: VariantName }) => {
  void variant;
  return <HomeLayout />;
};
