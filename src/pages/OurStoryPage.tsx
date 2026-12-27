import { useSiteShell } from "@/components/SiteShell";
import { useSeo } from "@/lib/seo";
import { getOurStorySeo } from "@/lib/seoData";
import { OurOriginSection } from "@/components/OurOriginSection";
import { CraftIngredientSection } from "@/components/CraftIngredientSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function OurStoryPage() {
  const { openFindNearYou } = useSiteShell();
  useSeo(getOurStorySeo());

  return (
    <div className="pt-[96px] sm:pt-[104px] md:pt-[72px]">
      <OurOriginSection headingLevel="h1" />
      <CraftIngredientSection />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
