import { useSiteShell } from "@/components/SiteShell";
import { BackButton } from "@/components/BackButton";
import { useSeo } from "@/lib/seo";
import { getProcessSeo } from "@/lib/seoData";
import { ProcessSection } from "@/components/ProcessSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { CtaBannerSection } from "@/components/CtaBannerSection";

export function ProcessPage() {
  const { openFindNearYou } = useSiteShell();
  useSeo(getProcessSeo());

  return (
    <div className="pt-[64px] lg:pt-[72px]">
      <div className="paper-grain pt-5 sm:pt-6">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <BackButton fallbackTo="/" label="Back to Home" />
        </div>
      </div>
      <ProcessSection headingLevel="h1" />
      <BenefitsStrip />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}
