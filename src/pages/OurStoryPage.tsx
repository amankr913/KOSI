import { useSiteShell } from "@/components/SiteShell";
import { BackButton } from "@/components/BackButton";
import { useSeo } from "@/lib/seo";
import { getOurStorySeo } from "@/lib/seoData";
import { OurOriginSection } from "@/components/OurOriginSection";
import { CraftIngredientSection } from "@/components/CraftIngredientSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function OurStoryPage() {
  const { openFindNearYou } = useSiteShell();
  useSeo(getOurStorySeo());

  return (
    <div className="pt-[64px] lg:pt-[72px]">
      <div className="bg-[#6E1414] pt-5 sm:pt-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <BackButton fallbackTo="/" label="Back to Home" inverted />
        </div>
      </div>
      <OurOriginSection headingLevel="h1" />
      <CraftIngredientSection />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
