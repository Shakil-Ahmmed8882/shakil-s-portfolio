import { NavbarLayout } from "@/modules/navbar/NavbarLayout";
import { ProfileSidebar } from "@/modules/shared/components/ProfileSidebar";
import { VariantSwitcher } from "@/modules/shared/components/VariantSwitcher";
import { MeArea } from "@/modules/me/MeArea";
import { resolveVariants, type VariantQuery } from "@/config/variants";

export default async function MePage({ searchParams }: { searchParams: Promise<VariantQuery> }) {
  const selection = resolveVariants(await searchParams);
  return <main><div className="mx-auto xl:flex xl:min-h-screen xl:max-w-[1440px] xl:gap-10 xl:px-6"><ProfileSidebar isMe /><div className="min-w-0 flex-1"><NavbarLayout /><div className="mx-auto max-w-[1440px] px-4 pt-24 md:px-6 xl:pt-0"><MeArea variant={selection.me} /></div></div></div><VariantSwitcher selection={selection} /></main>;
}
