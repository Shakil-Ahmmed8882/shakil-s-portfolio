import type { VariantName } from "@/config/variants";
import { AboutSection } from "./AboutSection";
import { AboutVariant } from "./AboutVariant";
import { AboutV4 } from "./AboutV4";

export const AboutArea = ({ variant }: { variant: VariantName }) => {
  if (variant === "base") return <AboutSection />;
  if (variant === "v4") return <AboutV4 />;
  return <AboutVariant mode={variant} />;
};
