import { NavbarLayout } from "@/modules/navbar/NavbarLayout";
import { HomeLayout } from "@/modules/home/HomeLayout";
import { SkillLayout } from "@/modules/skill/SkillLayout";
import { ExperienceLayout } from "@/modules/experience/ExperienceLayout";
import { ProjectsLayout } from "@/modules/projects/ProjectsLayout";
import { ContactLayout } from "@/modules/contact/ContactLayout";
import { FooterLayout } from "@/modules/footer/FooterLayout";
import { ProfileSidebar } from "@/modules/shared/components/ProfileSidebar";

export default function Page() {
  return (
    <main>
      <div className="mx-auto xl:flex xl:min-h-screen xl:max-w-[1440px] xl:gap-10 xl:px-6">
        <ProfileSidebar />
        <div className="min-w-0 flex-1">
          <NavbarLayout />
          <div className="mx-auto max-w-[1440px] px-4 md:px-6">
            <HomeLayout />
            <SkillLayout />
            <ExperienceLayout />
            <ProjectsLayout />
            <ContactLayout />
            <FooterLayout />
          </div>
        </div>
      </div>
    </main>
  );
}
