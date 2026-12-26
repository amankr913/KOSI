import { useSiteShell } from "@/components/SiteShell";
import { OurOriginSection } from "@/components/OurOriginSection";
import { CraftIngredientSection } from "@/components/CraftIngredientSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function OurStoryPage() {
  const { openFindNearYou } = useSiteShell();

  return (
    <div className="pt-[68px] sm:pt-[72px]">
      <OurOriginSection />
      <CraftIngredientSection />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
