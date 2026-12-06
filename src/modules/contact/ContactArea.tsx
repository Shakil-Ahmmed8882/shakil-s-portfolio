import type { VariantName } from "@/config/variants";
import { ContactLayout } from "./ContactLayout";
export const ContactArea = ({ variant }: { variant: VariantName }) => {
  void variant;
  return <ContactLayout />;
};
