import { useSiteShell } from "@/components/SiteShell";
import { useSeo } from "@/lib/seo";
import { getHomeSeo } from "@/lib/seoData";
import { HeroSection } from "@/components/HeroSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { OriginShowcaseSection } from "@/components/OriginShowcaseSection";
import { FlavoursSection } from "@/components/FlavoursSection";
import { LandingStoryTeaser } from "@/components/LandingStoryTeaser";
import { PairingMomentsSection } from "@/components/PairingMomentsSection";
import { BlogSection } from "@/components/BlogSection";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function HomePage({ isNotFound = false }: { isNotFound?: boolean } = {}) {
  const { openProduct, openFindNearYou } = useSiteShell();
  const homeSeo = getHomeSeo();

  useSeo(
    isNotFound
      ? {
          ...homeSeo,
          robots: "noindex, follow",
        }
      : homeSeo
  );

  return (
    <>
      <HeroSection onSelectProduct={openProduct} />
      <BenefitsStrip />
      <FlavoursSection onSelectProduct={openProduct} />
      <OriginShowcaseSection />
      <PairingMomentsSection onSelectProduct={openProduct} />
      <LandingStoryTeaser />
      <BlogSection />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </>
  );
}
