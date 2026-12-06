import { ParallaxSection } from "@/modules/shared/ui/ParallaxSection";
import { SectionHeader } from "@/modules/shared/ui/SectionHeader";
import { ContactForm } from "./ContactForm";
import { ContactLinks } from "./ContactLinks";
import { content } from "@/config/content";

export const ContactSection = () => {
  const t = content.contact;

  return (
    <ParallaxSection id="contact" variant="tinted" ghostTitle={content.ghost.contact}>
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
        <div className="flex flex-col gap-8">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            subtitle={t.subtitle}
          />
          <ContactLinks />
        </div>

        <div className="glass-card rounded-2xl p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </ParallaxSection>
  );
};
