import { useSiteShell } from "@/components/SiteShell";
import { FlavoursSection } from "@/components/FlavoursSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { MithilaDivider } from "@/components/MithilaDivider";

export function FlavoursPage() {
  const { openProduct, openFindNearYou } = useSiteShell();

  return (
    <div className="pt-[68px] sm:pt-[72px]">
      <FlavoursSection onSelectProduct={openProduct} />
      <BenefitsStrip />
      <MithilaDivider variant="triangle" />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
