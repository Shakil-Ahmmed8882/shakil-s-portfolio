import { content } from "@/config/content";
import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { SectionHeader } from "@/modules/shared/ui/SectionHeader";
import { ContactForm } from "../ContactSection/ContactForm";
import { ContactLinks } from "../ContactSection/ContactLinks";

type Mode = "v1" | "v2" | "v3";
const t = content.contact;
const FormPanel = () => <div className="glass-card rounded-2xl p-5 md:p-8"><ContactForm /></div>;
export const ContactVariant = ({ mode }: { mode: Mode }) => (
  <ParallaxSection id="contact" ghostTitle={content.ghost.contact}>
    {mode === "v1" && <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]"><div className="space-y-8"><SectionHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} /><ContactLinks layout="list" /></div><FormPanel /></div>}
    {mode === "v2" && <div className="mx-auto max-w-4xl space-y-8"><div className="text-center"><SectionHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} /></div><ContactLinks layout="inline" /><FormPanel /></div>}
    {mode === "v3" && <div className="space-y-8"><SectionHeader eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} /><div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]"><FormPanel /><div className="space-y-4"><ContactLinks layout="tiles" /></div></div></div>}
  </ParallaxSection>
);
