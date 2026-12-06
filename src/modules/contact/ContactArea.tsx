import type { VariantName } from "@/config/variants";
import { ContactLayout } from "./ContactLayout";
import { ContactV1 } from "./variants/v1/ContactV1";
import { ContactV2 } from "./variants/v2/ContactV2";
import { ContactV3 } from "./variants/v3/ContactV3";
import { ContactV4 } from "./variants/v4/ContactV4";
export const ContactArea = ({ variant }: { variant: VariantName }) => {
  if (variant === "v4") return <ContactV4 />;
  if (variant === "v1") return <ContactV1 />;
  if (variant === "v2") return <ContactV2 />;
  if (variant === "v3") return <ContactV3 />;
  return <ContactLayout />;
};
