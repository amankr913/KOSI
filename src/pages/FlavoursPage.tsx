import { useSiteShell } from "@/components/SiteShell";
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
    <div className="pt-[96px] sm:pt-[104px] md:pt-[72px]">
      <FlavoursSection onSelectProduct={openProduct} headingLevel="h1" />
      <BenefitsStrip />
      <MithilaDivider variant="triangle" />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
