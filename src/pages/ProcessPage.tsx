import { useSiteShell } from "@/components/SiteShell";
import { useSeo } from "@/lib/seo";
import { getProcessSeo } from "@/lib/seoData";
import { ProcessSection } from "@/components/ProcessSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function ProcessPage() {
  const { openFindNearYou } = useSiteShell();
  useSeo(getProcessSeo());

  return (
    <div className="pt-[96px] sm:pt-[104px] md:pt-[72px]">
      <ProcessSection headingLevel="h1" />
      <BenefitsStrip />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
