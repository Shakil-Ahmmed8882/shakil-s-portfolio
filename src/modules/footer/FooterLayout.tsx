import { FooterSection } from "./FooterSection/FooterSection";
import type { VariantName } from "@/config/variants";
import { FooterV4 } from "./FooterSection/FooterV4";

export const FooterLayout = ({ variant }: { variant?: VariantName } = {}) =>
  variant === "v4" ? <FooterV4 /> : <FooterSection />;
