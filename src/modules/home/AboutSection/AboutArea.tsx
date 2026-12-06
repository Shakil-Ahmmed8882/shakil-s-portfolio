import type { VariantName } from "@/config/variants";
import { AboutSection } from "./AboutSection";
import { AboutVariant } from "./AboutVariant";

export const AboutArea = ({ variant }: { variant: VariantName }) =>
  variant === "base" ? <AboutSection /> : <AboutVariant mode={variant} />;
