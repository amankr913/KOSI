"use client";

import React from "react";
import { SiteShell, useSiteShell } from "@/components/SiteShell";
import { ProcessSection } from "@/components/ProcessSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { CtaBannerSection } from "@/components/CtaBannerSection";

function ProcessPageContent() {
  const { openFindNearYou } = useSiteShell();

  return (
    <div className="pt-[72px]">
      <ProcessSection />
      <BenefitsStrip />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}

export default function ProcessPage() {
  return (
    <SiteShell>
      <ProcessPageContent />
    </SiteShell>
  );
}
