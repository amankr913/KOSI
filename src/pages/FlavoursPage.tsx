import { useSiteShell } from "@/components/SiteShell";
import { BackButton } from "@/components/BackButton";
import { useSeo } from "@/lib/seo";
import { getFlavoursSeo } from "@/lib/seoData";
import { FlavoursSection } from "@/components/FlavoursSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { MithilaDivider } from "@/components/MithilaDivider";

export function FlavoursPage() {
  const { openProduct, openFindNearYou } = useSiteShell();
  useSeo(getFlavoursSeo());

  return (
    <div className="pt-[64px] lg:pt-[72px]">
      <div className="paper-grain pt-5 sm:pt-6">
        <div className="mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-10">
          <BackButton fallbackTo="/" label="Back to Home" />
        </div>
      </div>
      <FlavoursSection onSelectProduct={openProduct} headingLevel="h1" />
      <BenefitsStrip />
      <MithilaDivider variant="triangle" />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
