import type { VariantName } from "@/config/variants";
import { HomeLayout } from "./HomeLayout";
import { ProfileV1 } from "./variants/v1/ProfileV1";
import { ProfileV2 } from "./variants/v2/ProfileV2";
import { ProfileV3 } from "./variants/v3/ProfileV3";
import { ProfileV4 } from "./variants/v4/ProfileV4";
export const ProfileArea = ({ variant }: { variant: VariantName }) => {
  if (variant === "v1") return <ProfileV1 />;
  if (variant === "v2") return <ProfileV2 />;
  if (variant === "v3") return <ProfileV3 />;
  if (variant === "v4") return <ProfileV4 />;
  return <HomeLayout />;
};
