"use client";

import React from "react";
import { SiteShell, useSiteShell } from "@/components/SiteShell";
import { FlavoursSection } from "@/components/FlavoursSection";
import { BenefitsStrip } from "@/components/BenefitsStrip";
import { CtaBannerSection } from "@/components/CtaBannerSection";
import { MithilaDivider } from "@/components/MithilaDivider";

function FlavoursPageContent() {
  const { openProduct, openFindNearYou } = useSiteShell();

  return (
    <div className="pt-[72px]">
      <FlavoursSection onSelectProduct={openProduct} />
      <BenefitsStrip />
      <MithilaDivider variant="triangle" />
      <CtaBannerSection onOpenFindNearYou={openFindNearYou} />
    </div>
  );
}

export default function FlavoursPage() {
  return (
    <SiteShell>
      <FlavoursPageContent />
    </SiteShell>
  );
}
