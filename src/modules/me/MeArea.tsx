import type { VariantName } from "@/config/variants";
import { MeContent } from "./MeContent";
import { MeV1 } from "./variants/v1/MeV1";
import { MeV2 } from "./variants/v2/MeV2";
import { MeV3 } from "./variants/v3/MeV3";
import { MeV4 } from "./variants/v4/MeV4";
export const MeArea = ({ variant }: { variant: VariantName }) => {
  if (variant === "v4") return <MeV4 />;
  if (variant === "v1") return <MeV1 />;
  if (variant === "v2") return <MeV2 />;
  if (variant === "v3") return <MeV3 />;
  return <MeContent mode="base" />;
};
