"use client";

import React from "react";
import { SiteShell, useSiteShell } from "./SiteShell";
import { HeroSection } from "./HeroSection";
import { FlavoursSection } from "./FlavoursSection";
import { BenefitsStrip } from "./BenefitsStrip";
import { OurOriginSection } from "./OurOriginSection";
import { CraftIngredientSection } from "./CraftIngredientSection";
import { ProcessSection } from "./ProcessSection";
import { CtaBannerSection } from "./CtaBannerSection";

function HomeContent() {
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

export function KoshiLanding() {
  return (
    <SiteShell>
      <HomeContent />
    </SiteShell>
  );
}
