import { useSiteShell } from "@/components/SiteShell";
import { ProcessSection } from "@/components/ProcessSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function ProcessPage() {
  const { openFindNearYou } = useSiteShell();

  return (
    <div className="pt-[68px] sm:pt-[72px]">
      <ProcessSection />
      <BenefitsStrip />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
