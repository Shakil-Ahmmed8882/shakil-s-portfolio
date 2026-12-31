import { NavbarLayout } from "@/modules/navbar/NavbarLayout";
import { ProfileArea } from "@/modules/home/ProfileArea";
import { AboutArea } from "@/modules/home/AboutSection/AboutArea";
import { SkillsArea } from "@/modules/skill/SkillsArea";
import { ExperienceArea } from "@/modules/experience/ExperienceArea";
import { ProjectsArea } from "@/modules/projects/ProjectsArea";
import { CaseStudiesSection } from "@/modules/case-studies/CaseStudiesSection";
import { ImpactSection } from "@/modules/impact/ImpactSection";
import { ContactArea } from "@/modules/contact/ContactArea";
import { FooterLayout } from "@/modules/footer/FooterLayout";
import { ProfileSidebar } from "@/modules/shared/components/ProfileSidebar";
import { resolveVariants, type VariantQuery } from "@/config/variants";

export default async function Page({ searchParams }: { searchParams: Promise<VariantQuery> }) {
  const selection = resolveVariants(await searchParams);
  return (
    <main>
      <div className="mx-auto xl:flex xl:min-h-screen xl:max-w-[1440px] xl:gap-10 xl:px-6">
        <ProfileSidebar variant={selection.profile} />
        <div className="min-w-0 flex-1">
          <NavbarLayout />
          <div className="mx-auto max-w-[1440px] px-4 md:px-6">
            <ProfileArea variant={selection.profile} />
            <AboutArea variant={selection.about} />
            <SkillsArea variant={selection.skills} />
            <ExperienceArea variant={selection.experience} />
            <ProjectsArea variant={selection.projects} />
            <CaseStudiesSection />
            <ImpactSection />
            <ContactArea variant={selection.contact} />
            <FooterLayout variant={selection.contact} />
          </div>
        </div>
      </div>
    </main>
  );
}
