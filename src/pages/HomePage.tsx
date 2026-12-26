import { useSiteShell } from "@/components/SiteShell";
import { HeroSection } from "@/components/HeroSection";
import { FlavoursSection } from "@/components/FlavoursSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { OurOriginSection } from "@/components/OurOriginSection";
import { CraftIngredientSection } from "@/components/CraftIngredientSection";
import { ProcessSection } from "@/components/ProcessSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function HomePage() {
  const { openProduct, openFindNearYou } = useSiteShell();

  return (
    <>
      <HeroSection onSelectProduct={openProduct} />
      <FlavoursSection onSelectProduct={openProduct} />
      <BenefitsStrip />
      <OurOriginSection />
      <CraftIngredientSection />
      <ProcessSection />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </>
  );
}
